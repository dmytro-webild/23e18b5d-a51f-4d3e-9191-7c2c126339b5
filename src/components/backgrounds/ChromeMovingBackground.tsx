"use client";

import { useEffect, useRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface ChromeMovingBackgroundProps {
  className?: string;
  speed?: number;
}

const VERTEX_SHADER = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;
uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_mouse;

// Simplex-like 3D noise for liquid surface displacement
vec3 hash3(vec3 p) {
  p = vec3(dot(p, vec3(127.1, 311.7, 74.7)),
           dot(p, vec3(269.5, 183.3, 246.1)),
           dot(p, vec3(113.5, 271.9, 124.6)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}

float noise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(dot(hash3(i + vec3(0.0,0.0,0.0)), f - vec3(0.0,0.0,0.0)),
                     dot(hash3(i + vec3(1.0,0.0,0.0)), f - vec3(1.0,0.0,0.0)), u.x),
                 mix(dot(hash3(i + vec3(0.0,1.0,0.0)), f - vec3(0.0,1.0,0.0)),
                     dot(hash3(i + vec3(1.0,1.0,0.0)), f - vec3(1.0,1.0,0.0)), u.x), u.y),
             mix(mix(dot(hash3(i + vec3(0.0,0.0,1.0)), f - vec3(0.0,0.0,1.0)),
                     dot(hash3(i + vec3(1.0,0.0,1.0)), f - vec3(1.0,0.0,1.0)), u.x),
                 mix(dot(hash3(i + vec3(0.0,1.0,1.0)), f - vec3(0.0,1.0,1.0)),
                     dot(hash3(i + vec3(1.0,1.0,1.0)), f - vec3(1.0,1.0,1.0)), u.x), u.y), u.z);
}

// Liquid chrome height displacement field
float chromeHeight(vec2 st, float t) {
  vec2 p = st * 1.8;
  vec2 m = (u_mouse - 0.5) * 0.35;
  p += m;

  float q = noise(vec3(p, t * 0.2));
  vec2 r = vec2(
    noise(vec3(p + vec2(q, q) + vec2(1.7, 9.2), t * 0.15)),
    noise(vec3(p + vec2(q, q) + vec2(8.3, 2.8), t * 0.2))
  );

  float h = noise(vec3(p + r * 2.0, t * 0.12));
  h += 0.45 * sin(p.x * 2.8 + t * 0.35) * cos(p.y * 2.2 - t * 0.25);
  h += 0.22 * sin(p.x * 5.5 - p.y * 3.8 + t * 0.5);
  return h;
}

