import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { siteConfig } from '@/config/site.config';

export function TopBar() {
  return (
    <div className="hidden md:block bg-[#F5F7F8] border-b border-[#DFE9E5] text-[12px] text-[#44545C]">
      <div className="container-jomak h-9 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#006B50]" aria-hidden="true" />
            <span>{siteConfig.locationShort}</span>
          </span>
          <span className="text-[#DFE9E5]" aria-hidden="true">
            |
          </span>
          <span className="font-medium text-[#101C38]">
            {siteConfig.businessCategory}
          </span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={siteConfig.contact.phoneHref}
            className="inline-flex items-center gap-1.5 hover:text-[#006B50] transition-colors font-medium"
          >
            <Phone className="w-3.5 h-3.5 text-[#006B50]" aria-hidden="true" />
            <span>{siteConfig.contact.phoneDisplay}</span>
          </a>
          <a
            href={siteConfig.contact.emailHref}
            className="inline-flex items-center gap-1.5 hover:text-[#006B50] transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#006B50]" aria-hidden="true" />
            <span>{siteConfig.contact.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
