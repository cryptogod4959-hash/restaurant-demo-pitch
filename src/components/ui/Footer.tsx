'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, Globe, ExternalLink } from 'lucide-react';
import { restaurantConfig } from '@/config/restaurant';
import { cn } from '@/lib/utils';

export function Footer() {
  const { name, tagline, description, contact, social } = restaurantConfig;

  const footerLinks = {
    experience: [
      { label: "Chef's Table", href: '/experience#chefs-table' },
      { label: 'Private Dining', href: '/experience#private-dining' },
      { label: 'Sommelier Experience', href: '/experience#sommelier' },
      { label: 'Gift Cards', href: '/gift-cards' },
    ],
    menu: [
      { label: "Tasting Menus", href: '/menu#tasting' },
      { label: 'Wine Pairings', href: '/menu#wine' },
      { label: 'Dietary Options', href: '/menu#dietary' },
      { label: 'Seasonal Specials', href: '/menu#specials' },
    ],
    company: [
      { label: 'Our Story', href: '/about' },
      { label: 'Team', href: '/about#team' },
      { label: 'Press', href: '/press' },
      { label: 'Careers', href: '/careers' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Accessibility', href: '/accessibility' },
      { label: 'Cookie Policy', href: '/cookies' },
    ],
  };

  const formatHours = (hours: Record<string, string>) => {
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const;
    return days.map((day) => ({
      day: day.charAt(0).toUpperCase() + day.slice(1),
      hours: hours[day],
    }));
  };

  const hours = formatHours(contact.hours);

  return (
    <footer className="bg-brand-charcoal text-brand-cream" role="contentinfo">
      <div className="container py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-16">
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-3">
              <h2 className="font-display text-display-sm font-light tracking-tight">{name}</h2>
              <p className="text-caption text-brand-gold uppercase tracking-wider">{tagline}</p>
            </div>
            <p className="text-body text-brand-cream/70 max-w-xs">{description}</p>
            <div className="flex flex-wrap gap-4">
              <a
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-brand-cream/10 hover:bg-brand-cream/20 transition-colors"
                aria-label="Follow us on Instagram"
              >
                <Globe className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href={social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-brand-cream/10 hover:bg-brand-cream/20 transition-colors"
                aria-label="Follow us on Twitter"
              >
                <ExternalLink className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href={social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-brand-cream/10 hover:bg-brand-cream/20 transition-colors"
                aria-label="Follow us on Facebook"
              >
                <Globe className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-labelledby="experience-heading" className="space-y-4">
            <h3 id="experience-heading" className="text-caption text-brand-gold uppercase tracking-wider">
              Experience
            </h3>
            <ul className="space-y-3" role="list">
              {footerLinks.experience.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body text-brand-cream/70 hover:text-brand-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="menu-heading" className="space-y-4">
            <h3 id="menu-heading" className="text-caption text-brand-gold uppercase tracking-wider">
              Menu
            </h3>
            <ul className="space-y-3" role="list">
              {footerLinks.menu.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body text-brand-cream/70 hover:text-brand-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="company-heading" className="space-y-4">
            <h3 id="company-heading" className="text-caption text-brand-gold uppercase tracking-wider">
              Company
            </h3>
            <ul className="space-y-3" role="list">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body text-brand-cream/70 hover:text-brand-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 pt-12 border-t border-brand-cream/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <h3 className="text-caption text-brand-gold uppercase tracking-wider">Contact & Hours</h3>
              <address className="not-italic space-y-3 text-body text-brand-cream/70">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 text-brand-gold" aria-hidden="true" />
                  <div>
                    <p>{contact.address.street}</p>
                    <p>{contact.address.city}, {contact.address.state} {contact.address.zip}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 flex-shrink-0 text-brand-gold" aria-hidden="true" />
                  <a href={`tel:${contact.phone}`} className="hover:text-brand-gold transition-colors">
                    {contact.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 flex-shrink-0 text-brand-gold" aria-hidden="true" />
                  <a href={`mailto:${contact.email}`} className="hover:text-brand-gold transition-colors">
                    {contact.email}
                  </a>
                </div>
              </address>
            </div>

            <div className="space-y-4">
              <h3 className="text-caption text-brand-gold uppercase tracking-wider">Hours</h3>
              <dl className="space-y-2 text-body text-brand-cream/70">
                {hours.map(({ day, hours: dayHours }) => (
                  <div key={day} className="flex justify-between gap-4">
                    <dt className="font-medium text-brand-cream">{day}</dt>
                    <dd className="text-align-right whitespace-nowrap">{dayHours}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="space-y-4">
              <h3 className="text-caption text-brand-gold uppercase tracking-wider">Reservations</h3>
              <div className="space-y-3">
                <a
                  href={social.openTable}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full justify-center"
                >
                  Book on OpenTable
                </a>
                <a
                  href={social.resy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full justify-center"
                >
                  Book on Resy
                </a>
                <p className="text-body-sm text-brand-cream/50 text-center">
                  Or call {contact.phone}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-brand-cream/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-body-sm text-brand-cream/50">
              © {new Date().getFullYear()} {name}. All rights reserved.
            </p>
            <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-6">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-body-sm text-brand-cream/50 hover:text-brand-gold transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <p className="text-body-sm text-brand-cream/50">
              Made with care in NYC
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}