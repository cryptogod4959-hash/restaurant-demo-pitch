'use client';

import { motion } from 'framer-motion';
import { ArrowRight, MousePointer2, Calendar, Menu } from 'lucide-react';
import { restaurantConfig } from '@/config/restaurant';
import { cn } from '@/lib/utils';

interface HeroContentProps {
  className?: string;
  onReserveClick: () => void;
}

export function HeroContent({ className, onReserveClick }: HeroContentProps) {
  const { name, tagline, hero } = restaurantConfig;

  return (
    <div className={cn('relative z-10 container px-6 py-20 max-w-7xl', className)}>
      <motion.div
        className="text-center max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      >
        <motion.span
          className="inline-block text-caption uppercase tracking-widest text-brand-saffron mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          {tagline}
        </motion.span>

        <motion.h1
          className="font-display text-display-2xl sm:text-display-3xl lg:text-display-4xl font-light tracking-tight text-text-primary mb-8 leading-[1.1]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="block">{name}</span>
          <span className="block font-light gradient-text">{hero?.headline || 'Where Heritage Meets Horizon'}</span>
        </motion.h1>

        <motion.p
          className="text-lead sm:text-body-lg text-text-secondary mx-auto mb-16 max-w-3xl leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          {hero?.subheadline || 'Wood-fired specialties, artisanal mocktails, and Hyderabadi heirloom recipes in a space designed for unforgettable gatherings.'}
        </motion.p>

        {/* Primary CTA Group */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <motion.button
            onClick={onReserveClick}
            className="btn-gold group relative px-12 py-5 text-heading-sm font-medium gap-3 min-w-[220px] sm:min-w-[260px]"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Calendar className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
            <span>Reserve a Table</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1 flex-shrink-0" aria-hidden="true" />
          </motion.button>
          <motion.a
            href="#menu"
            className="btn-secondary group relative px-12 py-5 text-heading-sm font-medium gap-3 min-w-[220px] sm:min-w-[260px]"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Menu className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
            <span>Explore Menu</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1 flex-shrink-0" aria-hidden="true" />
          </motion.a>
        </motion.div>

        {/* Secondary trust indicators */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-sm text-text-muted/70"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-saffron" aria-hidden="true" />
            Open daily 12 PM – 11 PM
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-saffron" aria-hidden="true" />
            Jubilee Hills, Hyderabad
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-saffron" aria-hidden="true" />
            +91 40 2354 1234
          </span>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        aria-hidden="true"
      >
        <span className="text-caption text-text-muted uppercase tracking-wider">Scroll to explore</span>
        <motion.div className="w-6 h-10 border-2 border-border-dark/50 rounded-full flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-1.5 bg-brand-saffron rounded-full"
            animate={{ y: [0, 12, 0], opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
        <MousePointer2 className="w-5 h-5 text-text-muted/50" />
      </motion.div>
    </div>
  );
}