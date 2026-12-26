import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// ============================================
// CLASS NAME UTILITIES
// ============================================

/**
 * Merge class names with tailwind-merge for deduplication
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Conditional class name helper
 */
export function cva(base: string, variants?: Record<string, Record<string, string>>) {
  return (props?: Record<string, unknown>) => {
    if (!props || !variants) return base;
    const variantClasses = Object.entries(props)
      .filter(([, value]) => Boolean(value))
      .map(([key, value]) => variants[key]?.[value as string])
      .filter(Boolean)
      .join(' ');
    return `${base} ${variantClasses}`.trim();
  };
}

// ============================================
// FORMATTING UTILITIES
// ============================================

/**
 * Format price with currency
 * @param price - Price in cents or dollars
 * @param currency - Currency code (default: USD)
 * @param locale - Locale for formatting (default: en-US)
 * @param options - Additional Intl.NumberFormat options
 */
export function formatPrice(
  price: number,
  currency = 'USD',
  locale = 'en-US',
  options?: Intl.NumberFormatOptions
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    ...options,
  }).format(price);
}

/**
 * Format price from cents to dollars
 */
export function formatPriceFromCents(cents: number, currency = 'USD', locale = 'en-US'): string {
  return formatPrice(cents / 100, currency, locale);
}

/**
 * Format price for display (compact, no decimals for whole numbers)
 */
export function formatPriceDisplay(price: number, currency = 'USD', locale = 'en-US'): string {
  const isWhole = Number.isInteger(price);
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: isWhole ? 0 : 2,
  }).format(price);
}

/**
 * Format phone number
 */
export function formatPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{1})(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return `+${match[1]} (${match[2]}) ${match[3]}-${match[4]}`;
  }
  return phone;
}

/**
 * Format date
 */
export function formatDate(
  date: Date | string,
  options?: Intl.DateTimeFormatOptions
): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...options,
  });
}

/**
 * Format date short
 */
export function formatDateShort(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Format time
 */
export function formatTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

/**
 * Format time 24h
 */
export function formatTime24h(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

/**
 * Format relative time (e.g., "2 hours ago")
 */
export function formatRelativeTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDateShort(d);
}

// ============================================
// STRING UTILITIES
// ============================================

/**
 * Slugify text for URLs
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Truncate text with ellipsis
 */
export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return `${text.slice(0, length).trim()}...`;
}

/**
 * Capitalize first letter
 */
export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

/**
 * Capitalize each word
 */
export function titleCase(text: string): string {
  return text
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Generate random ID
 */
export function generateId(prefix = ''): string {
  return `${prefix}${Math.random().toString(36).substring(2, 11)}`;
}

/**
 * Generate UUID v4
 */
export function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

// ============================================
// NUMBER UTILITIES
// ============================================

/**
 * Clamp value between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Linear interpolation
 */
export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor;
}

/**
 * Map value from one range to another
 */
export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
}

/**
 * Round to decimal places
 */
