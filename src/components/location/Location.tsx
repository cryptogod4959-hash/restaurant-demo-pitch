'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Navigation, Car, Train, Bus, Shield } from 'lucide-react';
import { staggerContainer, staggerItem, fadeInUp } from '@/lib/motion';
import { Card, SectionDivider, Badge } from '@/components/ui';
import { cn } from '@/lib/utils';
import { restaurantConfig } from '@/config/restaurant';

const formatHours = (hours: Record<string, string>) => {
  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const;
  return days.map((day) => ({
    day: day.charAt(0).toUpperCase() + day.slice(1).substring(0, 3),
    fullDay: day.charAt(0).toUpperCase() + day.slice(1),
    hours: hours[day],
    isClosed: hours[day] === 'Closed',
  }));
};

const parkingInfo = {
  valet: true,
  selfPark: false,
  streetParking: true,
  nearbyGarages: [
    'Madison Square Park Garage - 0.1 mi',
    'Park Avenue Garage - 0.2 mi',
    '23rd Street Garage - 0.3 mi',
  ],
  details: 'Valet service available Thursday–Saturday, 5:00 PM – 11:00 PM. Street parking available after 7:00 PM on weekdays and all day Sunday.',
};

const transitInfo = {
  subway: [
    { line: '6', station: '23rd St & Park Ave', walk: '3 min' },
    { line: 'R, W', station: '23rd St & Broadway', walk: '5 min' },
    { line: 'N, Q, R, W', station: '28th St & Broadway', walk: '6 min' },
  ],
  bus: [
    { route: 'M1', stops: 'Madison Ave & 23rd St', walk: '1 min' },
    { route: 'M2', stops: 'Madison Ave & 23rd St', walk: '1 min' },
    { route: 'M3', stops: 'Madison Ave & 23rd St', walk: '1 min' },
    { route: 'M5', stops: '5th Ave & 23rd St', walk: '3 min' },
  ],
  train: [
    { line: 'LIRR', station: 'Grand Central Terminal', walk: '15 min / 5 min taxi' },
    { line: 'Metro-North', station: 'Grand Central Terminal', walk: '15 min / 5 min taxi' },
  ],
};

