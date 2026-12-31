import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Algo Atelier — Interactive DSA Learning Platform',
  description: 'Learn Data Structures and Algorithms through beautiful animations, experiments, challenges, and visual storytelling.',
  keywords: ['algorithms', 'data structures', 'DSA', 'learning', 'visualization', 'computer science', 'programming'],
  authors: [{ name: 'Algo Atelier' }],
  creator: 'Algo Atelier',
  publisher: 'Algo Atelier',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://algo-atelier.dev',
    siteName: 'Algo Atelier',
    title: 'Algo Atelier — Interactive DSA Learning Platform',
    description: 'Learn Data Structures and Algorithms through beautiful animations, experiments, challenges, and visual storytelling.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Algo Atelier - Interactive DSA Learning Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Algo Atelier — Interactive DSA Learning Platform',
    description: 'Learn Data Structures and Algorithms through beautiful animations, experiments, challenges, and visual storytelling.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#F6F4EE',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--color-bg)] text-[var(--color-text-primary)]">
        {children}
      </body>
    </html>
  );
}