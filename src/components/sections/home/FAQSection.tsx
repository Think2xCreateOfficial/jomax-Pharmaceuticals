'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '@/data/faq';

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="anchor-section section-py bg-[#F5F7F8]"
    >
      <div className="container-jomak">
        <div className="max-w-[820px] mx-auto">
          <div className="text-center mb-8">
            <h2
              id="faq-heading"
              className="text-[24px] sm:text-[28px] lg:text-[32px] font-bold text-[#101C38] tracking-tight"
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-[14.5px] sm:text-[15px] text-[#44545C]">
              Key information about JOMAK Pharmaceuticals and our wholesale
              product catalogue.
            </p>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `${item.id}-panel`;
              const buttonId = `${item.id}-button`;

              return (
                <div
                  key={item.id}
                  className="bg-white border border-[#DFE9E5] rounded-[10px] overflow-hidden"
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(item.id)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F5F7F8]/60 transition-colors cursor-pointer"
                    >
                      <span className="text-[15px] sm:text-[15.5px] font-semibold text-[#101C38]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4.5 h-4.5 text-[#006B50] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-5 pb-4 pt-1 text-[14px] leading-relaxed text-[#44545C] border-t border-[#DFE9E5]/60"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
