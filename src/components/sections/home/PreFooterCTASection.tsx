import { ArrowRight, MessageSquare } from 'lucide-react';
import { siteConfig } from '@/config/site.config';

export function PreFooterCTASection() {
  const defaultWhatsAppHref = `https://wa.me/${siteConfig.contact.whatsappDigits}?text=${encodeURIComponent(
    `Hello ${siteConfig.displayName}, I would like to connect regarding pharmaceutical wholesale business enquiries.`,
  )}`;

  return (
    <section
      aria-labelledby="prefooter-cta-heading"
      className="pt-10 lg:pt-14 bg-white border-t border-[#DFE9E5]"
    >
      <div className="">
        <div className="bg-gradient-to-r from-[#101C38] via-[#0B2D39] to-[#004B3B] text-white px-6 py-8 sm:px-10 sm:py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-[640px] space-y-2.5">
            <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#83BFAE]">
              {siteConfig.displayName} • {siteConfig.locationShort}
            </p>
            <h2
              id="prefooter-cta-heading"
              className="text-[24px] sm:text-[28px] lg:text-[32px] font-bold leading-tight text-white"
            >
              Ready to Connect With Our Wholesale Sales Team?
            </h2>
            <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-[#E8F5EF]/90">
              Reach out to {siteConfig.contact.person} ({siteConfig.contact.designation})
              for product portfolio information and professional B2B discussions.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a
              href={defaultWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#009F95] hover:bg-[#006B50] text-white text-[14px] font-semibold px-5 py-3 rounded-[8px] transition-colors whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Sales Team</span>
            </a>

            <a
              href="#business-enquiry"
              className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/10 text-white border border-white/30 text-[14px] font-semibold px-5 py-3 rounded-[8px] transition-colors whitespace-nowrap"
            >
              <span>Enquiry Form</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
