import type { Metadata } from 'next';
import { siteConfig } from './site.config';

const disableIndexing =
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'false' ||
  process.env.NEXT_PUBLIC_NOINDEX === 'true';

const canonicalUrl = `${siteConfig.contact.websiteUrl}/`;

export const seoMetadata: Metadata = {
  title: 'JOMAK Pharmaceuticals | Excellence in Healthcare — Coimbatore',
  description:
    'Explore the JOMAK Pharmaceuticals product portfolio and connect with our pharmaceutical business team in Coimbatore, Tamil Nadu.',
  metadataBase: new URL(siteConfig.contact.websiteUrl),
  alternates: {
    canonical: canonicalUrl,
  },
  robots: disableIndexing
    ? { index: false, follow: false }
    : { index: true, follow: true },
  openGraph: {
    title: 'JOMAK Pharmaceuticals | Excellence in Healthcare — Coimbatore',
    description:
      'Explore the JOMAK Pharmaceuticals product portfolio and connect with our pharmaceutical business team in Coimbatore, Tamil Nadu.',
    url: canonicalUrl,
    type: 'website',
    locale: 'en_IN',
    siteName: siteConfig.displayName,
    images: [
      {
        url: '/og-image.webp',
        width: 1200,
        height: 630,
        alt: 'JOMAK Pharmaceuticals — Excellence in Healthcare, Coimbatore',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JOMAK Pharmaceuticals | Excellence in Healthcare — Coimbatore',
    description:
      'Explore the JOMAK Pharmaceuticals product portfolio and connect with our pharmaceutical business team in Coimbatore, Tamil Nadu.',
    images: ['/og-image.webp'],
  },
  icons: {
    icon: [
      { url: '/icons/favicon.png', type: 'image/png' },
      { url: '/icons/favicon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/icons/favicon-192.png',
  },
};
