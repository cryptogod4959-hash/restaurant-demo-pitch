import { Variants, Transition } from 'framer-motion';

// ============================================
// MOTION TOKENS (from design system brief)
// ============================================

export const easings = {
  easeOut: [0.23, 1, 0.32, 1] as const,
  easeInOut: [0.77, 0, 0.175, 1] as const,
  easeDrawer: [0.32, 0.72, 0, 1] as const,
} as const;

export const durations = {
  fast: 0.16,
  normal: 0.25,
  slow: 0.4,
  modal: 0.5,
} as const;

// ============================================
// SPRING CONFIGS
// ============================================

export const springs = {
  default: { type: 'spring', stiffness: 100, damping: 15, mass: 1 } as Transition,
  bouncy: { type: 'spring', stiffness: 300, damping: 20, mass: 1 } as Transition,
  gentle: { type: 'spring', stiffness: 60, damping: 20, mass: 1 } as Transition,
  drawer: { type: 'spring', stiffness: 200, damping: 25, mass: 1.2 } as Transition,
  modal: { type: 'spring', stiffness: 250, damping: 22, mass: 1 } as Transition,
  hover: { type: 'spring', stiffness: 400, damping: 25, mass: 0.8 } as Transition,
} as const;

// ============================================
// BASE TRANSITIONS
// ============================================

export const baseTransition: Transition = {
  duration: durations.normal,
  ease: easings.easeOut,
};

export const slowTransition: Transition = {
  duration: durations.slow,
  ease: easings.easeOut,
};

export const fastTransition: Transition = {
  duration: durations.fast,
  ease: easings.easeOut,
};

export const modalTransitionConfig: Transition = {
  duration: durations.modal,
  ease: easings.easeInOut,
};

export const drawerTransitionConfig: Transition = {
  duration: durations.slow,
  ease: easings.easeDrawer,
};

// ============================================
// VARIANTS
// ============================================

// Fade variants
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: baseTransition },
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { ...slowTransition } },
};

export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -30 },
  visible: { opacity: 1, y: 0, transition: { ...slowTransition } },
};

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { ...slowTransition } },
};

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { ...slowTransition } },
};

// Slide variants
export const slideUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { ...slowTransition, duration: durations.slow } },
};

export const slideDown: Variants = {
  hidden: { opacity: 0, y: -60 },
  visible: { opacity: 1, y: 0, transition: { ...slowTransition, duration: durations.slow } },
};

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { ...slowTransition, duration: durations.slow } },
};

export const slideRight: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { ...slowTransition, duration: durations.slow } },
};

// Scale variants
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { ...baseTransition } },
};

export const scaleInSpring: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: springs.bouncy },
};

export const scaleInGentle: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: springs.gentle },
};

// Rotation
export const rotateIn: Variants = {
  hidden: { opacity: 0, rotate: -180, scale: 0.5 },
  visible: { opacity: 1, rotate: 0, scale: 1, transition: { ...slowTransition } },
};

// Stagger containers
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

export const staggerContainerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.08,
    },
  },
};

export const staggerContainerSlow: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

// Stagger items
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { ...slowTransition } },
};

export const staggerItemScale: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: springs.bouncy },
};

export const staggerItemSlide: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { ...slowTransition } },
};

// Text reveal
export const textReveal: Variants = {
  hidden: { opacity: 0, y: '100%' },
  visible: { opacity: 1, y: 0, transition: { ...slowTransition, duration: durations.slow } },
};

export const textRevealStagger: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
    },
  },
};

// Line reveal
export const lineReveal: Variants = {
  hidden: { width: 0 },
  visible: { width: '100%', transition: { ...slowTransition, duration: durations.slow } },
};

export const lineRevealVertical: Variants = {
  hidden: { height: 0 },
  visible: { height: '100%', transition: { ...slowTransition, duration: durations.slow } },
};

// Path reveal (for SVG)
export const pathReveal: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1, transition: { ...baseTransition, duration: durations.modal } },
};

// Counter
export const counter: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { ...springs.bouncy, delay: i * 0.08 },
  }),
};

// Interactive variants
export const hoverScale = (scale = 1.02): Variants => ({
  initial: { scale: 1 },
  hover: { scale, transition: springs.hover },
  tap: { scale: 0.98, transition: springs.hover },
});

export const hoverLift = (lift = -8): Variants => ({
  initial: { y: 0 },
  hover: { y: lift, transition: springs.default },
  tap: { y: 0, transition: springs.default },
});

export const hoverGlow = (color = 'rgba(200, 155, 84, 0.4)'): Variants => ({
  initial: { boxShadow: 'none' },
  hover: { boxShadow: `0 20px 40px -15px ${color}`, transition: baseTransition },
});

export const focusRing: Variants = {
  initial: { boxShadow: 'none' },
  focus: { boxShadow: '0 0 0 3px rgba(200, 155, 84, 0.5)', transition: { duration: 0.1 } },
};

// Page transitions
export const pageTransition: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { ...slowTransition } },
  exit: { opacity: 0, y: -20, transition: { ...fastTransition } },
};

export const modalTransition: Variants = {
  initial: { opacity: 0, scale: 0.95, y: 20 },
  animate: { opacity: 1, scale: 1, y: 0, transition: springs.modal },
  exit: { opacity: 0, scale: 0.95, y: 20, transition: { ...fastTransition } },
};

export const drawerTransition: Variants = {
  initial: { x: '100%' },
  animate: { x: 0, transition: drawerTransitionConfig },
  exit: { x: '100%', transition: { ...baseTransition, duration: durations.normal } },
};

export const toastTransition: Variants = {
  initial: { opacity: 0, y: 50, scale: 0.9 },
  animate: { opacity: 1, y: 0, scale: 1, transition: springs.bouncy },
  exit: { opacity: 0, y: -20, scale: 0.9, transition: { ...fastTransition } },
};

export const accordionTransition: Variants = {
  closed: { height: 0, opacity: 0 },
  open: { height: 'auto', opacity: 1, transition: { ...baseTransition } },
};

export const tabsTransition: Variants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0, transition: baseTransition },
  exit: { opacity: 0, x: -20, transition: { ...fastTransition } },
};

export const carouselTransition: Variants = {
  initial: { opacity: 0, x: 100 },
  animate: { opacity: 1, x: 0, transition: baseTransition },
  exit: { opacity: 0, x: -100, transition: baseTransition },
};

// Utility functions
export function createStaggerVariants(
  itemVariant: Variants,
  stagger = 0.1,
  delayChildren = 0.15
): Variants {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  } as Variants;
}

export function createScrollVariants(
  from: Record<string, number | string>,
  to: Record<string, number | string>
): Variants {
  return {
    hidden: from,
    visible: to,
  };
}

export const scrollReveal = (options?: { y?: number; delay?: number; duration?: number }): Variants => ({
  hidden: { opacity: 0, y: options?.y ?? 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: options?.duration ?? durations.slow,
      delay: options?.delay ?? 0,
      ease: easings.easeOut,
    },
  },
});

export const parallaxVariant = (speed = 0.5): Variants => ({
  hidden: { y: 0 },
  visible: (progress: number) => ({
    y: progress * 100 * speed,
    transition: { duration: 0 },
  }),
});