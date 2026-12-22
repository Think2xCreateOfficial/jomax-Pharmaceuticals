'use client';

import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { useLandingInteraction } from '@/components/providers/LandingInteractionProvider';
import { SafeImage } from '@/components/ui/SafeImage';

export function FeaturedProducts() {
  const { filterByCategoryAndScroll, openProductModal } =
    useLandingInteraction();

  const panomakDsr = PRODUCTS.find((p) => p.id === 'panomak-dsr');
  const panomak40 = PRODUCTS.find((p) => p.id === 'panomak-40');
  const joyfulForte = PRODUCTS.find((p) => p.id === 'joyful-forte');
  const acemakP = PRODUCTS.find((p) => p.id === 'acemak-p');

  return (
    <section
      aria-label="Featured pharmaceutical product range"
      className="section-py bg-white"
    >
      <div className="container-jomak">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Large Panel — Editorial PANOMAK Range (Transparent Cutouts, No White Boxes) */}
          <div className="lg:col-span-4 relative overflow-hidden bg-gradient-to-br from-[#E8F5EF] via-[#E8F5EF] to-[#D4EDE2] border border-[#CFE3DC] rounded-[12px] p-6 flex flex-col justify-between min-h-[380px] sm:min-h-[420px]">
            <div className="relative z-10">
              <span className="inline-block bg-[#006B50] text-white text-[11px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-[6px]">
                Gastrointestinal
              </span>
              <h2 className="mt-3 text-[23px] sm:text-[25px] font-bold text-[#101C38] leading-snug">
                PANOMAK Range
              </h2>
              <p className="mt-1.5 text-[14px] text-[#44545C] max-w-[280px]">
                Explore our gastrointestinal formulations.
              </p>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => filterByCategoryAndScroll('gastrointestinal')}
                  className="inline-flex items-center gap-2 bg-[#006B50] hover:bg-[#004B3B] text-white text-[13px] font-semibold px-4 py-2.5 rounded-[8px] transition-colors cursor-pointer"
                >
                  <span>View Product Range</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Coordinated Transparent Product Cutout Stage */}
            <div className="relative mt-6 pt-2 flex flex-col justify-end">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 bottom-2 h-14 rounded-full bg-[#006B50]/10 blur-xl"
              />
              <div className="relative flex items-end justify-between gap-2">
                {panomak40 && (
                  <button
                    type="button"
                    onClick={(e) => openProductModal(panomak40, e.currentTarget)}
                    aria-label="View PANOMAK 40 product details"
                    className="group relative z-10 w-[58%] text-left cursor-pointer"
                  >
                    <SafeImage
                      src={panomak40.cutoutSrc}
                      alt={panomak40.imageAlt}
                      fallbackLabel={panomak40.name}
                      width={691}
                      height={304}
                      loading="lazy"
                      className="w-full h-auto object-contain drop-shadow-[0_14px_22px_rgba(16,28,56,0.14)] group-hover:scale-[1.03] transition-transform duration-200"
                    />
                  </button>
                )}

                {panomakDsr && (
                  <button
                    type="button"
                    onClick={(e) => openProductModal(panomakDsr, e.currentTarget)}
                    aria-label="View PANOMAK DSR product details"
                    className="group relative z-20 w-[44%] -ml-4 mb-1 text-left cursor-pointer"
                  >
                    <SafeImage
                      src={panomakDsr.cutoutSrc}
                      alt={panomakDsr.imageAlt}
                      fallbackLabel={panomakDsr.name}
                      width={471}
                      height={205}
                      loading="lazy"
                      className="w-full h-auto object-contain drop-shadow-[0_12px_20px_rgba(16,28,56,0.16)] group-hover:scale-[1.04] transition-transform duration-200"
                    />
                  </button>
                )}
              </div>

              <div className="relative z-10 mt-3 flex flex-wrap items-center gap-2 text-[11.5px] font-semibold text-[#101C38]">
                <span className="bg-white/85 border border-[#CFE3DC] px-2.5 py-0.5 rounded-[6px]">
                  PANOMAK 40
                </span>
                <span className="bg-white/85 border border-[#CFE3DC] px-2.5 py-0.5 rounded-[6px]">
                  PANOMAK DSR
                </span>
              </div>
            </div>
          </div>

          {/* Center Stacked Panels — Joyful Forte & Acemak P (Seamless Transparent Cutouts) */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            {joyfulForte && (
              <div className="flex-1 relative overflow-hidden bg-gradient-to-r from-[#FBF7E8] via-[#FBF7E8] to-[#F3EAD0] border border-[#E7DCC0] rounded-[12px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="min-w-0 flex-1 relative z-10">
                  <span className="inline-block bg-[#101C38] text-white text-[10.5px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded">
                    Nutritional
                  </span>
                  <h3 className="mt-2 text-[19px] sm:text-[20px] font-bold text-[#101C38]">
                    {joyfulForte.name}
                  </h3>
                  <p className="mt-1 text-[13.5px] text-[#44545C]">
                    Nutritional formulation.
                  </p>
                  <button
                    type="button"
                    onClick={(e) =>
                      openProductModal(joyfulForte, e.currentTarget)
                    }
                    className="mt-3.5 inline-flex items-center gap-1.5 bg-[#006B50] hover:bg-[#004B3B] text-white text-[12.5px] font-semibold px-3.5 py-2 rounded-[6px] transition-colors cursor-pointer"
                  >
                    <span>Product Details</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="w-full max-w-[195px] sm:w-[165px] shrink-0 self-end sm:self-center">
                  <SafeImage
                    src={joyfulForte.cutoutSrc}
                    alt={joyfulForte.imageAlt}
                    fallbackLabel={joyfulForte.name}
                    width={515}
                    height={281}
                    loading="lazy"
                    className="w-full h-auto object-contain drop-shadow-[0_12px_18px_rgba(16,28,56,0.14)]"
                  />
                </div>
              </div>
            )}

            {acemakP && (
              <div className="flex-1 relative overflow-hidden bg-gradient-to-r from-[#EBF4FA] via-[#EBF4FA] to-[#D9EAF6] border border-[#CBE0EE] rounded-[12px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="min-w-0 flex-1 relative z-10">
                  <span className="inline-block bg-[#009F95] text-white text-[10.5px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded">
                    Pain Management
                  </span>
                  <h3 className="mt-2 text-[19px] sm:text-[20px] font-bold text-[#101C38]">
                    {acemakP.name}
                  </h3>
                  <p className="mt-1 text-[13.5px] text-[#44545C]">
                    Pain management formulation.
                  </p>
                  <button
                    type="button"
                    onClick={(e) => openProductModal(acemakP, e.currentTarget)}
                    className="mt-3.5 inline-flex items-center gap-1.5 bg-[#009F95] hover:bg-[#006B50] text-white text-[12.5px] font-semibold px-3.5 py-2 rounded-[6px] transition-colors cursor-pointer"
                  >
                    <span>Product Details</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="w-full max-w-[195px] sm:w-[165px] shrink-0 self-end sm:self-center">
                  <SafeImage
                    src={acemakP.cutoutSrc}
                    alt={acemakP.imageAlt}
                    fallbackLabel={acemakP.name}
                    width={543}
                    height={307}
                    loading="lazy"
                    className="w-full h-auto object-contain drop-shadow-[0_12px_18px_rgba(16,28,56,0.14)]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Right Large Panel — Full-Bleed Editorial Photo Banner with Bottom Dark Medical-Green Gradient */}
          <div className="lg:col-span-4 relative overflow-hidden rounded-[12px] border border-[#DFE9E5] min-h-[380px] sm:min-h-[420px] flex flex-col justify-between bg-[#004B3B]">
            <SafeImage
              src="/images/banners/business-enquiry.webp"
              alt="Pharmaceutical sales representative discussing product information with a pharmacy business representative"
              fallbackLabel="Wholesale Business Support"
              width={1000}
              height={562}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />

            {/* Controlled Bottom-Up Medical-Green Gradient (Preserves Faces Above) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#004B3B] via-[#004B3B]/85 via-45% to-transparent"
            />

            <div className="relative z-10 p-6">
              <span className="inline-block bg-[#101C38]/90 text-white text-[11px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-[6px]">
                Wholesale Support
              </span>
            </div>

            <div className="relative z-10 p-6 pt-16">
              <h2 className="text-[22px] sm:text-[24px] font-bold text-white leading-snug">
                Connect With Our Sales Team
              </h2>
              <p className="mt-1.5 text-[14px] text-[#E8F5EF] leading-relaxed">
                For pharmaceutical wholesale and professional business
                enquiries.
              </p>

              <div className="mt-4">
                <a
                  href="#business-enquiry"
                  className="inline-flex items-center gap-2 bg-white hover:bg-[#E8F5EF] text-[#004B3B] text-[13.5px] font-bold px-5 py-2.5 rounded-[8px] transition-colors"
                >
                  <span>Business Enquiry</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
