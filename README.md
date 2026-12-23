# JOMAK Pharmaceuticals — Corporate B2B Website

Corporate landing page and product portfolio catalogue for **JOMAK Pharmaceuticals** (Coimbatore, Tamil Nadu, India), built with Next.js App Router and static export.

## Technology Stack & Runtime Requirements

- **Node.js:** `>= 20.x` (tested with Node `v24.2.0`)
- **Package Manager:** `npm` (`11.x`, locked via `package-lock.json`)
- **Framework:** Next.js `15.5.x` (App Router, `output: "export"`)
- **Language:** TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 + CSS design tokens
- **Forms & Validation:** React Hook Form + Zod (`@hookform/resolvers/zod`)
- **Icons:** Lucide React

## Project Structure

```text
├── public/
│   ├── _headers            # Cloudflare Pages cache-control separation (immutable chunks vs revalidated HTML)
│   ├── images/
│   │   ├── brand/          # Transparent header (jomak-logo-header.webp) and footer (jomak-logo-footer.webp) logos
│   │   ├── hero/           # Hero logistics professional cutout (WebP)
│   │   ├── products/       # Authentic product packshots + transparent banner cutouts (WebP)
│   │   ├── categories/     # Therapeutic category visuals (WebP)
│   │   ├── about/          # Pharmaceutical operations visual (WebP)
│   │   ├── solutions/      # B2B audience visuals (WebP)
│   │   └── banners/        # Sales enquiry banner visual (WebP)
│   ├── icons/              # Favicon PNG assets
│   └── og-image.webp       # Open Graph preview image (1200x630)
├── src/
│   ├── app/                # layout.tsx, page.tsx, globals.css, error.tsx, global-error.tsx, not-found.tsx, robots.ts, sitemap.ts
│   ├── components/
│   │   ├── forms/          # QuickEnquiryForm, BusinessEnquiryForm
│   │   ├── layout/         # Header, TopBar, MobileMenu, Footer, FooterProductLinks
│   │   ├── products/       # ProductCard, ProductDetailsModal
│   │   ├── providers/      # LandingInteractionProvider
│   │   ├── sections/home/  # Landing page sections (including BusinessSolutions & PreFooterCTASection)
│   │   └── ui/             # SafeImage fallback wrapper, SectionErrorBoundary
│   ├── config/             # site.config.ts, seo.config.ts
│   ├── data/               # products.ts, categories.ts, navigation.ts, businessSolutions.ts, faq.ts
│   ├── lib/                # enquiry.ts, whatsapp.ts, logger.ts
│   ├── schemas/            # enquiry.schema.ts
│   └── types/              # product.types.ts, enquiry.types.ts
├── tests/                  # Unit tests for validation, enquiry formatting, and product data integrity
├── next.config.ts          # Static export (`output: "export"`, `images: { unoptimized: true }`)
├── tsconfig.json
├── postcss.config.mjs
└── eslint.config.mjs
```

## Local Development & Build Isolation

Keep development (`next dev`) and production export (`next build`) workflows separated—do not run both simultaneously against the same `.next` directory.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. If `.next` becomes stale after switching between `dev` and `build`, clear `.next` and `out` before rebuilding:

```bash
npm run lint
npm run typecheck
npm run build
```

Or run all three quality gates sequentially:

```bash
npm run verify
```

`npm run build` outputs the static bundle to `out/`. Preview the static artifact locally:

```bash
npx serve out
```

## Maintenance Guide

- **Update business contact details:** Edit `src/config/site.config.ts`.
- **Enable WhatsApp enquiries (after confirming `+91 84890 82417` accepts WhatsApp B2B enquiries):** Set `features.enableWhatsAppEnquiry` to `true` in `src/config/site.config.ts`.
- **Update or add pharmaceutical products:** Update `PRODUCTS` in `src/data/products.ts` (validated by `validateProductsIntegrity`) and place WebP packshots and cutouts under `public/images/products/`.
- **Update company logo:** Replace `public/images/brand/jomak-logo-header.webp` and `public/images/brand/jomak-logo-footer.webp` (plus `src/app/icon.png` / `public/icons/`).
- **Replace hero photography:** Replace `public/images/hero/pharma-consultation-hero.webp` and update dimensions in `src/components/sections/home/HeroSection.tsx`.
- **Search engine indexing & canonical domain:** Configured for `https://jomakpharmaceuticals.com/` (canonical URL, Open Graph URL, `robots.txt`, and `sitemap.xml`). To restrict indexing on staging/preview builds, set `NEXT_PUBLIC_ALLOW_INDEXING=false` (or `NEXT_PUBLIC_NOINDEX=true`).

## Cloudflare Static Deployment (Free-Tier Friendly)

- **Architecture:** 100% static export (`out/`) with zero runtime API routes, zero Server Actions, zero `/_next/image` calls, and local client-side product filtering and enquiry generation (`mailto:` / `tel:` / clipboard fallback).
- **Cloudflare Pages:**
  - Build command: `npm run build`
  - Build output directory: `out`
  - Caching rules: Defined in `public/_headers` (long-lived immutable caching for fingerprinted `/_next/static/*`, 7-day caching for `/images/*` and `/icons/*`, and `must-revalidate` on HTML).
- **Cloudflare Workers Static Assets:** Point Wrangler's `assets.directory` to `./out` and run `npm run build` before deployment.

## Known Limitations & Disclosures

- Forms prepare client-side `mailto:` / clipboard / optional WhatsApp enquiries; there is no server-side submission database.
- Supporting lifestyle, warehouse, and category photographs are illustrative commercial visuals and do not depict actual JOMAK Pharmaceuticals premises or employees.
- Production SEO targets `https://jomakpharmaceuticals.com/` by default; set `NEXT_PUBLIC_ALLOW_INDEXING=false` for non-production preview deployments.
