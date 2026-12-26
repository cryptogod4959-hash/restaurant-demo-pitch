'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Utensils, Users, Sparkles, Wine, ArrowRight, Flame, Gem } from 'lucide-react';
import { staggerContainer, staggerItem, fadeInUp } from '@/lib/motion';
import { Card, CardGrid, SectionDivider } from '@/components/ui';
import { cn } from '@/lib/utils';
import { restaurantConfig } from '@/config/restaurant';

const experiences = [
  {
    id: 'ambiance',
    icon: Gem,
    title: 'Ambiance',
    shortDescription: 'Vaulted ceilings, hand-carved jaali screens, and warm amber lighting create an intimate sanctuary above the city.',
    description: 'Step into a space where heritage architecture meets contemporary design. Hand-carved sandstone jaali screens filter golden light across marble floors, while vaulted ceilings create an expansive sense of grandeur. Every corner tells a story of Hyderabad\'s Nizami legacy reimagined for the modern diner.',
    features: ['Vaulted ceilings', 'Hand-carved jaali screens', 'Amber ambient lighting', 'Rooftop city views'],
    ctaText: 'Explore the Space',
    ctaLink: '#gallery',
    image: restaurantConfig.experience.ambiance.image,
    imageAlt: restaurantConfig.experience.ambiance.imageAlt,
  },
  {
    id: 'culinary',
    icon: Flame,
    title: 'Culinary Craft',
    shortDescription: 'Our tandoor burns mango wood at 480°C. Every kebab carries the smoke of generations.',
    description: 'Witness the alchemy of fire and flavor in our open kitchen. The traditional clay tandoor, fueled by aromatic mango wood, reaches temperatures of 480°C — sealing in juices while imparting a distinctive smoky essence. From the legendary pathar ka gosht to delicate tandoori jhinga, each dish carries the soul of generations of Hyderabadi khansamas.',
    features: ['Mango wood tandoor (480°C)', 'Generational recipes', 'Open kitchen theater', 'Heritage spice blends'],
    ctaText: 'View the Menu',
    ctaLink: '#menu',
    image: restaurantConfig.experience.culinary.image,
    imageAlt: restaurantConfig.experience.culinary.imageAlt,
  },
  {
    id: 'private',
    icon: Users,
    title: 'Private Dining',
    shortDescription: 'The Nizam Room seats 12. Curated tasting menus, dedicated service, and a cellar of rare vintages.',
    description: 'Named after Hyderabad\'s legendary rulers, The Nizam Room offers an exclusive sanctuary for up to 12 guests. With a private entrance, dedicated service team, and access to our sommelier\'s reserve cellar, every detail is orchestrated for intimate celebrations, business gatherings, or culinary adventures shared among friends.',
    features: ['Seats up to 12 guests', 'Dedicated service team', 'Sommelier\'s reserve cellar', 'Customizable tasting menus'],
    ctaText: 'Inquire About Private Dining',
    ctaLink: '#reservation',
    image: restaurantConfig.experience.private.image,
    imageAlt: restaurantConfig.experience.private.imageAlt,
  },
];

export function Experience() {
  return (
    <section id="experience" className="section bg-brand-obsidian" aria-labelledby="experience-heading">
      <div className="section-inner">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        >
          <span className="text-caption text-brand-saffron uppercase tracking-widest">Our Experiences</span>
          <h2 id="experience-heading" className="heading-section text-text-primary mt-4 mb-6">
            Curated Culinary Journeys
          </h2>
          <p className="text-lead text-text-secondary">
            Beyond our main dining room, we offer exclusive experiences designed to elevate your visit.
            Each is crafted with the same attention to detail and seasonal philosophy.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {experiences.map((experience, index) => (
            <motion.article
              key={experience.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: index * 0.1 }}
              className="relative overflow-hidden rounded-2xl bg-brand-charcoal hover:shadow-[0_0_40px_rgba(200,155,84,0.15)] transition-all duration-500 group"
            >
              {/* Background Image */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={experience.image}
                  alt={experience.imageAlt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority={index === 0}
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-obsidian/70 via-transparent to-transparent" />
              </div>

              <div className="relative z-10 p-8 h-full flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-brand-saffron/20 flex items-center justify-center mb-5 text-brand-saffron">
                  <experience.icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="heading-md text-text-primary mb-3">{experience.title}</h3>
                <p className="text-body text-text-secondary/80 mb-6 flex-1">{experience.shortDescription}</p>

                <ul className="space-y-2 mb-6" role="list">
                  {experience.features.slice(0, 4).map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-body-sm text-text-secondary/90">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-saffron flex-shrink-0" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href={experience.ctaLink}
                  className="link font-medium inline-flex items-center gap-2 group mt-auto"
                >
                  {experience.ctaText}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        <SectionDivider>Explore All Experiences</SectionDivider>

        <div className="text-center mt-12">
          <Link href="/experience" className="btn-secondary inline-flex items-center gap-2">
            View All Experiences
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}