export function Location() {
  const hours = formatHours(restaurantConfig.contact.hours);

  return (
    <section id="location" className="section bg-brand-cream" aria-labelledby="location-heading">
      <div className="section-inner">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        >
          <span className="text-caption text-brand-gold uppercase tracking-widest">Visit Us</span>
          <h2 id="location-heading" className="heading-section text-text-primary mt-4 mb-6">
            Find AURA
          </h2>
          <p className="text-lead text-text-secondary">
            Located in the heart of NoMad, steps from Madison Square Park and the Flatiron District.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <motion.div
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
          >
            <div className="aspect-video rounded-2xl overflow-hidden bg-brand-charcoal/10">
              <iframe
                title="AURA Restaurant Location"
                src={restaurantConfig.location.mapEmbedUrl}
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="p-6 hover-lift" hover>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-gold/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-brand-gold" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="heading-sm text-text-primary mb-2">Address</h3>
                    <address className="not-italic text-body text-text-secondary space-y-1">
                      <p>{restaurantConfig.contact.address.street}</p>
                      <p>{restaurantConfig.contact.address.city}, {restaurantConfig.contact.address.state} {restaurantConfig.contact.address.zip}</p>
                    </address>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover-lift" hover>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-gold/20 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-brand-gold" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="heading-sm text-text-primary mb-2">Phone</h3>
                    <a href={`tel:${restaurantConfig.contact.phone}`} className="text-body text-text-secondary hover:text-brand-gold transition-colors">
                      {restaurantConfig.contact.phone}
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover-lift" hover>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-gold/20 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-brand-gold" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="heading-sm text-text-primary mb-2">Email</h3>
                    <a href={`mailto:${restaurantConfig.contact.email}`} className="text-body text-text-secondary hover:text-brand-gold transition-colors">
                      {restaurantConfig.contact.email}
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover-lift" hover>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-gold/20 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-brand-gold" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="heading-sm text-text-primary mb-2">Hours</h3>
                    <p className="text-body text-text-secondary">Tue–Sat: 5:30 PM – 11:00 PM</p>
                    <p className="text-body-sm text-text-muted">Sun–Mon: Closed</p>
                  </div>
                </div>
              </Card>
            </div>
          </motion.div>

          <motion.aside
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
          >
            <Card className="p-6">
              <h3 className="heading-md text-text-primary mb-6">Weekly Hours</h3>
              <dl className="space-y-3">
                {hours.map(({ fullDay, hours: dayHours, isClosed }) => (
                  <div key={fullDay} className="flex justify-between items-center py-2 border-b border-border-light last:border-0">
                    <dt className={cn('font-medium', isClosed && 'text-text-muted')}>{fullDay}</dt>
                    <dd className={cn('text-body text-align-right whitespace-nowrap', isClosed ? 'text-text-muted' : 'text-text-secondary')}>
                      {dayHours}
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>

            <Card className="p-6">
              <h3 className="heading-md text-text-primary mb-6">Parking</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Badge variant="gold" size="sm" dot dotColor="#D4A843">Valet Available</Badge>
                </div>
                <p className="text-body-sm text-text-secondary">{parkingInfo.details}</p>
                <h4 className="font-medium text-text-primary">Nearby Garages</h4>
                <ul className="space-y-2 text-body-sm text-text-secondary" role="list">
                  {parkingInfo.nearbyGarages.map((garage) => (
                    <li key={garage} className="flex items-center gap-2">
                      <Car className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                      {garage}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="heading-md text-text-primary mb-6">Public Transit</h3>
              <div className="space-y-5">
                <div>
                  <h4 className="font-medium text-text-primary mb-3 flex items-center gap-2">
                    <Train className="w-4 h-4" aria-hidden="true" />
                    Subway
                  </h4>
                  <ul className="space-y-2 text-body-sm text-text-secondary" role="list">
                    {transitInfo.subway.map((s) => (
                      <li key={s.station} className="flex items-center gap-2">
                        <Badge variant="outline" size="sm" className="text-brand-gold border-brand-gold/30">{s.line}</Badge>
                        <span>{s.station}</span>
                        <span className="text-text-muted">({s.walk} walk)</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium text-text-primary mb-3 flex items-center gap-2">
                    <Bus className="w-4 h-4" aria-hidden="true" />
                    Bus
                  </h4>
                  <ul className="space-y-2 text-body-sm text-text-secondary" role="list">
                    {transitInfo.bus.map((b) => (
                      <li key={b.route} className="flex items-center gap-2">
                        <Badge variant="outline" size="sm" className="text-brand-gold border-brand-gold/30">{b.route}</Badge>
                        <span>{b.stops}</span>
                        <span className="text-text-muted">({b.walk} walk)</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium text-text-primary mb-3 flex items-center gap-2">
                    <Navigation className="w-4 h-4" aria-hidden="true" />
                    Train
                  </h4>
                  <ul className="space-y-2 text-body-sm text-text-secondary" role="list">
                    {transitInfo.train.map((t) => (
                      <li key={t.line} className="flex items-center gap-2">
                        <Badge variant="outline" size="sm" className="text-brand-gold border-brand-gold/30">{t.line}</Badge>
                        <span>{t.station}</span>
                        <span className="text-text-muted">({t.walk})</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          </motion.aside>
        </div>

        <SectionDivider>Getting Here</SectionDivider>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Navigation, title: 'Driving Directions', description: 'From FDR Drive: Exit 16 toward E 23rd St. Continue on E 23rd St to Madison Ave.', cta: 'Get Directions', link: 'https://maps.google.com/?daddr=128+Madison+Ave,+New+York,+NY+10016' },
            { icon: Train, title: 'From Grand Central', description: 'Take the 6 train downtown 2 stops to 23rd St. Walk east on 23rd St to Madison Ave (3 min).', cta: 'View Transit', link: 'https://new.mta.info/' },
            { icon: Shield, title: 'Accessibility', description: 'Street-level entrance with ramp access. Accessible restroom available. Service animals welcome.', cta: 'Learn More', link: '/accessibility' },
          ].map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: index * 0.1 }}
              className="card p-6 text-center"
            >
              <div className="w-14 h-14 rounded-xl bg-brand-gold/20 flex items-center justify-center mx-auto mb-4 text-brand-gold">
                <item.icon className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="heading-md text-text-primary mb-2">{item.title}</h3>
              <p className="text-body text-text-secondary mb-4">{item.description}</p>
              <a href={item.link} target="_blank" rel="noopener noreferrer" className="link font-medium inline-flex">
                {item.cta}
                <Navigation className="w-4 h-4 ml-1" aria-hidden="true" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}