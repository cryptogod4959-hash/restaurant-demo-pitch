'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu as MenuIcon, X, Calendar, MapPin, Phone, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';
import { restaurantConfig } from '@/config/restaurant';
import { useLenis } from '@/hooks/useLenis';

const navItems = [
  { href: '#experience', label: 'Experience' },
  { href: '#menu', label: 'Menu' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#location', label: 'Location' },
];

export function Header({ onReserveClick }: { onReserveClick: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element && lenis) {
      lenis.scrollTo(element, { offset: -80, duration: 1.2 });
      setIsMobileMenuOpen(false);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        setIsMobileMenuOpen(false);
      }
    }
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-brand-obsidian/95 backdrop-blur-md border-b border-brand-saffron/20 shadow-[0_4px_40px_rgba(0,0,0,0.3)]'
          : 'bg-transparent'
      )}
    >
      <nav className="container mx-auto px-6" aria-label="Main navigation">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link
            href="#"
            className="flex items-center gap-3 font-display text-xl lg:text-2xl font-light text-text-primary hover:text-brand-saffron transition-colors"
            aria-label={`${restaurantConfig.name} - Home`}
          >
            <span className="relative">
              <span className="text-brand-saffron">{restaurantConfig.name.split(' ')[0]}</span>
              <span className="ml-1 font-light">{restaurantConfig.name.split(' ').slice(1).join(' ')}</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="text-body text-text-secondary hover:text-brand-saffron transition-colors font-medium relative py-2"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-brand-saffron scale-x-0 origin-right transition-transform duration-300 hover:scale-x-100 hover:origin-left" />
              </button>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="#"
              className="text-body text-text-secondary hover:text-brand-saffron transition-colors flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              {restaurantConfig.contact.phone}
            </Link>
            <button
              onClick={onReserveClick}
              className="btn-gold px-8 py-3 text-heading-sm gap-2 group"
            >
              Reserve a Table
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg bg-brand-charcoal/50 text-text-primary hover:bg-brand-charcoal transition-colors"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden bg-brand-obsidian/98 backdrop-blur-xl flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
          >
            <div className="flex items-center justify-between h-20 px-6 border-b border-brand-charcoal/30">
              <span className="font-display text-xl font-light text-text-primary">
                {restaurantConfig.name}
              </span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-brand-charcoal transition-colors"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex-1 px-6 py-8 overflow-y-auto">
              <ul className="space-y-6" role="list">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <button
                      onClick={() => scrollToSection(item.href)}
                      className="w-full text-left text-2xl font-light text-text-primary hover:text-brand-saffron transition-colors py-2"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-12 pt-8 border-t border-brand-charcoal/30 space-y-4">
                <a
                  href={`tel:${restaurantConfig.contact.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-3 text-text-secondary hover:text-brand-saffron transition-colors"
                >
                  <Phone className="w-6 h-6 text-brand-saffron" />
                  <span className="text-lg">{restaurantConfig.contact.phone}</span>
                </a>
                <a
                  href={`mailto:${restaurantConfig.contact.email}`}
                  className="flex items-center gap-3 text-text-secondary hover:text-brand-saffron transition-colors"
                >
                  <Mail className="w-6 h-6 text-brand-saffron" />
                  <span className="text-lg">{restaurantConfig.contact.email}</span>
                </a>
                <div className="flex items-center gap-3 text-text-secondary">
                  <MapPin className="w-6 h-6 text-brand-saffron" />
                  <span className="text-lg">{restaurantConfig.contact.address.street}, {restaurantConfig.contact.address.city}</span>
                </div>
              </div>

              <button
                onClick={onReserveClick}
                className="mt-8 btn-gold w-full py-4 text-heading-sm"
              >
                Reserve a Table
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}