'use client';

import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { particleVertexShader, particleFragmentShader } from '@/lib/three/shaders/particleShader';

const PARTICLE_COUNT = 4000;

interface ParticleFieldProps {
  progress?: number;
}

export function ParticleField({ progress = 0 }: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points | null>(null);
  const geometryRef = useRef<THREE.BufferGeometry | null>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);

  // Initialize geometry and attributes
  useEffect(() => {
    const points = pointsRef.current;
    if (!points) return;

    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const opacities = new Float32Array(PARTICLE_COUNT);
    const phases = new Float32Array(PARTICLE_COUNT);

    const colorBase = new THREE.Color(0xc89b54); // saffron
    const colorWarm = new THREE.Color(0xffd48a);
    const colorBright = new THREE.Color(0xfff0c8);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Spherical distribution with density variation
      const radius = 10 + Math.random() * 12;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi) * 0.5; // Flatten slightly
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

      sizes[i] = 0.3 + Math.random() * 1.2;
      phases[i] = Math.random();

      // Color variation
      const colorMix = Math.random();
      let color: THREE.Color;
      if (colorMix < 0.35) color = colorBase.clone();
      else if (colorMix < 0.65) color = colorWarm.clone();
      else color = colorBright.clone();

      // Add slight variation
      color.offsetHSL(
        (Math.random() - 0.5) * 0.08,
        (Math.random() - 0.5) * 0.15,
        (Math.random() - 0.5) * 0.2
      );

      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      opacities[i] = 0.25 + Math.random() * 0.55;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('customColor', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('opacity', new THREE.BufferAttribute(opacities, 1));
    geometry.setAttribute('phase', new THREE.BufferAttribute(phases, 1));

    geometryRef.current = geometry;
    points.geometry = geometry;
  }, []);

  // Initialize material
  useEffect(() => {
    if (!pointsRef.current) return;

    const material = new THREE.ShaderMaterial({
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uScrollProgress: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uParticleSize: { value: 1.0 },
      },
    });

    materialRef.current = material;
    pointsRef.current.material = material;
  }, []);

  // Animation loop
  useFrame((state) => {
    if (!materialRef.current) return;

    materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    materialRef.current.uniforms.uScrollProgress.value = Math.min((progress ?? 0) * 2, 1);
  });

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!materialRef.current) return;
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      materialRef.current.uniforms.uMouse.value.set(x, y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Cleanup
  useEffect(() => {
    return () => {
      geometryRef.current?.dispose();
      materialRef.current?.dispose();
    };
  }, []);

  return <points ref={pointsRef} />;
}