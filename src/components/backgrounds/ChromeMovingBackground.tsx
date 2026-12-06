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
varying vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;
uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_scroll;

varying vec2 v_uv;

// 3D Simplex-like noise function for organic fluid motion
vec3 hash3(vec3 p) {
  p = vec3(
    dot(p, vec3(127.1, 311.7, 74.7)),
    dot(p, vec3(269.5, 183.3, 246.1)),
    dot(p, vec3(113.5, 271.9, 124.6))
  );
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}

float noise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(
      mix(dot(hash3(i + vec3(0.0,0.0,0.0)), f - vec3(0.0,0.0,0.0)),
          dot(hash3(i + vec3(1.0,0.0,0.0)), f - vec3(1.0,0.0,0.0)), u.x),
      mix(dot(hash3(i + vec3(0.0,1.0,0.0)), f - vec3(0.0,1.0,0.0)),
          dot(hash3(i + vec3(1.0,1.0,0.0)), f - vec3(1.0,1.0,0.0)), u.x), u.y),
    mix(
      mix(dot(hash3(i + vec3(0.0,0.0,1.0)), f - vec3(0.0,0.0,1.0)),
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

// Iridescent spectrum calculation based on surface normal & curvature
vec3 iridescence(float angle, float opacity) {
  vec3 a = vec3(0.5, 0.5, 0.5);
  vec3 b = vec3(0.5, 0.5, 0.5);
  vec3 c = vec3(1.0, 1.0, 1.0);
  vec3 d = vec3(0.0, 0.33, 0.67);
  vec3 col = a + b * cos(6.28318 * (c * angle + d));
  return mix(vec3(0.95), col, opacity);
}

// 3D Liquid Chrome Field blending silver cloth ripples and holographic liquid waves
float liquidChromeField(vec2 p, float t, float scroll) {
  // Mouse interaction influence
  vec2 m = (u_mouse - 0.5) * 0.35;
  p += m;
  
  // Scroll parallax perspective shift
  p.y -= scroll * 0.15;

  float angle = t * 0.06 + scroll * 0.05;
  mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
  vec2 q = rot * p * 1.35;
  
  // Primary fluid distortion
  float n1 = fbm(vec3(q * 1.25, t * 0.16));
  vec2 r = vec2(
    fbm(vec3(q + vec2(n1, n1) + vec2(1.7, 9.2), t * 0.12)),
    fbm(vec3(q + vec2(n1, n1) + vec2(8.3, 2.8), t * 0.14))
  );
  
  float f = fbm(vec3(q + r * 2.2, t * 0.1));
  
  // Silver cloth folds + liquid ripples (matching reference images)
  float clothFolds = sin(f * 8.0 + q.x * 2.5 + t * 0.25);
  clothFolds = pow(0.5 + 0.5 * clothFolds, 2.2);
  
  float ripples = sin(f * 12.0 - t * 0.35);
  ripples = abs(ripples);
  ripples = pow(1.0 - ripples, 1.8);

  return mix(clothFolds, ripples, 0.5) * 0.8 + f * 0.2;
}

void main() {
  vec2 st = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
  float t = u_time * 0.45;

  // Background neon tunnel / cyber corridor lighting (neon blue & magenta accents)
  vec2 corridorGrid = st * 4.0 + vec2(0.0, u_scroll * 0.25);
  float gridLines = smoothstep(0.09, 0.01, abs(fract(corridorGrid.x + corridorGrid.y) - 0.5) - 0.02);
  float gridLines2 = smoothstep(0.06, 0.01, abs(fract(corridorGrid.x - corridorGrid.y) - 0.5) - 0.02);
  float cyberMatrix = max(gridLines, gridLines2 * 0.5);
  
  float cyanGlow = exp(-length(st - vec2(-0.45, 0.35)) * 1.6);
  float magGlow  = exp(-length(st - vec2(0.45, -0.35)) * 1.6);
  float purpleGlow = exp(-length(st - vec2(0.0, 0.0)) * 2.0);
  
  vec3 bgCyan    = vec3(0.0, 0.94, 1.0) * (cyanGlow * 0.85 + cyberMatrix * 0.45);
  vec3 bgMagenta = vec3(1.0, 0.0, 0.52) * (magGlow * 0.85 + cyberMatrix * 0.45);
  vec3 bgPurple  = vec3(0.5, 0.05, 0.9) * (purpleGlow * 0.4);

  // Deep charcoal and matte black base atmosphere
  vec3 bgDeep = vec3(0.015, 0.02, 0.035) + bgCyan * 0.3 + bgMagenta * 0.3 + bgPurple * 0.2;

  // Surface normal height field mapping
  float eps = 0.0035;
  float h  = liquidChromeField(st, t, u_scroll);
  float hX = liquidChromeField(st + vec2(eps, 0.0), t, u_scroll);
  float hY = liquidChromeField(st + vec2(0.0, eps), t, u_scroll);

  vec3 N = normalize(vec3((h - hX) / eps, (h - hY) / eps, 0.15));
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 R = reflect(-V, N);

  // Directional lights for specular highlights
  vec3 L_cyan     = normalize(vec3(-0.75, 0.6, 0.7));
  vec3 L_magenta  = normalize(vec3(0.75, -0.6, 0.7));
  vec3 L_silver   = normalize(vec3(0.0, 0.4, 0.9));
  vec3 L_violet   = normalize(vec3(0.2, -0.8, 0.6));

  // High-intensity specular reflections
  float specCyan   = pow(max(dot(R, L_cyan), 0.0), 16.0);
  float specMag    = pow(max(dot(R, L_magenta), 0.0), 16.0);
  float specSilver = pow(max(dot(R, L_silver), 0.0), 28.0);
  float specSharp  = pow(max(dot(R, L_silver), 0.0), 140.0);
  float specViolet = pow(max(dot(R, L_violet), 0.0), 20.0);

  // Fresnel rim lighting
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.4);

  // Iridescent color shift across metallic waves (cyberpunk palette)
  vec3 iridColor = iridescence(h * 1.6 + N.x * 0.5 + t * 0.1, 0.6);

  // High contrast Cyberpunk specular components
  vec3 chromeCyan   = vec3(0.0, 0.94, 1.0) * specCyan * 2.5;
  vec3 chromeMag    = vec3(1.0, 0.0, 0.52) * specMag * 2.5;
  vec3 chromeSilver = iridColor * (specSilver * 2.0 + specSharp * 5.0);
  vec3 chromeViolet = vec3(0.65, 0.1, 1.0) * specViolet * 1.8;
  vec3 chromeRim    = mix(vec3(0.0, 0.94, 1.0), vec3(1.0, 0.0, 0.52), N.y * 0.5 + 0.5) * fresnel * 1.8;

  // Dark charcoal obsidian metal base
  vec3 chromeBase = mix(vec3(0.02, 0.025, 0.04), vec3(0.14, 0.16, 0.22), h);

  // Liquid chrome surface composition
  vec3 chromeSurface = chromeBase + chromeCyan + chromeMag + chromeSilver + chromeViolet + chromeRim;

  // Masking liquid vs background refraction
  float liquidMask = smoothstep(0.05, 0.8, h);
  vec3 refractedGlow = bgDeep + vec3(0.0, 0.94, 1.0) * specCyan * 0.6 + vec3(1.0, 0.0, 0.52) * specMag * 0.6;

  vec3 finalColor = mix(bgDeep, chromeSurface + refractedGlow * 0.35, liquidMask);

  // High-contrast gamma curve for crisp deep charcoal & matte black depth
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
    let scrollYTarget = 0;
    let currentScrollY = 0;
    let isVisible = true;

    // Scroll listener for 3D parallax
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollYTarget = window.scrollY / maxScroll;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // 2D Canvas fallback if WebGL is unavailable
    if (!gl) {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const draw2DFallback = (now: number) => {
        const t = (now - startTime) * 0.001 * speed;
        const w = canvas.width;
        const h = canvas.height;

        ctx.fillStyle = "#040509";
        ctx.fillRect(0, 0, w, h);

        const grad1 = ctx.createRadialGradient(
          w * (0.3 + Math.sin(t * 0.5) * 0.25),
          h * (0.35 + Math.cos(t * 0.4) * 0.25),
          50,
          w * 0.5,
          h * 0.5,
          w * 0.85
        );
        grad1.addColorStop(0, "rgba(0, 240, 255, 0.3)");
        grad1.addColorStop(0.5, "rgba(236, 72, 153, 0.25)");
        grad1.addColorStop(1, "rgba(4, 5, 9, 0)");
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
        window.removeEventListener("scroll", onScroll);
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
    const uScroll = gl.getUniformLocation(program, "u_scroll");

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
      currentScrollY += (scrollYTarget - currentScrollY) * 0.08;

      const elapsed = (now - startTime) * 0.001 * speed;

      gl.useProgram(program);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uScroll, currentScrollY);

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
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
      if (gl && program) {
        gl.deleteProgram(program);
      }
    };
  }, [speed]);

  return (
    <div
      className={cn(
        "fixed inset-0 -z-50 pointer-events-none select-none overflow-hidden bg-[#040509]",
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
