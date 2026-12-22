import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site.config';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  const disableIndexing =
    process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'false' ||
    process.env.NEXT_PUBLIC_NOINDEX === 'true';

  if (disableIndexing) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${siteConfig.contact.websiteUrl}/sitemap.xml`,
  };
}
