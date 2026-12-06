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

// 3D Simplex-like hash for smooth organic noise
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

float fbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.04;
    a *= 0.5;
  }
  return v;
}

// Tubular organic liquid chrome surface displacement field matching reference image
float liquidChromeField(vec2 p, float t) {
  vec2 m = (u_mouse - 0.5) * 0.45;
  p += m;
  
  float angle = t * 0.08;
  mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
  vec2 q = rot * p * 1.5;
  
  float n1 = fbm(vec3(q * 1.1, t * 0.18));
  vec2 r = vec2(
    fbm(vec3(q + vec2(n1, n1) + vec2(1.7, 9.2), t * 0.14)),
    fbm(vec3(q + vec2(n1, n1) + vec2(8.3, 2.8), t * 0.16))
  );
  
  float f = fbm(vec3(q + r * 2.3, t * 0.12));
  
  // Concentric liquid chrome tubular ridges
  float ridge = sin(f * 9.5 + t * 0.3);
  ridge = abs(ridge);
  ridge = pow(1.0 - ridge, 2.0);
  
  return ridge * 0.85 + f * 0.35;
}

void main() {
  vec2 st = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
  float t = u_time * 0.5;

  // Background glowing grid/tech bars inspired by reference image
  // Cyan-blue light grid (Top-Left)
  vec2 grid1 = st * 3.8 + vec2(t * 0.06, -t * 0.06);
  float cyanBar = smoothstep(0.09, 0.0, abs(fract(grid1.x + grid1.y) - 0.5) - 0.035);
  float cyanGlow = exp(-length(st - vec2(-0.45, 0.45)) * 1.4) * 1.4;
  vec3 bgCyan = vec3(0.0, 0.9, 1.0) * (cyanBar * 1.5 + cyanGlow * 0.7);

  // Hot magenta-pink light grid (Bottom-Right)
  vec2 grid2 = st * 3.8 + vec2(-t * 0.06, t * 0.06);
  float magBar = smoothstep(0.09, 0.0, abs(fract(grid2.x - grid2.y) - 0.5) - 0.035);
  float magGlow = exp(-length(st - vec2(0.45, -0.45)) * 1.4) * 1.4;
  vec3 bgMagenta = vec3(1.0, 0.2, 0.85) * (magBar * 1.5 + magGlow * 0.7);

  // Deep obsidian background
  vec3 bgCol = vec3(0.04, 0.04, 0.07) + bgCyan * 0.5 + bgMagenta * 0.5;

  // Compute normals for liquid chrome metallic height surface
  float eps = 0.003;
  float h  = liquidChromeField(st, t);
  float hX = liquidChromeField(st + vec2(eps, 0.0), t);
  float hY = liquidChromeField(st + vec2(0.0, eps), t);

  vec3 N = normalize(vec3((h - hX) / eps, (h - hY) / eps, 0.12));
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 R = reflect(-V, N);

  // Directional lights for specular reflections
  vec3 L_cyan = normalize(vec3(-0.8, 0.65, 0.75));
  vec3 L_magenta = normalize(vec3(0.8, -0.65, 0.75));
  vec3 L_centerSilver = normalize(vec3(0.0, 0.35, 0.95));

  // High-intensity specular reflections
  float specCyan = pow(max(dot(R, L_cyan), 0.0), 12.0);
  float specMag = pow(max(dot(R, L_magenta), 0.0), 12.0);
  float specSilver = pow(max(dot(R, L_centerSilver), 0.0), 28.0);
  float specSharp = pow(max(dot(R, L_centerSilver), 0.0), 110.0);

  // Fresnel rim intensity
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.4);

  // Chrome specular components
  vec3 chromeCyanRefl = vec3(0.0, 0.95, 1.0) * specCyan * 2.5;
  vec3 chromeMagRefl  = vec3(1.0, 0.25, 0.9) * specMag * 2.5;
  vec3 chromeSilver   = vec3(1.0, 1.0, 1.0) * (specSilver * 2.0 + specSharp * 4.0);
  vec3 chromeFresnel  = mix(vec3(0.0, 0.9, 1.0), vec3(1.0, 0.2, 0.85), N.x * 0.5 + 0.5) * fresnel * 1.8;

  // Dark chrome base
  vec3 chromeBase = mix(vec3(0.06, 0.07, 0.11), vec3(0.22, 0.24, 0.3), h);

  // Liquid mask
  float liquidMask = smoothstep(0.08, 0.75, h);
  
  vec3 chromeSurface = chromeBase + chromeCyanRefl + chromeMagRefl + chromeSilver + chromeFresnel;

  // Refracted glow through liquid metal edges
  vec3 refractedBg = bgCol + vec3(0.0, 0.7, 1.0) * specCyan * 0.6 + vec3(1.0, 0.2, 0.8) * specMag * 0.6;
  
  vec3 finalColor = mix(bgCol, chromeSurface + refractedBg * 0.35, liquidMask);

  // Polish gamma and contrast for rich metallic visuals
  finalColor = pow(finalColor, vec3(0.92));

  gl_FragColor = vec4(finalColor, 1.0);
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

    // 2D Canvas fallback if WebGL is unavailable
    if (!gl) {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const draw2DFallback = (now: number) => {
        const t = (now - startTime) * 0.001 * speed;
        const w = canvas.width;
        const h = canvas.height;

        ctx.fillStyle = "#07080d";
        ctx.fillRect(0, 0, w, h);

        const grad1 = ctx.createRadialGradient(
          w * (0.3 + Math.sin(t * 0.5) * 0.25),
          h * (0.35 + Math.cos(t * 0.4) * 0.25),
          50,
          w * 0.5,
          h * 0.5,
          w * 0.8
        );
        grad1.addColorStop(0, "rgba(0, 240, 255, 0.28)");
        grad1.addColorStop(0.5, "rgba(236, 72, 153, 0.22)");
        grad1.addColorStop(1, "rgba(7, 8, 13, 0)");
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

    // Shader compilation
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
        "fixed inset-0 -z-50 pointer-events-none select-none overflow-hidden bg-[#05060a]",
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
