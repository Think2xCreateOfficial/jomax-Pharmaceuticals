import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="anchor-section relative overflow-hidden bg-[#EDF5F8] border-b border-[#DFE9E5]/80"
    >
      {/* Desktop: Right-Side Full-Bleed Background Photography with Seamless Left-to-Right Fade */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-[62%] xl:w-[58%]"
      >
        <Image
          src="/images/hero/pharma-consultation-hero.webp"
          alt=""
          width={1152}
          height={864}
          priority
          className="w-full h-full object-cover object-[62%_24%]"
        />

        {/* Primary Horizontal Fade: Solid #EDF5F8 behind left text, melting seamlessly into photography */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #EDF5F8 0%, rgba(237, 245, 248, 0.94) 6%, rgba(237, 245, 248, 0.62) 24%, rgba(237, 245, 248, 0.14) 56%, rgba(237, 245, 248, 0) 76%)',
          }}
        />

        {/* Soft Top & Bottom Edge Integration into Header & Overlapping Quick Enquiry Panel */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(237, 245, 248, 0.45) 0%, rgba(237, 245, 248, 0) 18%, rgba(237, 245, 248, 0) 74%, rgba(237, 245, 248, 0.72) 100%)',
          }}
        />
      </div>

      {/* Subtle Left Atmospheric Mint/Blue Depth */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[46%]"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 22% 42%, rgba(232, 245, 239, 0.75) 0%, rgba(237, 245, 248, 0) 72%)',
        }}
      />

      <div className="container-jomak relative z-10 pt-8 pb-6 sm:pt-10 sm:pb-8 lg:py-16 xl:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:min-h-[430px]">
          {/* Left Content Area */}
          <div className="lg:col-span-6 space-y-5 text-left">
            <p className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.12em] text-[#009F95]">
              EXCELLENCE IN HEALTHCARE
            </p>

            <h1
              id="hero-heading"
              className="text-[clamp(1.875rem,3.4vw,3.15rem)] font-extrabold leading-[1.13] tracking-tight text-[#101C38]"
            >
              <span className="block">Pharmaceutical Products</span>
              <span className="block text-[#006B50]">
                for Healthcare Businesses.
              </span>
            </h1>

            <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#44545C] max-w-[490px]">
              Explore our pharmaceutical product portfolio and connect with JOMAK Pharmaceuticals for more information.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2.5 bg-[#101C38] hover:bg-[#006B50] text-white text-[14px] font-semibold px-6 py-3.5 rounded-[8px] transition-colors w-full sm:w-auto"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#business-enquiry"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#E8F5EF] text-[#006B50] border border-[#006B50] text-[14px] font-semibold px-5 py-3.5 rounded-[8px] transition-colors w-full sm:w-auto"
              >
                <span>Contact Sales Team</span>
              </a>
            </div>
          </div>

          {/* Right Spacer on Desktop (Background Layer Renders Photography Seamlessly) */}
          <div className="hidden lg:block lg:col-span-6" aria-hidden="true" />
        </div>
      </div>

      {/* Mobile & Tablet Seamless Blended Consultation Band (No Box Borders) */}
      <div className="lg:hidden relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden -mt-2">
        <Image
          src="/images/hero/pharma-consultation-hero.webp"
          alt="Indian pharmaceutical representative discussing product portfolio information with a healthcare doctor"
          width={1152}
          height={864}
          priority
          className="w-full h-full object-cover object-[55%_22%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #EDF5F8 0%, rgba(237, 245, 248, 0.45) 18%, rgba(237, 245, 248, 0) 42%, rgba(237, 245, 248, 0) 76%, rgba(237, 245, 248, 0.8) 100%)',
          }}
        />
      </div>
    </section>
  );
}