export function roundTo(value: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

/**
 * Format number with separators
 */
export function formatNumber(num: number, locale = 'en-US'): string {
  return new Intl.NumberFormat(locale).format(num);
}

/**
 * Format compact number (e.g., 1.2K, 3.4M)
 */
export function formatCompactNumber(num: number, locale = 'en-US'): string {
  return new Intl.NumberFormat(locale, {
    notation: 'compact',
    compactDisplay: 'short',
  }).format(num);
}

// ============================================
// ARRAY UTILITIES
// ============================================

/**
 * Chunk array into smaller arrays
 */
export function chunk<T>(array: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}

/**
 * Shuffle array (Fisher-Yates)
 */
export function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Get unique values from array
 */
export function unique<T>(array: T[]): T[] {
  return [...new Set(array)];
}

/**
 * Group array by key
 */
export function groupBy<T, K extends keyof T>(array: T[], key: K): Record<string, T[]> {
  return array.reduce((groups, item) => {
    const groupKey = String(item[key]);
    if (!groups[groupKey]) groups[groupKey] = [];
    groups[groupKey].push(item);
    return groups;
  }, {} as Record<string, T[]>);
}

/**
 * Sort array by key
 */
export function sortBy<T>(array: T[], key: keyof T, direction: 'asc' | 'desc' = 'asc'): T[] {
  return [...array].sort((a, b) => {
    const aVal = a[key];
    const bVal = b[key];
    if (aVal < bVal) return direction === 'asc' ? -1 : 1;
    if (aVal > bVal) return direction === 'asc' ? 1 : -1;
    return 0;
  });
}

// ============================================
// OBJECT UTILITIES
// ============================================

/**
 * Pick keys from object
 */
export function pick<T extends Record<string, unknown>, K extends keyof T>(
  obj: T,
  keys: K[]
): Pick<T, K> {
  const result = {} as Pick<T, K>;
  keys.forEach(key => {
    if (key in obj) result[key] = obj[key];
  });
  return result;
}

/**
 * Omit keys from object
 */
export function omit<T extends Record<string, unknown>, K extends keyof T>(
  obj: T,
  keys: K[]
): Omit<T, K> {
  const result = { ...obj };
  keys.forEach(key => delete result[key]);
  return result;
}

/**
 * Deep clone object
 */
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Check if object is empty
 */
export function isEmpty(obj: Record<string, unknown>): boolean {
  return Object.keys(obj).length === 0;
}

// ============================================
// FUNCTION UTILITIES
// ============================================

/**
 * Debounce function
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Throttle function
 */
export function throttle<T extends (...args: unknown[]) => unknown>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle = false;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Memoize function
 */
export function memoize<TArgs extends unknown[], TReturn>(
  func: (...args: TArgs) => TReturn,
  getKey?: (...args: TArgs) => string
): (...args: TArgs) => TReturn {
  const cache = new Map<string, TReturn>();
  return ((...args: TArgs): TReturn => {
    const key = getKey ? getKey(...args) : JSON.stringify(args);
    if (cache.has(key)) return cache.get(key)!;
    const result = func(...args);
    cache.set(key, result);
    return result;
  });
}

/**
 * Once function (execute only once)
 */
export function once<TArgs extends unknown[], TReturn>(
  func: (...args: TArgs) => TReturn
): (...args: TArgs) => TReturn {
  let called = false;
  let result: TReturn | undefined;
  return ((...args: TArgs): TReturn => {
    if (!called) {
      called = true;
      result = func(...args);
    }
    return result!;
  });
}

// ============================================
// ASYNC UTILITIES
// ============================================

/**
 * Sleep for ms
 */
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Retry async function
 */
export async function retry<T>(
  fn: () => Promise<T>,
  retries = 3,
  delay = 1000,
  backoff = 2
): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    if (retries === 0) throw error;
    await sleep(delay);
    return retry(fn, retries - 1, delay * backoff, backoff);
  }
}

/**
 * Timeout promise
 */
export function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Timeout')), ms)
    ),
  ]);
}

// ============================================
// DOM UTILITIES (Client-side only)
// ============================================

/**
 * Check if element is in viewport
 */
export function isInViewport(element: HTMLElement, offset = 0): boolean {
  if (typeof window === 'undefined') return false;
  const rect = element.getBoundingClientRect();
  return (
    rect.top <= (window.innerHeight || document.documentElement.clientHeight) - offset &&
    rect.bottom >= offset &&
    rect.left <= (window.innerWidth || document.documentElement.clientWidth) - offset &&
    rect.right >= offset
  );
}

/**
 * Get scroll progress of element (0-1)
 */
export function getScrollProgress(element: HTMLElement): number {
  if (typeof window === 'undefined') return 0;
  const rect = element.getBoundingClientRect();
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
  const elementHeight = rect.height;
  const scrollTop = -rect.top;
  const maxScroll = elementHeight + viewportHeight;
  return clamp(scrollTop / maxScroll, 0, 1);
}

/**
 * Smooth scroll to element
 */
export function scrollToElement(element: HTMLElement, offset = 0): void {
  if (typeof window === 'undefined') return;
  const rect = element.getBoundingClientRect();
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  window.scrollTo({
    top: rect.top + scrollTop - offset,
    behavior: 'smooth',
  });
}

