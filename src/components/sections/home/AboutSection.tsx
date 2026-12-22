import Image from 'next/image';
import { ArrowRight, CheckCircle2, Building2 } from 'lucide-react';
import { siteConfig } from '@/config/site.config';

const HIGHLIGHTS = [
  'Pharmaceutical product portfolio',
  'Professional business communication',
  'Coimbatore-based sales contact',
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="anchor-section section-py bg-[#F0F7FA] border-y border-[#DFE9E5]"
    >
      <div className="container-jomak">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Commercial Wholesale Environment Photograph */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[12px] overflow-hidden border border-[#DFE9E5] bg-white shadow-sm">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/about/pharmaceutical-wholesale.webp"
                  alt="Organized pharmaceutical wholesale storage environment with inventory specialist"
                  width={1200}
                  height={675}
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Clean Non-Obstructing Dark Green Highlight Strip */}
              <div className="bg-[#006B50] text-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[13.5px] font-bold text-white">
                  <Building2
                    className="w-4.5 h-4.5 text-[#83BFAE] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.displayName}</span>
                </div>
                <span className="text-[12px] text-[#E8F5EF]">
                  {siteConfig.businessCategory} • {siteConfig.locationShort}
                </span>
              </div>
            </div>
          </div>

          {/* Right Company Introduction */}
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#006B50]">
              JOMAK Pharmaceuticals — Pharmaceutical Products Wholesaler
            </p>

            <h2
              id="about-heading"
              className="text-[26px] sm:text-[32px] font-bold text-[#101C38] leading-tight"
            >
              Excellence in Healthcare
            </h2>

            <p className="text-[15px] leading-relaxed text-[#44545C]">
              JOMAK Pharmaceuticals is a pharmaceutical products wholesaler based
              in Coimbatore, Tamil Nadu. Our product portfolio includes
              gastrointestinal formulations, nutritional products and pain
              management formulations.
            </p>

            <p className="text-[15px] leading-relaxed text-[#44545C]">
              We provide product information and professional business
              communication for pharmacies, healthcare businesses and relevant
              industry professionals.
            </p>

            <ul className="pt-1 space-y-2.5">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[14.5px] font-medium text-[#101C38]"
                >
                  <CheckCircle2
                    className="w-4.5 h-4.5 text-[#006B50] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <a
                href="#business-enquiry"
                className="inline-flex items-center gap-2 bg-[#006B50] hover:bg-[#004B3B] text-white text-[14px] font-semibold px-6 py-3 rounded-[8px] transition-colors"
              >
                <span>Connect With Our Team</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
