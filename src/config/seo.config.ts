import type { Metadata } from 'next';
import { siteConfig } from './site.config';

const isProductionIndexable =
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true';

export const seoMetadata: Metadata = {
  title: 'JOMAK Pharmaceuticals | Pharmaceutical Products Wholesaler in Coimbatore',
  description:
    'Explore the JOMAK Pharmaceuticals product portfolio and connect with our pharmaceutical wholesale business team in Coimbatore, Tamil Nadu.',
  metadataBase: new URL(siteConfig.contact.websiteUrl),
  robots: isProductionIndexable
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: {
    title:
      'JOMAK Pharmaceuticals | Pharmaceutical Products Wholesaler in Coimbatore',
    description:
      'Explore the JOMAK Pharmaceuticals product portfolio and connect with our pharmaceutical wholesale business team in Coimbatore, Tamil Nadu.',
    type: 'website',
    locale: 'en_IN',
    siteName: siteConfig.displayName,
    images: [
      {
        url: '/og-image.webp',
        width: 1200,
        height: 630,
        alt: 'JOMAK Pharmaceuticals — Pharmaceutical Products Wholesaler in Coimbatore',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'JOMAK Pharmaceuticals | Pharmaceutical Products Wholesaler in Coimbatore',
    description:
      'Explore the JOMAK Pharmaceuticals product portfolio and connect with our pharmaceutical wholesale business team in Coimbatore, Tamil Nadu.',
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
