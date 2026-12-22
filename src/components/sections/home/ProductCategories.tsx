'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '@/data/categories';
import { useLandingInteraction } from '@/components/providers/LandingInteractionProvider';

export function ProductCategories() {
  const { selectedCategory, filterByCategoryAndScroll } =
    useLandingInteraction();

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="anchor-section section-py bg-white"
    >
      <div className="container-jomak">
        <div className="text-center max-w-[640px] mx-auto mb-8 lg:mb-10">
          <h2
            id="categories-heading"
            className="text-[24px] sm:text-[28px] lg:text-[32px] font-bold text-[#101C38] tracking-tight"
          >
            Explore Our Product Categories
          </h2>
          <p className="mt-2 text-[14.5px] sm:text-[15px] text-[#44545C]">
            Select a category to filter our pharmaceutical product portfolio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRODUCT_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => filterByCategoryAndScroll(category.id)}
                className={`group text-left rounded-[12px] overflow-hidden ${category.bgClass} border ${
                  isActive
                    ? 'border-[#006B50] ring-2 ring-[#006B50]/20'
                    : 'border-[#DFE9E5] hover:border-[#83BFAE]'
                } transition-all flex flex-col justify-between cursor-pointer`}
              >
                {/* Photographic Top Stage with Controlled Light Overlay */}
                <div className="relative w-full aspect-[16/10] overflow-hidden">
                  <Image
                    src={category.imageSrc}
                    alt={category.imageAlt}
                    width={800}
                    height={600}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 ${category.overlayClass}`}
                  />
                </div>

                {/* Card Copy & Action */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-[18px] font-bold text-[#101C38] leading-snug">
                      {category.name}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#44545C]">
                      {category.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#101C38]/10 flex items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {category.productNames.map((name) => (
                        <span
                          key={name}
                          className={`inline-block border text-[11.5px] font-semibold px-2.5 py-0.5 rounded-[6px] ${category.badgeClass}`}
                        >
                          {name}
                        </span>
                      ))}
                    </div>

                    <span
                      className="w-8 h-8 rounded-full bg-[#101C38] group-hover:bg-[#006B50] text-white inline-flex items-center justify-center shrink-0 transition-colors"
                      aria-hidden="true"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
