'use client';

import { useState } from 'react';
import { Hero } from '@/components/hero/Hero';
import { Experience } from '@/components/experience/Experience';
import { Menu } from '@/components/menu/Menu';
import { Gallery } from '@/components/gallery/Gallery';
import { Location } from '@/components/location/Location';
import { AgencyPitch } from '@/components/agency-pitch/AgencyPitch';
import { Footer } from '@/components/ui/Footer';
import { Header } from '@/components/layout/Header';
import { ReservationModal } from '@/components/reservation/ReservationModal';

export default function HomePage() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-brand-cream">
      <Header onReserveClick={() => setIsReservationOpen(true)} />
      <ReservationModal isOpen={isReservationOpen} onClose={() => setIsReservationOpen(false)} />
      <main>
        <Hero onReserveClick={() => setIsReservationOpen(true)} />
        <Experience />
        <Menu />
        <Gallery />
        <Location />
        <AgencyPitch />
      </main>
      <Footer />
    </div>
  );
}