void main() {
  vec2 st = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
  float t = u_time * 0.4;

  // Background grid/tech line pattern inspired by reference image
  vec2 gridSt = gl_FragCoord.xy / u_resolution.xy;
  vec2 gridLines = abs(fract(gridSt * 20.0 - vec2(0.0, t * 0.08)) - 0.5) / fwidth(gridSt * 20.0);
  float gridPattern = 1.0 - min(gridLines.x, gridLines.y);
  gridPattern = smoothstep(0.0, 1.2, gridPattern) * 0.06;

  // Surface normals via finite difference derivative
  float e = 0.0035;
  float hC = chromeHeight(st, t);
  float hR = chromeHeight(st + vec2(e, 0.0), t);
  float hU = chromeHeight(st + vec2(0.0, e), t);

  vec3 N = normalize(vec3((hC - hR) / e, (hC - hU) / e, 0.14));

  // Reflection vector & view vector
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 R = reflect(-V, N);

  // 1. Electric Cyan / Blue Specular Light (Top-Left)
  vec3 L_cyan = normalize(vec3(-0.75, 0.7, 0.85));
  float specCyan = pow(max(dot(R, L_cyan), 0.0), 18.0);
  float diffCyan = max(dot(N, L_cyan), 0.0);
  vec3 colCyan = vec3(0.0, 0.88, 1.0) * (specCyan * 1.6 + diffCyan * 0.2);

  // 2. Vibrant Magenta / Neon Purple Specular Light (Bottom-Right)
  vec3 L_magenta = normalize(vec3(0.8, -0.6, 0.85));
  float specMag = pow(max(dot(R, L_magenta), 0.0), 22.0);
  float diffMag = max(dot(N, L_magenta), 0.0);
  vec3 colMag = vec3(0.92, 0.22, 0.88) * (specMag * 1.5 + diffMag * 0.18);

  // 3. High-Shine Metallic Chrome Specular Core (Pure Silver/White)
  vec3 L_chrome = normalize(vec3(0.1, 0.45, 1.0));
  float specChrome = pow(max(dot(R, L_chrome), 0.0), 36.0);
  vec3 colChrome = vec3(1.0, 1.0, 1.0) * specChrome * 2.0;

  // Fresnel Chrome Edge Rim Light
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.2);
  vec3 chromeRim = mix(vec3(0.0, 0.75, 1.0), vec3(1.0, 0.2, 0.85), N.x * 0.5 + 0.5) * fresnel * 0.65;

  // Deep Obsidian / Dark Chrome Base Tone
  float metallicVal = smoothstep(-0.35, 0.35, hC);
  vec3 darkBase = mix(vec3(0.04, 0.05, 0.08), vec3(0.09, 0.1, 0.15), metallicVal);

  // Tech grid floor reflection overlay
  vec3 gridCol = vec3(0.35, 0.55, 0.95) * gridPattern * (1.0 - fresnel * 0.5);

  // Final Synthesis
  vec3 color = darkBase + colCyan + colMag + colChrome + chromeRim + gridCol;

  // Rich contrast for dark chrome depth
  color = pow(color, vec3(1.08));

  // Upper clamp for legibility of page text
  color = min(color, vec3(0.82));

  gl_FragColor = vec4(color, 1.0);
}
`;

export default function ChromeMovingBackground({ className = "", speed = 1.0 }: ChromeMovingBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")) as WebGLRenderingContext | null;

    let animId = 0;
    const startTime = performance.now();
    const mouse = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };
    let isVisible = true;

    // Fallback 2D canvas renderer if WebGL fails
    if (!gl) {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const draw2DFallback = (now: number) => {
        const t = (now - startTime) * 0.001 * speed;
        const w = canvas.width;
        const h = canvas.height;

        ctx.fillStyle = "#090a0f";
        ctx.fillRect(0, 0, w, h);

        // Animated neon gradient waves
        const grad1 = ctx.createRadialGradient(
          w * (0.3 + Math.sin(t * 0.5) * 0.2),
          h * (0.4 + Math.cos(t * 0.4) * 0.2),
          50,
          w * 0.5,
          h * 0.5,
          w * 0.7
        );
        grad1.addColorStop(0, "rgba(0, 240, 255, 0.18)");
        grad1.addColorStop(0.5, "rgba(217, 70, 239, 0.12)");
        grad1.addColorStop(1, "rgba(9, 10, 15, 0)");
        ctx.fillStyle = grad1;
        ctx.fillRect(0, 0, w, h);

        if (isVisible && !calm) {
          animId = requestAnimationFrame(draw2DFallback);
        }
      };

      const resize2D = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };
      resize2D();
      window.addEventListener("resize", resize2D);
      animId = requestAnimationFrame(draw2DFallback);

      return () => {
        cancelAnimationFrame(animId);
        window.removeEventListener("resize", resize2D);
      };
    }

    // --- WebGL Setup ---
    const createShader = (glContext: WebGLRenderingContext, type: number, source: string) => {
      const shader = glContext.createShader(type);
      if (!shader) return null;
      glContext.shaderSource(shader, source);
      glContext.compileShader(shader);
      if (!glContext.getShaderParameter(shader, glContext.COMPILE_STATUS)) {
        console.warn("Shader compile error:", glContext.getShaderInfoLog(shader));
        glContext.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertShader = createShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragShader = createShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);

    if (!vertShader || !fragShader) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertShader);
    gl.attachShader(program, fragShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn("Program link error:", gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPosition = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const uResolution = gl.getUniformLocation(program, "u_resolution");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uMouse = gl.getUniformLocation(program, "u_mouse");

    const resize = () => {
      if (!canvas || !gl) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointerMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX / window.innerWidth;
      mouse.targetY = 1.0 - e.clientY / window.innerHeight;
    };
    window.addEventListener("mousemove", onPointerMove, { passive: true });

    const render = (now: number) => {
      if (!gl || !program) return;

      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      const elapsed = (now - startTime) * 0.001 * speed;

      gl.useProgram(program);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, mouse.x, mouse.y);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (isVisible && !calm) {
        animId = requestAnimationFrame(render);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && !calm) {
        cancelAnimationFrame(animId);
        animId = requestAnimationFrame(render);
      }
    });
    observer.observe(canvas);

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onPointerMove);
      observer.disconnect();
      if (gl && program) {
        gl.deleteProgram(program);
      }
    };
  }, [speed]);

  return (
    <div
      className={cn(
        "fixed inset-0 -z-50 pointer-events-none select-none overflow-hidden bg-[#07080c]",
        className
      )}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full object-cover"
      />
    </div>
  );
}
