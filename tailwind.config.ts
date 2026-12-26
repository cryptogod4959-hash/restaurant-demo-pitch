import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ============================================
      // COLORS - Full palette integration
      // ============================================
      colors: {
        // Core palette
        obsidian: '#0D0C0B',
        charcoal: '#1A1816',
        alabaster: '#F5F2EB',
        'alabaster-muted': '#D4CFC3',
        saffron: '#C89B54',
        'saffron-muted': '#A68042',
        glass: 'rgba(245, 242, 235, 0.08)',
        'glass-border': 'rgba(245, 242, 235, 0.12)',
        veg: '#4A7C59',
        nonveg: '#C05A4A',
        chef: '#C89B54',

        // Semantic aliases
        bg: {
          primary: '#0D0C0B',
          elevated: '#1A1816',
        },
        text: {
          primary: '#F5F2EB',
          secondary: '#D4CFC3',
          muted: '#A09C8F',
          inverse: '#0D0C0B',
        },
        accent: {
          primary: '#C89B54',
          hover: '#A68042',
          muted: 'rgba(200, 155, 84, 0.15)',
        },
        border: {
          glass: 'rgba(245, 242, 235, 0.12)',
          subtle: 'rgba(245, 242, 235, 0.06)',
        },
        dietary: {
          veg: '#4A7C59',
          nonveg: '#C05A4A',
        },
        status: {
          success: '#4A7C59',
          warning: '#C89B54',
          error: '#C05A4A',
          info: '#6B8FAE',
        },
      },

      // ============================================
      // FONT FAMILY
      // ============================================
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        ui: ['var(--font-ui)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
        // Backwards compatibility
        sans: ['var(--font-ui)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-display)', 'Georgia', 'serif'],
      },

      // ============================================
      // FONT SIZE - Fluid typography scale
      // ============================================
      fontSize: {
        // Display (Playfair Display)
        'display-xl': ['clamp(4rem, 10vw, 8rem)', { lineHeight: '1.02', letterSpacing: '-0.03em', fontWeight: '300' }],
        'display-lg': ['clamp(3rem, 7vw, 6rem)', { lineHeight: '1.05', letterSpacing: '-0.02em', fontWeight: '300' }],
        'display-md': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.1', letterSpacing: '-0.01em', fontWeight: '300' }],
        'display-sm': ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.15', letterSpacing: '-0.01em', fontWeight: '300' }],

        // Headings
        'heading-xl': ['clamp(2rem, 3.5vw, 3rem)', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '400' }],
        'heading-lg': ['clamp(1.75rem, 3vw, 2.5rem)', { lineHeight: '1.25', letterSpacing: '-0.01em', fontWeight: '400' }],
        'heading-md': ['clamp(1.5rem, 2.5vw, 2rem)', { lineHeight: '1.3', fontWeight: '400' }],
        'heading-sm': ['clamp(1.25rem, 2vw, 1.5rem)', { lineHeight: '1.35', fontWeight: '400' }],
        'heading-xs': ['clamp(1.125rem, 1.5vw, 1.25rem)', { lineHeight: '1.4', fontWeight: '400' }],

        // Body (DM Sans)
        'body-xl': ['1.25rem', { lineHeight: '1.7', fontWeight: '400' }],
        'body-lg': ['1.125rem', { lineHeight: '1.7', fontWeight: '400' }],
        'body': ['1rem', { lineHeight: '1.65', fontWeight: '400' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6', fontWeight: '400' }],
        'body-xs': ['0.8125rem', { lineHeight: '1.55', fontWeight: '400' }],

        // Caption / Meta (JetBrains Mono)
        'caption': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.02em', fontWeight: '500', textTransform: 'uppercase' }],
        'caption-sm': ['0.6875rem', { lineHeight: '1.5', letterSpacing: '0.03em', fontWeight: '500', textTransform: 'uppercase' }],
        'meta': ['0.875rem', { lineHeight: '1.5', letterSpacing: '0.01em', fontWeight: '400', fontFamily: 'var(--font-mono)' }],
        'meta-sm': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.01em', fontWeight: '400', fontFamily: 'var(--font-mono)' }],
        'price': ['1.5rem', { lineHeight: '1.2', fontWeight: '500', fontFamily: 'var(--font-mono)', tabularNums: true }],
        'price-lg': ['2rem', { lineHeight: '1.1', fontWeight: '500', fontFamily: 'var(--font-mono)', tabularNums: true }],
        'price-xl': ['3rem', { lineHeight: '1', fontWeight: '500', fontFamily: 'var(--font-mono)', tabularNums: true }],
      },

      // ============================================
      // SPACING - 4px base scale
      // ============================================
      spacing: {
        '0': '0',
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '7': '28px',
        '8': '32px',
        '9': '36px',
        '10': '40px',
        '11': '44px',
        '12': '48px',
        '13': '52px',
        '14': '56px',
        '15': '60px',
        '16': '64px',
        '18': '72px',
        '20': '80px',
        '24': '96px',
        '28': '112px',
        '32': '128px',
        '36': '144px',
        '40': '160px',
        '48': '192px',
        '56': '224px',
        '64': '256px',
      },

      // ============================================
      // BORDER RADIUS
      // ============================================
      borderRadius: {
        'none': '0',
        'control': '8px',
        'card': '16px',
        'panel': '20px',
        'full': '9999px',
        // Standard aliases
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '20px',
        '3xl': '24px',
      },

      // ============================================
      // BOX SHADOW
      // ============================================
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.3)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -2px rgba(0, 0, 0, 0.3)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -4px rgba(0, 0, 0, 0.3)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.3)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.6)',
        'saffron': '0 10px 30px -10px rgba(200, 155, 84, 0.4)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.4)',
        'inner-glass': 'inset 0 1px 0 rgba(245, 242, 235, 0.1)',
        'focus': '0 0 0 3px rgba(200, 155, 84, 0.5)',
      },

      // ============================================
      // TRANSITION DURATION
      // ============================================
      transitionDuration: {
        'fast': '160ms',
        'normal': '250ms',
        'slow': '400ms',
        'modal': '500ms',
        'drawer': '400ms',
      },

      // ============================================
      // TRANSITION TIMING FUNCTION
      // ============================================
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0.23, 1, 0.32, 1)',
        'ease-in-out': 'cubic-bezier(0.77, 0, 0.175, 1)',
        'ease-drawer': 'cubic-bezier(0.32, 0.72, 0, 1)',
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'spring-gentle': 'cubic-bezier(0.25, 1, 0.5, 1)',
      },

      // ============================================
      // ANIMATION
      // ============================================
      animation: {
        'fade-in': 'fadeIn var(--duration-normal) var(--ease-out) forwards',
        'fade-in-up': 'fadeInUp var(--duration-slow) var(--ease-out) forwards',
        'fade-in-down': 'fadeInDown var(--duration-slow) var(--ease-out) forwards',
        'slide-up': 'slideUp var(--duration-slow) var(--ease-out) forwards',
        'slide-down': 'slideDown var(--duration-slow) var(--ease-out) forwards',
        'scale-in': 'scaleIn var(--duration-normal) var(--ease-out) forwards',
        'spin-slow': 'spinSlow 3s linear infinite',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s ease-in-out infinite',
        'accordion-open': 'accordionOpen var(--duration-normal) var(--ease-out) forwards',
        'accordion-close': 'accordionClose var(--duration-normal) var(--ease-out) forwards',
      },

      // ============================================
      // KEYFRAMES
      // ============================================
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        accordionOpen: {
          '0%': { height: '0', opacity: '0' },
          '100%': { height: 'var(--radix-accordion-content-height)', opacity: '1' },
        },
        accordionClose: {
          '0%': { height: 'var(--radix-accordion-content-height)', opacity: '1' },
          '100%': { height: '0', opacity: '0' },
        },
      },

      // ============================================
      // BACKGROUND IMAGE
      // ============================================
      backgroundImage: {
        'gradient-saffron': 'linear-gradient(135deg, #C89B54 0%, #A68042 100%)',
        'gradient-saffron-radial': 'radial-gradient(ellipse at center, rgba(200, 155, 84, 0.15) 0%, transparent 70%)',
        'gradient-glass': 'linear-gradient(135deg, rgba(245, 242, 235, 0.08) 0%, rgba(245, 242, 235, 0.02) 100%)',
        'gradient-charcoal': 'linear-gradient(135deg, #1A1816 0%, #0D0C0B 100%)',
        'gradient-obsidian': 'linear-gradient(180deg, #0D0C0B 0%, #0D0C0B 100%)',
        'gradient-veg': 'linear-gradient(135deg, #4A7C59 0%, #3A6B4A 100%)',
        'gradient-nonveg': 'linear-gradient(135deg, #C05A4A 0%, #A04A3A 100%)',
        'pattern-noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
        'pattern-grid': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M60 0H0V60' fill='none' stroke='rgba(245,242,235,0.03)' stroke-width='0.5'/%3E%3C/svg%3E\")",
        'pattern-dots': "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='20' cy='20' r='1' fill='rgba(245,242,235,0.05)'/%3E%3C/svg%3E\")",
      },

      // ============================================
      // BACKDROP BLUR
      // ============================================
      backdropBlur: {
        'glass': '16px',
        'glass-strong': '24px',
      },

      // ============================================
      // Z-INDEX
      // ============================================
      zIndex: {
        'dropdown': '100',
        'sticky': '200',
        'overlay': '300',
        'modal': '500',
        'toast': '600',
        'tooltip': '700',
      },

      // ============================================
      // SCREEN SIZES (Extended)
      // ============================================
      screens: {
        'xs': '480px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
        '3xl': '1920px',
        // Tall screens
        'tall': { raw: '(min-height: 900px)' },
        'short': { raw: '(max-height: 700px)' },
      },

      // ============================================
      // CONTAINER
      // ============================================
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '1.5rem',
          lg: '2rem',
          xl: '2.5rem',
          '2xl': '3rem',
        },
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          '2xl': '1400px',
        },
      },
    },
  },
  plugins: [],
};

export default config;