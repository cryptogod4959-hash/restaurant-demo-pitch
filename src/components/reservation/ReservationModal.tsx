'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, Users, Mail, Phone, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { scaleInSpring, fadeInUp } from '@/lib/motion';
import { Button, Input, Select, Textarea, Label } from '@/components/ui';
import { formatPrice } from '@/lib/utils';
import { cn } from '@/lib/utils';

const partySizeOptions = Array.from({ length: 12 }, (_, i) => ({
  value: String(i + 1),
  label: i === 0 ? '1 Guest' : i === 11 ? '12+ Guests' : `${i + 1} Guests`,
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

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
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

  const today = new Date().toISOString().split('T')[0];
  const maxDate = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const timeSlots = [
    '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
    '2:00 PM', '2:30 PM', '3:00 PM',
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
    '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM',
    '9:00 PM', '9:30 PM', '10:00 PM',
  ].map((time) => ({ value: time, label: time }));

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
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
      setErrors({});
      setSubmitStatus('idle');
      setSubmitMessage('');
    }
  }, [isOpen]);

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

    setTimeout(() => {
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
      setSubmitStatus('idle');
      setSubmitMessage('');
      onClose();
    }, 2000);
  };

  const handleChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-obsidian/95 backdrop-blur-xl"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="reservation-modal-title"
      >
        <div
          className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-brand-charcoal rounded-2xl border border-brand-saffron/20 shadow-[0_0_60px_rgba(0,0,0,0.5)]"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between p-6 border-b border-brand-saffron/10">
            <h2 id="reservation-modal-title" className="heading-md text-text-primary">
              Reserve a Table
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-brand-obsidian/50 text-text-secondary hover:text-text-primary hover:bg-brand-obsidian transition-colors"
              aria-label="Close reservation modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-5" noValidate>
            {submitStatus === 'success' ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-brand-saffron/20 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-brand-saffron" />
                </div>
                <h3 className="heading-md text-text-primary mb-2">Request Submitted!</h3>
                <p className="text-body text-text-secondary">{submitMessage}</p>
              </div>
            ) : (
              <div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="form-group">
                    <Label htmlFor="firstName" required>First Name</Label>
                    <Input
                      id="firstName"
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => handleChange('firstName', e.target.value)}
                      error={errors.firstName}
                      placeholder="John"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <Label htmlFor="lastName" required>Last Name</Label>
                    <Input
                      id="lastName"
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => handleChange('lastName', e.target.value)}
                      error={errors.lastName}
                      placeholder="Doe"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <Label htmlFor="email" required>Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    error={errors.email}
                    placeholder="john@example.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <Label htmlFor="phone" required>Phone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    error={errors.phone}
                    placeholder="+91 98765 43210"
                    required
                  />
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="form-group sm:col-span-2">
                    <Label htmlFor="date" required>Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleChange('date', e.target.value)}
                      error={errors.date}
                      min={today}
                      max={maxDate}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <Label htmlFor="time" required>Time</Label>
                    <Select
                      id="time"
                      label="Time"
                      placeholder="Select time"
                      options={timeSlots}
                      value={formData.time}
                      onChange={(value) => handleChange('time', value)}
                      error={errors.time}
                      required
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="form-group">
                    <Label htmlFor="partySize" required>Party Size</Label>
                    <Select
                      id="partySize"
                      options={partySizeOptions}
                      value={formData.partySize}
                      onChange={(value) => handleChange('partySize', value)}
                      error={errors.partySize}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <Label htmlFor="occasion">Occasion</Label>
                    <Select
                      id="occasion"
                      options={occasionOptions}
                      value={formData.occasion}
                      onChange={(value) => handleChange('occasion', value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <Label htmlFor="dietaryRestrictions">Dietary Restrictions</Label>
                  <Textarea
                    id="dietaryRestrictions"
                    placeholder="Allergies, vegetarian, vegan, gluten-free, etc."
                    value={formData.dietaryRestrictions}
                    onChange={(e) => handleChange('dietaryRestrictions', e.target.value)}
                    rows={3}
                  />
                </div>

                <div className="form-group">
                  <Label htmlFor="specialRequests">Special Requests</Label>
                  <Textarea
                    id="specialRequests"
                    placeholder="Window table, high chair, anniversary setup, etc."
                    value={formData.specialRequests}
                    onChange={(e) => handleChange('specialRequests', e.target.value)}
                    rows={3}
                  />
                </div>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.newsletter}
                    onChange={(e) => handleChange('newsletter', e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded border-border text-brand-saffron focus:ring-brand-saffron accent-brand-saffron"
                  />
                  <span className="text-body-sm text-text-secondary pt-0.5">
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

                <p className="text-caption text-text-muted text-center">
                  By submitting, you agree to our{' '}
                  <a href="/privacy" className="underline hover:text-brand-saffron transition-colors">Privacy Policy</a>
                  {' '}and{' '}
                  <a href="/terms" className="underline hover:text-brand-saffron transition-colors">Terms of Service</a>
                </p>
              </div>
            )}
          </form>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}