/**
 * Check if user prefers reduced motion
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Check if user prefers dark mode
 */
export function prefersDarkMode(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

/**
 * Get contrast color for background
 */
export function getContrastColor(hexColor: string): '#000000' | '#FFFFFF' {
  const r = parseInt(hexColor.slice(1, 3), 16);
  const g = parseInt(hexColor.slice(3, 5), 16);
  const b = parseInt(hexColor.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? '#000000' : '#FFFFFF';
}

/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator === 'undefined') return false;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

// ============================================
// VALIDATION UTILITIES
// ============================================

/**
 * Validate email
 */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Validate phone (US format)
 */
export function isValidPhone(phone: string): boolean {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length === 10 || (cleaned.length === 11 && cleaned[0] === '1');
}

/**
 * Validate URL
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Validate date string
 */
export function isValidDate(dateString: string): boolean {
  const date = new Date(dateString);
  return !isNaN(date.getTime());
}

// ============================================
// DIETARY / RESTAURANT SPECIFIC
// ============================================

export type DietaryType = 'veg' | 'nonveg' | 'chef' | 'none';

export interface DietaryInfo {
  type: DietaryType;
  label: string;
  color: string;
  bgColor: string;
}

export const DIETARY_TYPES: Record<DietaryType, DietaryInfo> = {
  veg: {
    type: 'veg',
    label: 'Vegetarian',
    color: '#4A7C59',
    bgColor: 'rgba(74, 124, 89, 0.15)',
  },
  nonveg: {
    type: 'nonveg',
    label: 'Non-Vegetarian',
    color: '#C05A4A',
    bgColor: 'rgba(192, 90, 74, 0.15)',
  },
  chef: {
    type: 'chef',
    label: "Chef's Special",
    color: '#C89B54',
    bgColor: 'rgba(200, 155, 84, 0.15)',
  },
  none: {
    type: 'none',
    label: '',
    color: 'transparent',
    bgColor: 'transparent',
  },
};

/**
 * Get dietary info by type
 */
export function getDietaryInfo(type: DietaryType): DietaryInfo {
  return DIETARY_TYPES[type] || DIETARY_TYPES.none;
}

/**
 * Format dietary badges for display
 */
export function formatDietaryBadges(types: DietaryType[]): DietaryInfo[] {
  return types
    .filter(t => t !== 'none')
    .map(getDietaryInfo);
}

// ============================================
// RESERVATION UTILITIES
// ============================================

export interface TimeSlot {
  time: string;
  display: string;
  available: boolean;
}

export const STANDARD_TIME_SLOTS: TimeSlot[] = [
  { time: '17:00', display: '5:00 PM', available: true },
  { time: '17:30', display: '5:30 PM', available: true },
  { time: '18:00', display: '6:00 PM', available: true },
  { time: '18:30', display: '6:30 PM', available: true },
  { time: '19:00', display: '7:00 PM', available: true },
  { time: '19:30', display: '7:30 PM', available: true },
  { time: '20:00', display: '8:00 PM', available: true },
  { time: '20:30', display: '8:30 PM', available: true },
  { time: '21:00', display: '9:00 PM', available: true },
  { time: '21:30', display: '9:30 PM', available: true },
];

/**
 * Get available time slots for a date
 */
export function getAvailableTimeSlots(
  date: Date,
  bookedSlots: string[] = []
): TimeSlot[] {
  return STANDARD_TIME_SLOTS.map(slot => ({
    ...slot,
    available: !bookedSlots.includes(slot.time),
  }));
}

/**
 * Parse time string to Date
 */
export function parseTimeString(timeStr: string, date: Date = new Date()): Date {
  const [hours, minutes] = timeStr.split(':').map(Number);
  const result = new Date(date);
  result.setHours(hours, minutes, 0, 0);
  return result;
}

/**
 * Format time slot for display
 */
export function formatTimeSlot(timeStr: string): string {
  return formatTime(parseTimeString(timeStr));
}