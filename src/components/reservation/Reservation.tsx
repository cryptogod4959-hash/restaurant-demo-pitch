'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, MapPin, Phone, Mail, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { staggerContainer, staggerItem, fadeInUp, scaleInSpring } from '@/lib/motion';
import { Button, Input, Select, Textarea, Label } from '@/components/ui';
import { formatPrice } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { restaurantConfig } from '@/config/restaurant';

const partySizeOptions = Array.from({ length: 10 }, (_, i) => ({
  value: String(i + 1),
  label: i === 0 ? '1 Guest' : i === 9 ? '10+ Guests' : `${i + 1} Guests`,
}));

const occasionOptions = [
  { value: '', label: 'Select occasion (optional)' },
  { value: 'anniversary', label: 'Anniversary' },
  { value: 'birthday', label: 'Birthday' },
  { value: 'business', label: 'Business Dinner' },
  { value: 'date', label: 'Date Night' },
  { value: 'celebration', label: 'Celebration' },
  { value: 'other', label: 'Other' },
];

export function Reservation() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    partySize: '2',
    occasion: '',
    dietaryRestrictions: '',
    specialRequests: '',
    newsletter: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email address';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.time) newErrors.time = 'Time is required';
    if (!formData.partySize) newErrors.partySize = 'Party size is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitStatus('submitting');
    setSubmitMessage('');

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setSubmitStatus('success');
    setSubmitMessage('Reservation request submitted! We\'ll confirm via email within 2 hours.');
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      partySize: '2',
      occasion: '',
      dietaryRestrictions: '',
      specialRequests: '',
      newsletter: false,
    });
  };

  const handleChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const today = new Date().toISOString().split('T')[0];
  const maxDate = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const timeSlots = [
    '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
    '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM',
  ].map((time) => ({ value: time, label: time }));

  return (
    <section id="reservations" className="section bg-brand-charcoal" aria-labelledby="reservation-heading">
      <div className="section-inner">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
          >
            <span className="text-caption text-brand-gold uppercase tracking-widest">Reserve a Table</span>
            <h2 id="reservation-heading" className="heading-section text-brand-cream">
              Experience AURA
            </h2>
            <p className="text-lead text-brand-cream/70">
              Secure your table for an unforgettable dining experience.
              We recommend booking 2–4 weeks in advance for weekend evenings.
            </p>

            <div className="space-y-6 pt-6 border-t border-brand-cream/10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-gold/20 flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-6 h-6 text-brand-gold" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="heading-sm text-brand-cream">Flexible Booking</h3>
                  <p className="text-body text-brand-cream/60 mt-1">
                    Reserve up to 90 days in advance. Modifications and cancellations
                    available up to 24 hours before your reservation.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-gold/20 flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-brand-gold" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="heading-sm text-brand-cream">Private Events</h3>
                  <p className="text-body text-brand-cream/60 mt-1">
                    Parties of 7+ require a credit card guarantee. Private dining
                    available for 6–24 guests with customized menus.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-gold/20 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-brand-gold" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="heading-sm text-brand-cream">Dress Code</h3>
                  <p className="text-body text-brand-cream/60 mt-1">
                    Smart casual recommended. Jackets optional for gentlemen.
                    Athletic wear, flip-flops, and shorts not permitted.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-brand-cream/10">
              <a href="tel:+12125550187" className="flex flex-col items-center gap-2 p-4 rounded-xl bg-brand-cream/5 hover:bg-brand-cream/10 transition-colors">
                <Phone className="w-6 h-6 text-brand-gold" aria-hidden="true" />
                <span className="text-caption text-brand-cream/60">Call Us</span>
                <span className="text-body font-medium text-brand-cream">+1 (212) 555-0187</span>
              </a>
              <a href="mailto:reservations@aura-restaurant.com" className="flex flex-col items-center gap-2 p-4 rounded-xl bg-brand-cream/5 hover:bg-brand-cream/10 transition-colors">
                <Mail className="w-6 h-6 text-brand-gold" aria-hidden="true" />
                <span className="text-caption text-brand-cream/60">Email Us</span>
                <span className="text-body font-medium text-brand-cream truncate">reservations@aura...</span>
              </a>
              <a href={restaurantConfig.social.openTable} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 p-4 rounded-xl bg-brand-cream/5 hover:bg-brand-cream/10 transition-colors">
                <MapPin className="w-6 h-6 text-brand-gold" aria-hidden="true" />
                <span className="text-caption text-brand-cream/60">OpenTable</span>
                <span className="text-body font-medium text-brand-cream">Book Online</span>
              </a>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="bg-surface-elevated rounded-2xl p-6 lg:p-8 shadow-2xl sticky top-24"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
            noValidate
          >
            {submitStatus === 'success' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-6 p-4 rounded-lg bg-green-500/20 border border-green-500/30 flex items-start gap-3"
                role="alert"
              >
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-body text-green-300">{submitMessage}</p>
              </motion.div>
            )}

            {submitStatus === 'error' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-6 p-4 rounded-lg bg-red-500/20 border border-red-500/30 flex items-start gap-3"
                role="alert"
              >
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-body text-red-300">{submitMessage}</p>
              </motion.div>
            )}

            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="First Name"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={(e) => handleChange('firstName', e.target.value)}
                  error={errors.firstName}
                  required
                  autoComplete="given-name"
                />
                <Input
                  label="Last Name"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={(e) => handleChange('lastName', e.target.value)}
                  error={errors.lastName}
                  required
                  autoComplete="family-name"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  error={errors.email}
                  required
                  autoComplete="email"
                />
                <Input
                  label="Phone"
                  type="tel"
                  placeholder="(212) 555-0187"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  error={errors.phone}
                  required
                  autoComplete="tel"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleChange('date', e.target.value)}
                  error={errors.date}
                  required
                  min={today}
                  max={maxDate}
                />
                <Select
                  label="Time"
                  placeholder="Select time"
                  options={timeSlots}
                  value={formData.time}
                  onChange={(value) => handleChange('time', value)}
                  error={errors.time}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Select
                  label="Party Size"
                  options={partySizeOptions}
                  value={formData.partySize}
                  onChange={(value) => handleChange('partySize', value)}
                  error={errors.partySize}
                  required
                />
                <Select
                  label="Occasion"
                  options={occasionOptions}
                  value={formData.occasion}
                  onChange={(value) => handleChange('occasion', value)}
                />
              </div>

              <Textarea
                label="Dietary Restrictions"
                placeholder="Allergies, vegetarian, vegan, gluten-free, etc."
                value={formData.dietaryRestrictions}
                onChange={(e) => handleChange('dietaryRestrictions', e.target.value)}
                rows={3}
              />

              <Textarea
                label="Special Requests"
                placeholder="Window table, high chair, anniversary setup, etc."
                value={formData.specialRequests}
                onChange={(e) => handleChange('specialRequests', e.target.value)}
                rows={3}
              />

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.newsletter}
                  onChange={(e) => handleChange('newsletter', e.target.checked)}
                  className="w-4 h-4 rounded border-border text-brand-gold focus:ring-brand-gold"
                />
                <span className="text-body-sm text-brand-cream/70">
                  Subscribe to our newsletter for seasonal updates and exclusive offers
                </span>
              </label>

              <Button
                type="submit"
                variant="gold"
                fullWidth
                size="lg"
                loading={submitStatus === 'submitting'}
                className="pt-2"
              >
                {submitStatus === 'submitting' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                    Submitting...
                  </>
                ) : (
                  'Request Reservation'
                )}
              </Button>

              <p className="text-caption text-brand-cream/50 text-center">
                By submitting, you agree to our{' '}
                <a href="/privacy" className="underline hover:text-brand-gold">Privacy Policy</a>
                {' '}and{' '}
                <a href="/terms" className="underline hover:text-brand-gold">Terms of Service</a>
              </p>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}