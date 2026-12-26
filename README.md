# AURA Restaurant — Next.js Demo Website

A premium restaurant demo website built with Next.js 14 (App Router), TypeScript, and Tailwind CSS. Features smooth scrolling with Lenis, animations with Framer Motion and GSAP, and 3D capabilities with React Three Fiber.

## 🏗️ Project Structure

```
restaurant-demo/
├── public/
│   ├── images/
│   │   └── gallery/          # Gallery placeholder images (SVG)
│   ├── favicon.ico
│   ├── favicon-16x16.png
│   ├── apple-touch-icon.png
│   ├── og-image.jpg          # Open Graph image
│   └── site.webmanifest      # PWA manifest
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Root layout with fonts & metadata
│   │   ├── page.tsx          # Homepage composing all sections
│   │   ├── globals.css       # Global styles + Tailwind imports
│   │   └── components/       # Section components (populated by phases)
│   ├── config/
│   │   └── restaurant.ts     # Restaurant configuration & content
│   ├── lib/
│   │   ├── utils.ts          # Utility functions (cn, formatting, etc.)
│   │   ├── motion.ts         # Framer Motion variants & transitions
│   │   └── three/
│   │       ├── index.ts      # Three.js exports
│   │       ├── scene.ts      # Scene/camera/renderer setup
│   │       ├── shaders.ts    # Custom GLSL shaders
│   │       ├── geometries.ts # Geometry factory functions
│   │       ├── materials.ts  # Material factory functions
│   │       └── utils.ts      # Three.js utilities
│   ├── components/
│   │   ├── ui/               # Primitive UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Divider.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── index.ts
│   │   ├── hero/
│   │   │   └── Hero.tsx
│   │   ├── experience/
│   │   │   └── Experience.tsx
│   │   ├── menu/
│   │   │   └── Menu.tsx
│   │   ├── reservation/
│   │   │   └── Reservation.tsx
│   │   ├── gallery/
│   │   │   └── Gallery.tsx
│   │   ├── location/
│   │   │   └── Location.tsx
│   │   └── agency-pitch/
│   │       └── AgencyPitch.tsx
│   ├── hooks/
│   │   ├── useLenis.ts       # Lenis smooth scroll hook
│   │   ├── useScroll.ts      # Scroll position & progress hooks
│   │   └── useReducedMotion.ts # Reduced motion preferences
│   └── types/
│       └── index.ts          # TypeScript type definitions
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
├── postcss.config.js
├── .eslintrc.json
├── .prettierrc
└── README.md
```

## 🎨 Design System

### Colors
- **Brand Cream** (`#FFFDF5`) — Primary background
- **Brand Warm White** (`#FEF9F0`) — Section backgrounds
- **Brand Gold** (`#D4A843`) — Primary accent, CTAs
- **Brand Terracotta** (`#D47B4A`) — Secondary accent
- **Brand Sage** (`#7BA87B`) — Tertiary accent, dietary badges
- **Brand Charcoal** (`#2D2D2D`) — Primary text, dark surfaces
- **Brand Ink** (`#141414`) — Deepest dark

### Typography
- **Display**: Playfair Display (serif) — Headlines, branding
- **Body**: Inter (sans-serif) — UI, body text
- **Mono**: JetBrains Mono — Code, numbers

### Spacing Scale
Based on 4px unit: `space-1` (4px) through `space-32` (128px)

### Animations
- **Easing**: `ease-out-expo` (cubic-bezier(0.19, 1, 0.22, 1)) — Primary
- **Durations**: fast (150ms), normal (300ms), slow (500ms), slower (700ms)
- **Stagger**: 100ms default between children

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build

# Production server
npm start

# Linting
npm run lint

# Type checking
npm run type-check

# Formatting
npm run format
```

## 📦 Key Dependencies

| Category | Packages |
|----------|----------|
| Framework | `next@latest`, `react@latest`, `react-dom@latest` |
| 3D | `@react-three/fiber`, `@react-three/drei`, `three` |
| Animation | `framer-motion`, `gsap`, `lenis` |
| Styling | `tailwindcss`, `postcss`, `autoprefixer` |
| TypeScript | `typescript`, `@types/react`, `@types/node`, `@types/three` |
| Utilities | `lucide-react`, `clsx`, `tailwind-merge` |

## 🧩 Section Components

| Section | Component | Features |
|---------|-----------|----------|
| Hero | `Hero.tsx` | Full-screen, animated entrance, scroll indicator |
| Experience | `Experience.tsx` | 4 experience cards, hover lift, CTAs |
| Menu | `Menu.tsx` | Two tasting menus, dietary badges, course details |
| Reservation | `Reservation.tsx` | Form with validation, OpenTable/Resy links |
| Gallery | `Gallery.tsx` | Filterable grid, lightbox, keyboard nav |
| Location | `Location.tsx` | Map embed, hours, parking, transit |
| Agency Pitch | `AgencyPitch.tsx` | Metrics, differentiators, awards, press |

## 🎯 Configuration

All restaurant content is centralized in `src/config/restaurant.ts`:
- Contact info, hours, social links
- Menu pricing & descriptions
- Experience details
- Gallery images
- SEO & analytics config

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels & roles
- Focus visible states
- Reduced motion support
- Color contrast compliance
- Keyboard navigation

## 📱 Responsive Breakpoints

- Mobile: `< 640px`
- Tablet: `640px - 1024px`
- Desktop: `> 1024px`

## 🔧 Development Notes

### Adding New Sections
1. Create component in `src/components/<section>/`
2. Export from section folder
3. Import and add to `src/app/page.tsx`

### Customizing Theme
Edit `tailwind.config.ts` for:
- Color palette
- Typography scale
- Spacing values
- Animations
- Shadows

### Three.js Integration
Components in `src/lib/three/` provide:
- Scene setup with sensible defaults
- Custom shaders (gold, iridescent, noise)
- Geometry & material factories
- Performance utilities

## 📄 License

MIT License — Built for demonstration purposes.