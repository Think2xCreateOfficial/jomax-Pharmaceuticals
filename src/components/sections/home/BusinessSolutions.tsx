'use client';

import { ArrowRight } from 'lucide-react';
import { BUSINESS_AUDIENCES } from '@/data/businessSolutions';
import { useLandingInteraction } from '@/components/providers/LandingInteractionProvider';
import { SafeImage } from '@/components/ui/SafeImage';

export function BusinessSolutions() {
  const { preselectBusinessTypeAndScroll } = useLandingInteraction();

  return (
    <section
      id="business-solutions"
      aria-labelledby="solutions-heading"
      className="anchor-section section-py bg-white"
    >
      <div className="container-jomak">
        <div className="text-center max-w-[660px] mx-auto mb-8 lg:mb-10">
          <h2
            id="solutions-heading"
            className="text-[24px] sm:text-[28px] lg:text-[32px] font-bold text-[#101C38] tracking-tight"
          >
            Connecting With Healthcare Businesses
          </h2>
          <p className="mt-2 text-[14.5px] sm:text-[15px] text-[#44545C]">
            Discover the JOMAK product portfolio and connect with our sales team
            for your business-related requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {BUSINESS_AUDIENCES.map((audience) => (
            <article
              key={audience.id}
              className="group min-w-0 bg-[#F5F7F8] border border-[#DFE9E5] hover:border-[#83BFAE] rounded-[10px] overflow-hidden flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-white">
                  <SafeImage
                    src={audience.imageSrc}
                    alt={audience.imageAlt}
                    fallbackLabel={audience.title}
                    width={800}
                    height={533}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#101C38]/25 to-transparent"
                  />
                </div>

                <div className="p-5 pb-3">
                  <h3 className="text-[16.5px] font-bold text-[#101C38] leading-snug">
                    {audience.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#44545C]">
                    {audience.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-[#DFE9E5]/80">
                <button
                  type="button"
                  onClick={() =>
                    preselectBusinessTypeAndScroll(audience.businessType)
                  }
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#006B50] hover:text-[#004B3B] transition-colors cursor-pointer"
                >
                  <span>Send Enquiry</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
