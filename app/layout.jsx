import './globals.css';
import SiteScripts from '@/components/SiteScripts';
import MandalaBackdrop from '@/components/MandalaBackdrop';

const SITE_URL = 'https://devfest-prayagraj-2026.vercel.app';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'DevFest Prayagraj 2026 — Where Ideas Find Their Confluence',
    template: '%s — DevFest Prayagraj 2026',
  },
  description: 'DevFest Prayagraj 2026 on 19 December at NCZCC, Civil Lines. A full-day developer conference by GDG Prayagraj on Agentic AI, Gemini, Google Cloud, Android, Firebase, and Web.',
  keywords: [
    'DevFest Prayagraj 2026',
    'DevFest 2026',
    'GDG Prayagraj',
    'Google Developer Groups Prayagraj',
    'DevFest Allahabad',
    'NCZCC Prayagraj',
    'Agentic AI conference India',
    'Google Cloud Android Firebase Web',
  ],
  authors: [{ name: 'GDG Prayagraj', url: 'https://gdg.community.dev/gdg-prayagraj/' }],
  creator: 'GDG Prayagraj',
  publisher: 'GDG Prayagraj',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  manifest: '/manifest.json',
  icons: {
    icon: [{ url: '/assets/favicon.svg', type: 'image/svg+xml' }],
    apple: '/assets/favicon.png',
  },
  openGraph: {
    type: 'website',
    siteName: 'DevFest Prayagraj 2026',
    locale: 'en_IN',
    images: [{ url: '/assets/img/og.png', width: 1200, height: 630, alt: 'DevFest Prayagraj 2026 — Where Ideas Find Their Confluence' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/assets/img/og.png'],
  },
};

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'GDG Prayagraj',
      url: SITE_URL,
      logo: `${SITE_URL}/assets/favicon.png`,
      sameAs: [
        'https://gdg.community.dev/gdg-prayagraj/',
        'https://www.instagram.com/gdg_prayagraj/',
        'https://www.linkedin.com/company/gdg-prayagraj/',
        'https://www.youtube.com/@gdgprayagraj',
      ],
    },
    {
      '@type': 'WebSite',
      name: 'DevFest Prayagraj 2026',
      url: SITE_URL,
    },
  ],
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FBF3E1' },
    { media: '(prefers-color-scheme: dark)', color: '#0E1729' },
  ],
};

// Runs before first paint so the saved / preferred theme never flashes.
const themeInit = `(function(){try{var s=localStorage.getItem('devfest-theme');var t=s||(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <link rel="preload" href="/assets/fonts/figtree-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/assets/fonts/instrument-italic.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/assets/fonts/tiro-dev.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/assets/brand/devfest-2026-no-date.png" as="image" />
      </head>
      <body suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <MandalaBackdrop />
        {children}
        <SiteScripts />
      </body>
    </html>
  );
}
