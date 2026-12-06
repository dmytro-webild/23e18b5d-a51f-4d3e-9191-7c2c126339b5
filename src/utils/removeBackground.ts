/**
 * Processes a logo image to remove dark outer backgrounds and bottom building silhouettes,
 * returning a transparent PNG Data URL.
 */
const transparentLogoCache = new Map<string, string>();

export function processLogoTransparent(imageSrc: string): Promise<string> {
  if (transparentLogoCache.has(imageSrc)) {
    return Promise.resolve(transparentLogoCache.get(imageSrc)!);
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const width = img.naturalWidth || img.width;
        const height = img.naturalHeight || img.height;

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) {
          resolve(imageSrc);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const imgData = ctx.getImageData(0, 0, width, height);
        const data = imgData.data;

        // Flood fill from borders to identify outer dark background
        const visited = new Uint8Array(width * height);
        const queue: number[] = [];

        const isDarkBackground = (idx: number, x: number, y: number) => {
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;

          // Silver/white star & text parts: lum > 90
          // Purple outlines & halftone dots: bright purple (b > 85 && r > 55)
          const isSilverOrWhite = lum > 85 || (r > 90 && g > 90 && b > 90);
          const isPurpleGlow = b > 85 && r > 50 && b >= g;

          if (isSilverOrWhite || isPurpleGlow) {
            return false;
          }

          // Dark outer background & dark buildings:
          if (lum < 55) {
            if (y > height * 0.76 && lum < 52) return true; // building skyline at bottom
            if (r < 55 && g < 50 && b < 70) return true;
          }
          return false;
        };

        // Seed queue with border pixels
        for (let x = 0; x < width; x++) {
          let idx = x * 4;
          if (isDarkBackground(idx, x, 0)) {
            visited[x] = 1;
            queue.push(x);
          }
          const yBot = height - 1;
          idx = (yBot * width + x) * 4;
          if (isDarkBackground(idx, x, yBot)) {
            const pIdx = yBot * width + x;
            if (!visited[pIdx]) {
              visited[pIdx] = 1;
              queue.push(pIdx);
            }
          }
        }

        for (let y = 0; y < height; y++) {
          let idx = (y * width) * 4;
          if (isDarkBackground(idx, 0, y)) {
            const pIdx = y * width;
            if (!visited[pIdx]) {
              visited[pIdx] = 1;
              queue.push(pIdx);
            }
          }
          const xRight = width - 1;
          idx = (y * width + xRight) * 4;
          if (isDarkBackground(idx, xRight, y)) {
            const pIdx = y * width + xRight;
            if (!visited[pIdx]) {
              visited[pIdx] = 1;
              queue.push(pIdx);
            }
          }
        }

        // BFS flood fill
        let head = 0;
        while (head < queue.length) {
          const curr = queue[head++];
          const cx = curr % width;
          const cy = Math.floor(curr / width);

          const neighbors = [
            [cx + 1, cy],
            [cx - 1, cy],
            [cx, cy + 1],
            [cx, cy - 1],
          ];

          for (let i = 0; i < neighbors.length; i++) {
            const [nx, ny] = neighbors[i];
            if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
              const nPos = ny * width + nx;
              if (!visited[nPos]) {
                const nIdx = nPos * 4;
                if (isDarkBackground(nIdx, nx, ny)) {
                  visited[nPos] = 1;
                  queue.push(nPos);
                }
              }
            }
          }
        }

        // Make visited pixels transparent & clear bottom building skyline
        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            const pos = y * width + x;
            const idx = pos * 4;

            if (visited[pos] === 1) {
              data[idx + 3] = 0; // Transparent
            } else if (y > height * 0.78) {
              // Extra check for leftover dark building pixels near the bottom
              const r = data[idx];
              const g = data[idx + 1];
              const b = data[idx + 2];
              const lum = 0.299 * r + 0.587 * g + 0.114 * b;
              const isPurpleOrWhite = lum > 80 || (b > 90 && r > 60);
              if (lum < 45 && !isPurpleOrWhite) {
                data[idx + 3] = 0;
              }
            }
          }
        }

        // Soften edges (alpha feathering)
        const alphaCopy = new Uint8Array(width * height);
        for (let i = 0; i < width * height; i++) {
          alphaCopy[i] = data[i * 4 + 3];
        }

        for (let y = 1; y < height - 1; y++) {
          for (let x = 1; x < width - 1; x++) {
            const pos = y * width + x;
            const idx = pos * 4;
            if (alphaCopy[pos] > 0) {
              let transparentNeighbors = 0;
              if (alphaCopy[pos - 1] === 0) transparentNeighbors++;
              if (alphaCopy[pos + 1] === 0) transparentNeighbors++;
              if (alphaCopy[pos - width] === 0) transparentNeighbors++;
              if (alphaCopy[pos + width] === 0) transparentNeighbors++;

              if (transparentNeighbors > 0) {
                data[idx + 3] = Math.round(data[idx + 3] * (1 - transparentNeighbors * 0.16));
              }
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);
        const transparentUrl = canvas.toDataURL("image/png");
        transparentLogoCache.set(imageSrc, transparentUrl);
        resolve(transparentUrl);
      } catch (err) {
        console.error("Failed background removal", err);
        resolve(imageSrc);
      }
    };
    img.onerror = () => resolve(imageSrc);
    img.src = imageSrc;
  });
}
