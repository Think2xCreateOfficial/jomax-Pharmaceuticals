import Image from 'next/image';
import { Phone, Mail, MapPin } from 'lucide-react';
import { siteConfig } from '@/config/site.config';
import { FOOTER_QUICK_LINKS } from '@/data/navigation';
import { FooterProductLinks } from './FooterProductLinks';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#004B3B] text-white">
      <div className="container-jomak py-12 lg:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Column 1: Transparent Original JOMAK Brand Identity */}
          <div className="space-y-4 min-w-0">
            <a
              href="#home"
              aria-label="JOMAK Pharmaceuticals Home"
              className="inline-block max-w-[220px]"
            >
              <Image
                src="/images/brand/jomak-logo-footer.webp"
                alt="JOMAK Pharmaceuticals — Excellence in Healthcare"
                width={736}
                height={262}
                loading="lazy"
                className="h-[54px] w-auto object-contain"
              />
            </a>

            <p className="text-[13.5px] leading-relaxed text-[#E8F5EF]/90">
              {siteConfig.displayName} is a pharmaceutical products wholesaler
              based in Coimbatore, Tamil Nadu, providing corporate product
              portfolio information and professional business communication.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="min-w-0">
            <h2 className="text-[15px] font-bold text-white mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-[13.5px]">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#E8F5EF]/90 hover:text-[#83BFAE] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Product Portfolio */}
          <div className="min-w-0">
            <h2 className="text-[15px] font-bold text-white mb-4">
              Product Portfolio
            </h2>
            <FooterProductLinks />
          </div>

          {/* Column 4: Contact Information */}
          <div className="min-w-0">
            <h2 className="text-[15px] font-bold text-white mb-4">
              Contact Information
            </h2>
            <div className="space-y-3 text-[13.5px] text-[#E8F5EF]/90">
              <div>
                <p className="font-semibold text-white">
                  {siteConfig.contact.person}
                </p>
                <p className="text-[12.5px] text-[#83BFAE]">
                  {siteConfig.contact.designation}
                </p>
              </div>

              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center gap-2 hover:text-[#83BFAE] transition-colors"
              >
                <Phone
                  className="w-4 h-4 text-[#83BFAE] shrink-0"
                  aria-hidden="true"
                />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>

              <a
                href={siteConfig.contact.emailHref}
                className="flex items-center gap-2 hover:text-[#83BFAE] transition-colors break-all"
              >
                <Mail
                  className="w-4 h-4 text-[#83BFAE] shrink-0"
                  aria-hidden="true"
                />
                <span>{siteConfig.contact.email}</span>
              </a>

              <div className="flex items-start gap-2">
                <MapPin
                  className="w-4 h-4 text-[#83BFAE] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <address className="not-italic leading-relaxed">
                  No.17, Lakshmi Nagar Phase 3, KN Palayam, Coimbatore – 641017,
                  Tamil Nadu, India.
                </address>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Disclaimer Bar */}
        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-4 text-[12px] text-[#83BFAE]">
          <p className="shrink-0">
            &copy; {currentYear} {siteConfig.displayName}. All rights reserved.
          </p>
          <p className="max-w-[780px] leading-relaxed text-[#E8F5EF]/85">
            {siteConfig.disclaimers.medicalInfo}
          </p>
        </div>
      </div>
    </footer>
  );
}
