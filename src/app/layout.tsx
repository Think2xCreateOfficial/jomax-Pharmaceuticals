import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { seoMetadata } from '@/config/seo.config';
import { siteConfig } from '@/config/site.config';
import './globals.css';

const inter = localFont({
  src: './fonts/inter-latin.woff2',
  weight: '400 700',
  variable: '--font-inter',
  display: 'swap',
});

const plusJakartaSans = localFont({
  src: './fonts/plus-jakarta-sans-latin.woff2',
  weight: '600 800',
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = seoMetadata;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  colorScheme: 'light',
  themeColor: '#ffffff',
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.displayName,
  description:
    'JOMAK Pharmaceuticals — Pharmaceutical product portfolio and B2B enquiries in Coimbatore, Tamil Nadu, India.',
  slogan: siteConfig.tagline,
  telephone: siteConfig.contact.phoneDisplay,
  email: siteConfig.contact.email,
  url: `${siteConfig.contact.websiteUrl}/`,
  logo: `${siteConfig.contact.websiteUrl}/images/brand/jomak-logo-header.webp`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No.17, Lakshmi Nagar Phase 3, KN Palayam',
    addressLocality: 'Coimbatore',
    addressRegion: 'Tamil Nadu',
    postalCode: '641017',
    addressCountry: 'IN',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: siteConfig.contact.phoneDisplay,
    email: siteConfig.contact.email,
    contactType: 'sales',
    name: siteConfig.contact.person,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#44545C]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}
