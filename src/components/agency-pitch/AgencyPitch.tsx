'use client';

import { motion } from 'framer-motion';
import { Award, Star, TrendingUp, Target, Users, Heart, Zap, Shield, CheckCircle } from 'lucide-react';
import { staggerContainer, staggerItem, fadeInUp } from '@/lib/motion';
import { Card, CardGrid, SectionDivider, Badge, Button } from '@/components/ui';
import { cn } from '@/lib/utils';

const metrics = [
  { value: '94%', label: 'Guest Satisfaction', icon: Heart, trend: '+12% YoY' },
  { value: '2.3x', label: 'Revenue Growth', icon: TrendingUp, trend: 'Since rebrand' },
  { value: '4.8★', label: 'Average Rating', icon: Star, trend: 'Across platforms' },
  { value: '78%', label: 'Repeat Guests', icon: Users, trend: 'Industry leading' },
];

const differentiators = [
  {
    icon: Award,
    title: 'Michelin-Recognized Excellence',
    description: 'Consistently recognized by Michelin Guide for exceptional cuisine and service standards.',
    proof: 'Bib Gourmand 2023, 2024',
  },
  {
    icon: Target,
    title: 'Hyper-Seasonal Philosophy',
    description: 'Menus change 12× yearly with micro-seasonal ingredients sourced from 40+ local farms.',
    proof: '95% ingredients <100 miles',
  },
  {
    icon: Zap,
    title: 'Digital-First Guest Journey',
    description: 'Seamless reservation, personalization, and loyalty platform driving 40% direct bookings.',
    proof: 'Zero-commission reservations',
  },
  {
    icon: Shield,
    title: 'Sustainability Leadership',
    description: 'Zero-waste kitchen, carbon-neutral operations, and regenerative agriculture partnerships.',
    proof: 'Green Restaurant Certified',
  },
];

const awards = [
  { name: 'Michelin Bib Gourmand', year: 2024, category: 'Exceptional Value' },
  { name: 'James Beard Foundation', year: 2023, category: 'Best Chef: Northeast (Nominee)' },
  { name: 'Wine Spectator', year: 2024, category: 'Award of Excellence' },
  { name: 'NYC Michelin Guide', year: 2023, category: 'Recommended' },
  { name: 'OpenTable Diners\' Choice', year: 2024, category: 'Top 100 NYC' },
  { name: 'Zagat', year: 2023, category: 'Best Food in NYC' },
];

const pressMentions = [
  { outlet: 'The New York Times', title: 'Where Seasonal Meets Spectacular', date: 'March 2024' },
  { outlet: 'Eater NY', title: 'The Most Exciting Tasting Menu Right Now', date: 'January 2024' },
  { outlet: 'Food & Wine', title: 'America\'s Best New Restaurants', date: 'November 2023' },
  { outlet: 'Bon Appétit', title: 'The Vegetarian Tasting Menu Redefined', date: 'October 2023' },
  { outlet: 'Grub Street', title: 'Chef\'s Table: The Hottest Seat in Town', date: 'September 2023' },
];

