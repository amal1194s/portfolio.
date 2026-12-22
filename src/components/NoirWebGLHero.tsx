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

// Real-time GLSL gravitational lens & liquid signal-red noir caustic shader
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
    vec2 center = (uMouse - 0.5) * aspect * 0.55 + vec2(0.28 * aspect.x, 0.04);

    vec2 delta = uv - center;
    float dist = length(delta);

    // Gravitational lens warp
    float lens = 0.032 / (dist + 0.16);
    vec2 warped = uv + normalize(delta + vec2(0.0001)) * lens * sin(uTime * 0.65 - dist * 9.0);

    float n = noise(warped * 3.8 + uTime * 0.12) * 0.55
            + noise(warped * 8.0 - uTime * 0.18) * 0.25;

    // Crimson event-horizon ring
    float ring = exp(-pow((dist - 0.36) * 14.0, 2.0));
    float coreGlow = exp(-dist * 3.4);
    float smoke = smoothstep(0.28, 0.78, n) * smoothstep(1.3, 0.12, dist);

    vec3 red = vec3(0.882, 0.024, 0.0);
    vec3 warm = vec3(0.95, 0.94, 0.92);

    vec3 col = vec3(0.0);
    col += red * (ring * 0.52 + coreGlow * 0.28 + smoke * 0.18);
    col += warm * (ring * 0.14);

    // Alpha transparency so hero photography blends cleanly beneath
    float alpha = clamp(ring * 0.55 + coreGlow * 0.34 + smoke * 0.25, 0.0, 0.72);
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
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return; // gracefully fall back to static hero photography
    }

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Scene 1: Fullscreen GLSL lens shader backdrop
    const bgScene = new THREE.Scene();
    const bgCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const shaderUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.55, 0.48) },
      uResolution: { value: new THREE.Vector2(container.clientWidth, container.clientHeight) },
    };
    const shaderMat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms: shaderUniforms,
      transparent: true,
      depthWrite: false,
    });
    const bgGeo = new THREE.PlaneGeometry(2, 2);
    bgScene.add(new THREE.Mesh(bgGeo, shaderMat));

    // Scene 2: Real 3D orbital monolith + gimbal rings + depth particles
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      46,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, 6.2);

    const rig = new THREE.Group();
    rig.position.set(isMobile ? 0 : 2.15, isMobile ? 0.55 : 0.1, 0);
    scene.add(rig);

    // Dark sculpted icosahedron wireframe
    const icoGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const icoWire = new THREE.EdgesGeometry(icoGeo);
    const icoMat = new THREE.LineBasicMaterial({
      color: 0xf2f0eb,
      transparent: true,
      opacity: 0.22,
    });
    const icoMesh = new THREE.LineSegments(icoWire, icoMat);
    rig.add(icoMesh);

    // Inner obsidian core
    const coreGeo = new THREE.IcosahedronGeometry(0.92, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x050505,
      transparent: true,
      opacity: 0.72,
    });
    rig.add(new THREE.Mesh(coreGeo, coreMat));

    // Precision signal-red orbital gimbal ring 1
    const ring1Geo = new THREE.TorusGeometry(1.92, 0.012, 12, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xe10600,
      transparent: true,
      opacity: 0.78,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.38;
    rig.add(ring1);

    // Counter-rotating off-white orbital ring 2
    const ring2Geo = new THREE.TorusGeometry(2.35, 0.006, 8, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xf2f0eb,
      transparent: true,
      opacity: 0.28,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI * 0.25;
    rig.add(ring2);

    // 3D depth particle cloud
    const particleCount = isMobile ? 160 : 520;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const whiteColor = new THREE.Color(0xf2f0eb);
    const redColor = new THREE.Color(0xe10600);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 14;
      positions[i3 + 1] = (Math.random() - 0.5) * 9;
      positions[i3 + 2] = (Math.random() - 0.5) * 10 - 1.5;
      const c = i % 7 === 0 ? redColor : whiteColor;
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const ptGeo = new THREE.BufferGeometry();
    ptGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    ptGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const ptMat = new THREE.PointsMaterial({
      size: isMobile ? 0.045 : 0.036,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(ptGeo, ptMat);
    scene.add(particles);

    // Interaction state
    const targetMouse = { x: 0.5, y: 0.5 };
    const smoothMouse = { x: 0.5, y: 0.5 };
    let scrollY = window.scrollY;
    let inView = true;

    const onMove = (e: MouseEvent) => {
      targetMouse.x = e.clientX / Math.max(window.innerWidth, 1);
      targetMouse.y = 1 - e.clientY / Math.max(window.innerHeight, 1);
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      shaderUniforms.uResolution.value.set(w, h);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    renderer.autoClear = false;
    const clock = new THREE.Clock();
    let raf = 0;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (!inView) return;

      const t = clock.getElapsedTime();
      smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.05;
      smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.05;

      shaderUniforms.uTime.value = t;
      shaderUniforms.uMouse.value.set(smoothMouse.x, smoothMouse.y);

      const scrollFactor = Math.min(scrollY / Math.max(window.innerHeight, 1), 1.5);

      icoMesh.rotation.y = t * 0.16 + (smoothMouse.x - 0.5) * 0.7;
      icoMesh.rotation.x = t * 0.11 + (0.5 - smoothMouse.y) * 0.55;
      ring1.rotation.z = t * 0.24;
      ring1.rotation.x = Math.PI * 0.38 + (smoothMouse.y - 0.5) * 0.45;
      ring2.rotation.z = -t * 0.14;
      ring2.rotation.y = Math.PI * 0.25 + (smoothMouse.x - 0.5) * 0.5;

      rig.position.z = -scrollFactor * 2.4;
      rig.position.y = (isMobile ? 0.55 : 0.1) + scrollFactor * 0.9;

      particles.rotation.y = t * 0.025 + (smoothMouse.x - 0.5) * 0.16;
      particles.rotation.x = (0.5 - smoothMouse.y) * 0.12;

      renderer.clear();
      renderer.render(bgScene, bgCam);
      renderer.clearDepth();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      bgGeo.dispose();
      shaderMat.dispose();
      icoGeo.dispose();
      icoWire.dispose();
      icoMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      ptGeo.dispose();
      ptMat.dispose();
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
