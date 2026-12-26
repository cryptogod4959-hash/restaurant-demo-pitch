import type { RestaurantConfig } from '@/config/restaurant';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  dietary?: DietaryInfo[];
  image?: string;
  featured?: boolean;
  available?: boolean;
}

export type MenuCategory =
  | 'amuse-bouche'
  | 'appetizer'
  | 'soup'
  | 'salad'
  | 'fish'
  | 'meat'
  | 'poultry'
  | 'vegetarian'
  | 'vegan'
  | 'palate-cleanser'
  | 'dessert'
  | 'cheese'
  | 'petit-fours';

export type DietaryInfo =
  | 'vegetarian'
  | 'vegan'
  | 'gluten-free'
  | 'dairy-free'
  | 'nut-free'
  | 'shellfish-free'
  | 'halal'
  | 'kosher';

export interface WinePairing {
  id: string;
  name: string;
  region: string;
  vintage: number;
  type: 'white' | 'red' | 'rose' | 'sparkling' | 'dessert' | 'fortified';
  glassPrice: number;
  bottlePrice: number;
  tastingNotes: string[];
  pairsWith: string[];
}

export interface TastingMenu {
  id: string;
  name: string;
  description: string;
  price: number;
  winePairingPrice?: number;
  courses: MenuItem[];
  duration: string;
  availableDays?: string[];
}

export interface ReservationSlot {
  id: string;
  date: string;
  time: string;
  partySize: number;
  available: boolean;
  tableType?: TableType;
}

export type TableType =
  | 'standard'
  | 'window'
  | 'private'
  | 'chefs-table'
  | 'bar'
  | 'outdoor';

export interface ReservationRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  partySize: number;
  occasion?: string;
  dietaryRestrictions?: string;
  specialRequests?: string;
  tablePreference?: TableType;
  newsletter?: boolean;
}

export interface ReservationResponse {
  success: boolean;
  confirmationNumber?: string;
  message: string;
  reservation?: {
    id: string;
    date: string;
    time: string;
    partySize: number;
    tableType: TableType;
  };
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  width: number;
  height: number;
  caption?: string;
}

export type GalleryCategory =
  | 'dining-room'
  | 'private-dining'
  | 'kitchen'
  | 'plating'
  | 'wine-cellar'
  | 'exterior'
  | 'details'
  | 'events';

export interface LocationData {
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
    formatted: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  hours: Record<string, string>;
  phone: string;
  email: string;
  mapEmbedUrl: string;
  parking?: ParkingInfo;
  transit?: TransitInfo;
}

export interface ParkingInfo {
  valet: boolean;
  selfPark: boolean;
  streetParking: boolean;
  nearbyGarages: string[];
  details: string;
}

export interface TransitInfo {
  subway: string[];
  bus: string[];
  train: string[];
  details: string;
}

export interface Experience {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  image: string;
  price?: number;
  duration: string;
  capacity: { min: number; max: number };
  features: string[];
  availableDays: string[];
  ctaText: string;
  ctaLink: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  social?: {
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export interface PressMention {
  id: string;
  outlet: string;
  title: string;
  date: string;
  url: string;
  image?: string;
  quote?: string;
}

export interface Award {
  id: string;
  name: string;
  year: number;
  category: string;
  organization: string;
  image?: string;
}

export interface GiftCard {
  id: string;
  name: string;
  description: string;
  amounts: number[];
  customAmount: boolean;
  image: string;
  deliveryMethods: ('email' | 'mail' | 'pickup')[];
}

export interface NewsletterSubscription {
  email: string;
  firstName?: string;
  lastName?: string;
  preferences?: string[];
}

export interface ContactForm {
  name: string;
  email: string;
  phone?: string;
  subject: ContactSubject;
  message: string;
}

export type ContactSubject =
  | 'general'
  | 'reservations'
  | 'private-dining'
  | 'press'
  | 'careers'
  | 'feedback'
  | 'other';

export interface SEOData {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  twitterCard?: 'summary' | 'summary_large_image';
  noIndex?: boolean;
  noFollow?: boolean;
  structuredData?: Record<string, unknown>;
}

export interface PageProps {
  params: Promise<Record<string, string>>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export interface ComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface ButtonProps extends ComponentProps {
  variant?: 'primary' | 'secondary' | 'gold' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  href?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
}

export interface InputProps extends ComponentProps {
  label?: string;
  type?: 'text' | 'email' | 'tel' | 'number' | 'date' | 'time' | 'password';
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  name?: string;
  id?: string;
  autoComplete?: string;
}

export interface SelectProps extends ComponentProps {
  label?: string;
  options: { value: string; label: string }[];
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  name?: string;
  id?: string;
}

export interface CardProps extends ComponentProps {
  image?: string;
  imageAlt?: string;
  title?: string;
  description?: string;
  footer?: React.ReactNode;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export interface ModalProps extends ComponentProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
}

export interface ToastProps {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export interface LoadingState {
  isLoading: boolean;
  error?: string;
  data?: unknown;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export type { RestaurantConfig };