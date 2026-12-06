import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "motion/react";
import { processLogoTransparent } from "@/utils/removeBackground";

type Logo3DProps = {
  logoSrc: string;
  alt?: string;
  className?: string;
  speed?: number;
};

export default function Logo3D({ logoSrc, alt = "H-Town Rugs", className = "", speed = 1.0 }: Logo3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [transparentUrl, setTransparentUrl] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Process image for background removal
  useEffect(() => {
    let active = true;
    processLogoTransparent(logoSrc).then((url) => {
      if (active) {
        setTransparentUrl(url);
      }
    });
    return () => {
      active = false;
    };
  }, [logoSrc]);

  // Set up Three.js 3D WebGL Scene
  useEffect(() => {
    if (!transparentUrl || !containerRef.current) return;

    const container = containerRef.current;
    let animId: number;

    const width = container.clientWidth || 220;
    const height = container.clientHeight || 64;

    // 1. Scene & Camera setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 1.95);

    // 2. Renderer setup
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // 3. Texture Loader & Material
    const loader = new THREE.TextureLoader();
    let mesh: THREE.Mesh | null = null;
    let shadowMesh: THREE.Mesh | null = null;

    loader.load(transparentUrl, (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;

      const imgAspect = texture.image ? texture.image.width / texture.image.height : 1.6;
      const planeHeight = 2.05;
      const planeWidth = planeHeight * imgAspect;

      const geometry = new THREE.PlaneGeometry(planeWidth, planeHeight, 16, 16);

      const material = new THREE.MeshStandardMaterial({
        map: texture,
        transparent: true,
        alphaTest: 0.05,
        roughness: 0.3,
        metalness: 0.4,
        side: THREE.DoubleSide,
      });

      mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      // Metallic glowing drop shadow mesh behind
      const shadowMaterial = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: 0.35,
        color: 0x94a3b8, // Slate metallic shadow glow
        side: THREE.DoubleSide,
      });
      shadowMesh = new THREE.Mesh(geometry, shadowMaterial);
      shadowMesh.position.set(0, -0.04, -0.12);
      shadowMesh.scale.set(1.03, 1.03, 1.03);
      scene.add(shadowMesh);
    });

    // 4. Lights (Platinum Silver & Steel Grey lighting for 3D metallic aesthetic)
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xe2e8f0, 2.5); // Platinum silver highlight
    dirLight.position.set(2, 3, 4);
    scene.add(dirLight);

    const steelPointLight = new THREE.PointLight(0x94a3b8, 2.5, 10); // Steel grey fill
    steelPointLight.position.set(-2, -1, 2);
    scene.add(steelPointLight);

    // 5. Interaction & Animation Loop
    let mouseX = 0;
    let mouseY = 0;
    let targetRotY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX = x * 0.8;
      mouseY = -y * 0.5;
    };

    container.addEventListener("mousemove", handleMouseMove);

    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      if (mesh) {
        if (!reduce) {
          // Continuous 3D spin (slow Y axis rotation)
          const spinSpeed = (isHovered ? 2.2 : 0.85) * speed;
          targetRotY += 0.01 * spinSpeed;

          // Sinusoidal subtle floating oscillation
          mesh.position.y = Math.sin(elapsedTime * 1.8) * 0.04;

          // Combine auto-rotation with mouse interaction tilt
          mesh.rotation.y = targetRotY + mouseX;
          mesh.rotation.x = Math.sin(elapsedTime * 1.2) * 0.06 + mouseY;

          if (shadowMesh) {
            shadowMesh.position.y = mesh.position.y - 0.05;
            shadowMesh.rotation.y = mesh.rotation.y;
            shadowMesh.rotation.x = mesh.rotation.x;
          }
        } else {
          mesh.rotation.y = 0;
          mesh.rotation.x = 0;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    // 6. Responsive resize observer
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const nw = container.clientWidth || 160;
      const nh = container.clientHeight || 48;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [transparentUrl, reduce, speed, isHovered]);

  return (
    <div
      className={`relative flex items-center justify-center cursor-pointer select-none ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* WebGL 3D Canvas Host Container */}
      <div
        ref={containerRef}
        className="w-full h-full min-w-[200px] min-h-[58px] sm:min-w-[260px] sm:min-h-[68px] lg:min-w-[320px] lg:min-h-[82px]"
        aria-label={alt}
        role="img"
      />

      {/* 2D Fallback during initial load or reduced motion */}
      {!transparentUrl && (
        <img
          src={logoSrc}
          alt={alt}
          className="h-[3.5rem] sm:h-[4rem] lg:h-[4.75rem] w-auto object-contain shrink-0 animate-pulse"
        />
      )}
    </div>
  );
}