export function AgencyPitch() {
  return (
    <section id="agency-pitch" className="section bg-brand-charcoal" aria-labelledby="pitch-heading">
      <div className="section-inner">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        >
          <Badge variant="gold" size="lg" className="mb-6">
            For Agency Partners
          </Badge>
          <h2 id="pitch-heading" className="heading-section text-brand-cream mb-6">
            Why AURA Deserves the Spotlight
          </h2>
          <p className="text-lead text-brand-cream/70">
            A compelling story of culinary excellence, digital innovation, and sustainable leadership.
            Ready for your next campaign, feature, or partnership.
          </p>
        </motion.div>

        <div className="mb-16">
          <h3 className="heading-md text-brand-cream text-center mb-10">Key Performance Metrics</h3>
          <CardGrid columns={4} gap="md">
            {metrics.map((metric, index) => (
              <motion.article
                key={metric.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: index * 0.1 }}
                className="card p-6 text-center bg-brand-charcoal border-border"
              >
                <div className="w-14 h-14 rounded-xl bg-brand-gold/20 flex items-center justify-center mx-auto mb-4 text-brand-gold">
                  <metric.icon className="w-7 h-7" aria-hidden="true" />
                </div>
                <div className="text-4xl font-display font-light text-brand-cream mb-1">{metric.value}</div>
                <div className="text-body font-medium text-brand-cream/80 mb-2">{metric.label}</div>
                <div className="text-caption text-brand-gold uppercase tracking-wider">{metric.trend}</div>
              </motion.article>
            ))}
          </CardGrid>
        </div>

        <SectionDivider>Our Differentiators</SectionDivider>

        <div className="mb-16">
          <CardGrid columns={2} gap="lg">
            {differentiators.map((diff, index) => (
              <motion.article
                key={diff.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: index * 0.1 }}
                className="card p-8 hover-lift bg-brand-charcoal border-border hover:border-brand-gold/50"
              >
                <div className="w-14 h-14 rounded-xl bg-brand-gold/20 flex items-center justify-center mb-6 text-brand-gold">
                  <diff.icon className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="heading-md text-brand-cream mb-3">{diff.title}</h3>
                <p className="text-body text-brand-cream/70 mb-4">{diff.description}</p>
                <div className="flex items-center gap-2 text-caption text-brand-gold uppercase tracking-wider">
                  <CheckCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                  <span>{diff.proof}</span>
                </div>
              </motion.article>
            ))}
          </CardGrid>
        </div>

        <SectionDivider>Recognition & Press</SectionDivider>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
          >
            <h3 className="heading-md text-brand-cream mb-6">Awards & Accolades</h3>
            <div className="space-y-4">
              {awards.map((award) => (
                <Card key={award.name} className="p-4 bg-brand-charcoal border-border hover:border-brand-gold/50 transition-colors" hover>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="heading-sm text-brand-cream">{award.name}</h4>
                      <p className="text-caption text-brand-gold uppercase tracking-wider">{award.category}</p>
                    </div>
                    <span className="text-body font-medium text-brand-cream/50 whitespace-nowrap">{award.year}</span>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
          >
            <h3 className="heading-md text-brand-cream mb-6">Recent Press</h3>
            <div className="space-y-4">
              {pressMentions.map((press) => (
                <Card key={press.title} className="p-4 bg-brand-charcoal border-border hover:border-brand-gold/50 transition-colors" hover>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="heading-sm text-brand-cream">"{press.title}"</h4>
                      <p className="text-body-sm text-brand-cream/70 mt-1">{press.outlet}</p>
                    </div>
                    <span className="text-caption text-brand-cream/50 whitespace-nowrap">{press.date}</span>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>
        </div>

        <SectionDivider>Partnership Opportunities</SectionDivider>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {[
            { title: 'Media Features', description: 'Chef profiles, seasonal menu launches, sustainability stories, behind-the-scenes access.', icon: Award },
            { title: 'Brand Partnerships', description: 'Co-branded experiences, product launches, private events, influencer collaborations.', icon: Users },
            { title: 'Content Creation', description: 'Professional photography, video production, recipe development, social media assets.', icon: Zap },
          ].map((opp, index) => (
            <motion.article
              key={opp.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: index * 0.1 }}
              className="card p-6 text-center hover-lift bg-brand-charcoal border-border"
            >
              <div className="w-14 h-14 rounded-xl bg-brand-gold/20 flex items-center justify-center mx-auto mb-4 text-brand-gold">
                <opp.icon className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="heading-md text-brand-cream mb-2">{opp.title}</h3>
              <p className="text-body text-brand-cream/70">{opp.description}</p>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: 0.3 }}
        >
          <p className="text-lead text-brand-cream/70 mb-8 max-w-2xl mx-auto">
            Ready to tell the AURA story? Our press kit includes high-resolution imagery, chef bios,
            seasonal narratives, and brand assets.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="gold" size="lg" onClick={() => window.open('/press-kit', '_blank')}>
              Download Press Kit
            </Button>
            <Button variant="secondary" size="lg" onClick={() => window.open('mailto:press@aura-restaurant.com')}>
              Contact Press Team
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}