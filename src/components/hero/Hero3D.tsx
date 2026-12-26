'use client';

import { Suspense, useEffect, useState } from 'react';
import { useScroll } from '@/hooks/useScroll';
import { useLenis } from '@/hooks/useLenis';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Scene } from './Scene';
import { HeroContent } from './HeroContent';

interface Hero3DProps {
  onReserveClick: () => void;
}

function HeroCanvas({ onReserveClick }: Hero3DProps) {
  const reducedMotion = useReducedMotion();
  const { progress } = useScroll();
  const lenis = useLenis();
  const [cameraPosition, setCameraPosition] = useState({ x: 0, y: 0, z: 18 });

  // Update camera position based on scroll
  useEffect(() => {
    const targetY = progress * 8; // Camera rises slightly
    const targetZ = 18 + progress * 4; // Camera pulls back
    const targetX = Math.sin(progress * Math.PI * 2) * 2; // Subtle horizontal drift

    setCameraPosition({
      x: targetX,
      y: targetY,
      z: targetZ,
    });
  }, [progress]);

  return (
    <div className="absolute inset-0 z-0" aria-hidden="true">
      <Scene
        reducedMotion={reducedMotion}
        scrollProgress={progress}
        cameraPosition={cameraPosition}
      />

      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-brand-obsidian/60" />
      <div className="absolute inset-0 bg-radial-gradient-saffron opacity-20" />
      <div className="absolute inset-0 bg-pattern-noise opacity-30" />
    </div>
  );
}

function HeroFallback() {
  return (
    <div className="absolute inset-0 z-0 bg-brand-obsidian" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-saffron/10 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-pattern-noise opacity-30" />
    </div>
  );
}

export function Hero3D({ onReserveClick }: Hero3DProps) {
  const reducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden" aria-labelledby="hero-title">
        <HeroFallback />
        <HeroContent onReserveClick={onReserveClick} />
      </section>
    );
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" aria-labelledby="hero-title">
      <Suspense fallback={<HeroFallback />}>
        <HeroCanvas onReserveClick={onReserveClick} />
      </Suspense>
      <HeroContent onReserveClick={onReserveClick} />
    </section>
  );
}