'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

// Smooth reactive liquid-crimson light veil & subtle gravitational ripple responding to cursor
const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 uv = (vUv - 0.5) * aspect;
    vec2 m = (uMouse - 0.5) * aspect;

    float d = length(uv - m);

    // Liquid silk wave distortion driven by cursor proximity
    float ripple = sin(d * 10.0 - uTime * 1.4) * exp(-d * 2.8) * 0.18;
    vec2 flowUv = uv * 2.2 + vec2(uTime * 0.10, -uTime * 0.07);
    float n1 = noise(flowUv);
    float n2 = noise(flowUv * 1.8 - vec2(uTime * 0.12, uTime * 0.09) + n1 * 0.65);

    // Subtle glowing crimson ribbons & cursor caustic halo
    float ribbon = smoothstep(0.45, 0.85, sin((uv.x * 2.6 + uv.y * 1.9 + n2 * 1.6 - uTime * 0.28) * 3.14159));
    float mouseHalo = exp(-d * 3.1);

    vec3 crimson = vec3(0.92, 0.05, 0.02);
    vec3 ember = vec3(1.0, 0.28, 0.12);

    vec3 col = crimson * (ribbon * 0.22 + mouseHalo * 0.42 + max(ripple, 0.0) * 0.6)
             + ember * (mouseHalo * 0.16);

    float alpha = clamp(ribbon * 0.18 + mouseHalo * 0.36 + abs(ripple) * 0.35, 0.0, 0.55);
    gl_FragColor = vec4(col, alpha);
  }
`;

export default function NoirWebGLHero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(container.clientWidth, container.clientHeight) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    scene.add(new THREE.Mesh(geometry, material));

    const target = { x: 0.5, y: 0.5 };
    const smooth = { x: 0.5, y: 0.5 };
    let inView = true;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX / Math.max(window.innerWidth, 1);
      target.y = 1 - e.clientY / Math.max(window.innerHeight, 1);
    };
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let raf = 0;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (!inView) return;
      smooth.x += (target.x - smooth.x) * 0.06;
      smooth.y += (target.y - smooth.y) * 0.06;
      uniforms.uTime.value = clock.getElapsedTime();
      uniforms.uMouse.value.set(smooth.x, smooth.y);
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-[1] mix-blend-screen"
      aria-hidden="true"
    />
  );
}
