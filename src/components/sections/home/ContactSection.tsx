import { Phone, Mail, MapPin, UserCheck } from 'lucide-react';
import { siteConfig } from '@/config/site.config';
import { BusinessEnquiryForm } from '@/components/forms/BusinessEnquiryForm';

export function ContactSection() {
  return (
    <section
      id="business-enquiry"
      aria-labelledby="enquiry-heading"
      className="anchor-section section-py bg-white border-t border-[#DFE9E5]"
    >
      <div className="container-jomak">
        <div className="text-center max-w-[640px] mx-auto mb-8 lg:mb-10">
          <h2
            id="enquiry-heading"
            className="text-[24px] sm:text-[28px] lg:text-[32px] font-bold text-[#101C38] tracking-tight"
          >
            Let&apos;s Connect With Your Business
          </h2>
          <p className="mt-2 text-[14.5px] sm:text-[15px] text-[#44545C]">
            Share your professional enquiry with JOMAK Pharmaceuticals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
          {/* Left Column: Verified Business Information & Sales Contact */}
          <div
            id="contact-info"
            className="lg:col-span-5 bg-[#F0F7FA] border border-[#DFE9E5] rounded-[12px] p-6 space-y-5"
          >
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-wider text-[#006B50]">
                Sales Contact
              </p>
              <h3 className="mt-1 text-[20px] font-bold text-[#101C38]">
                {siteConfig.companyName}
              </h3>
              <p className="text-[13.5px] text-[#44545C] mt-0.5">
                {siteConfig.businessCategory} • {siteConfig.tagline}
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-[#DFE9E5]">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-[8px] bg-white border border-[#DFE9E5] text-[#006B50] flex items-center justify-center shrink-0">
                  <UserCheck className="w-4.5 h-4.5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[14.5px] font-bold text-[#101C38]">
                    {siteConfig.contact.person}
                  </p>
                  <p className="text-[13px] text-[#44545C]">
                    {siteConfig.contact.designation}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-[8px] bg-white border border-[#DFE9E5] text-[#006B50] flex items-center justify-center shrink-0">
                  <Phone className="w-4.5 h-4.5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-wide text-[#44545C]">
                    Phone
                  </p>
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="text-[14.5px] font-semibold text-[#101C38] hover:text-[#006B50] transition-colors"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-[8px] bg-white border border-[#DFE9E5] text-[#006B50] flex items-center justify-center shrink-0">
                  <Mail className="w-4.5 h-4.5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold uppercase tracking-wide text-[#44545C]">
                    Email
                  </p>
                  <a
                    href={siteConfig.contact.emailHref}
                    className="text-[14px] font-semibold text-[#101C38] hover:text-[#006B50] transition-colors break-all"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-[8px] bg-white border border-[#DFE9E5] text-[#006B50] flex items-center justify-center shrink-0">
                  <MapPin className="w-4.5 h-4.5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-wide text-[#44545C]">
                    Address
                  </p>
                  <address className="not-italic text-[13.5px] leading-relaxed text-[#101C38]">
                    No.17, Lakshmi Nagar Phase 3,
                    <br />
                    KN Palayam, Coimbatore – 641017,
                    <br />
                    Tamil Nadu, India.
                  </address>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#DFE9E5]">
              <a
                href={siteConfig.contact.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#101C38] hover:bg-[#006B50] text-white text-[13.5px] font-semibold px-4 py-3 rounded-[8px] transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Sales Team</span>
              </a>
            </div>
          </div>

          {/* Right Column: Validated Detailed Business Enquiry Form */}
          <div className="lg:col-span-7">
            <BusinessEnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
