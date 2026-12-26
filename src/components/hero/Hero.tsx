'use client';

import { Hero3D } from './Hero3D';

interface HeroProps {
  onReserveClick: () => void;
}

export function Hero({ onReserveClick }: HeroProps) {
  return <Hero3D onReserveClick={onReserveClick} />;
}