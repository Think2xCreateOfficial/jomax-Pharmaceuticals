'use client';

import React, { useState } from 'react';
import { Menu, X, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { PRIMARY_NAVIGATION } from '@/data/navigation';
import { siteConfig } from '@/config/site.config';

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <div className="flex items-center gap-2">
        <a
          href={siteConfig.contact.phoneHref}
          aria-label={`Call sales team at ${siteConfig.contact.phoneDisplay}`}
          className="w-10 h-10 inline-flex items-center justify-center rounded-[8px] border border-[#DFE9E5] text-[#006B50] hover:bg-[#E8F5EF] transition-colors"
        >
          <Phone className="w-4.5 h-4.5" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          className="w-10 h-10 inline-flex items-center justify-center rounded-[8px] bg-[#006B50] text-white hover:bg-[#004B3B] transition-colors cursor-pointer"
        >
          {open ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="absolute left-0 right-0 top-full bg-white border-b border-[#DFE9E5] shadow-lg px-4 py-4 z-50"
        >
          <ul className="space-y-1">
            {PRIMARY_NAVIGATION.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block px-3 py-2.5 rounded-[8px] text-[15px] font-medium text-[#101C38] hover:bg-[#E8F5EF] hover:text-[#006B50] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-3 pt-3 border-t border-[#DFE9E5] space-y-2 text-[13px] text-[#44545C]">
            <div className="flex items-center gap-2">
              <MapPin
                className="w-4 h-4 text-[#006B50] shrink-0"
                aria-hidden="true"
              />
              <span>{siteConfig.locationShort}</span>
            </div>
            <a
              href={siteConfig.contact.emailHref}
              className="flex items-center gap-2 hover:text-[#006B50]"
            >
              <Mail
                className="w-4 h-4 text-[#006B50] shrink-0"
                aria-hidden="true"
              />
              <span>{siteConfig.contact.email}</span>
            </a>
            <a
              href="#quick-enquiry"
              onClick={() => setOpen(false)}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 bg-[#006B50] text-white font-semibold py-2.5 px-4 rounded-[8px]"
            >
              <span>Business Enquiry</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </div>
  );
}
