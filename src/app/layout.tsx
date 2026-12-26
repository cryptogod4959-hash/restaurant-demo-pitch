import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  preload: true,
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: 'AURA — Contemporary Fine Dining',
    template: '%s | AURA',
  },
  description: 'Experience contemporary fine dining at AURA. Seasonal tasting menus, curated wine pairings, and an intimate atmosphere in the heart of the city.',
  keywords: ['fine dining', 'restaurant', 'tasting menu', 'wine pairing', 'seasonal cuisine', 'michelin'],
  authors: [{ name: 'AURA Restaurant' }],
  creator: 'AURA Restaurant',
  publisher: 'AURA Restaurant',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://aura-restaurant.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://aura-restaurant.com',
    siteName: 'AURA',
    title: 'AURA — Contemporary Fine Dining',
    description: 'Experience contemporary fine dining at AURA. Seasonal tasting menus, curated wine pairings, and an intimate atmosphere.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'AURA Restaurant — Contemporary Fine Dining',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AURA — Contemporary Fine Dining',
    description: 'Experience contemporary fine dining at AURA. Seasonal tasting menus, curated wine pairings.',
    images: ['/og-image.jpg'],
    creator: '@aura_restaurant',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFDF5' },
    { media: '(prefers-color-scheme: dark)', color: '#1A1A1A' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${jetbrains.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}