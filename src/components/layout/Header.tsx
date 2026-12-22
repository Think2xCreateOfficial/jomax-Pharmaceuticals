import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { PRIMARY_NAVIGATION } from '@/data/navigation';
import { TopBar } from './TopBar';
import { MobileMenu } from './MobileMenu';

export function Header() {
  return (
    <header
      id="site-header"
      className="sticky top-0 z-40 bg-white border-b border-[#DFE9E5]"
    >
      <TopBar />

      <div className="relative container-jomak h-[72px] lg:h-[82px] flex items-center justify-between gap-3 sm:gap-4">
        {/* Transparent Light-Background Original JOMAK Pharmaceuticals Logo */}
        <a
          href="#home"
          aria-label="JOMAK Pharmaceuticals Home"
          className="shrink-0 inline-flex items-center py-1 max-w-[175px] sm:max-w-[225px]"
        >
          <Image
            src="/images/brand/jomak-logo-header.webp"
            alt="JOMAK Pharmaceuticals — Excellence in Healthcare"
            width={736}
            height={262}
            priority
            className="h-[46px] sm:h-[54px] lg:h-[58px] w-auto object-contain"
          />
        </a>

        {/* Clean Single-Row Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[14.5px] font-semibold text-[#101C38]">
            {PRIMARY_NAVIGATION.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="py-2 hover:text-[#006B50] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop Right Business Enquiry CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href="#quick-enquiry"
            className="inline-flex items-center gap-2 bg-[#006B50] hover:bg-[#004B3B] text-white text-[14px] font-semibold px-5 py-2.5 rounded-[8px] transition-colors"
          >
            <span>Business Enquiry</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Compact Actions + Accessible Menu Drawer */}
        <MobileMenu />
      </div>
    </header>
  );
}
