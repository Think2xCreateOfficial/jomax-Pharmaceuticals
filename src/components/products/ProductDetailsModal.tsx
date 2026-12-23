'use client';

import React, { useEffect, useRef } from 'react';
import {
  X,
  ArrowRight,
  Info,
  Tag,
  Layers,
  Package,
  BadgeIndianRupee,
} from 'lucide-react';
import { siteConfig } from '@/config/site.config';
import { useLandingInteraction } from '@/components/providers/LandingInteractionProvider';
import { SafeImage } from '@/components/ui/SafeImage';

export function ProductDetailsModal() {
  const { activeProduct, closeProductModal, enquireAboutProduct } =
    useLandingInteraction();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activeProduct) return;

    const prevScrollY = window.scrollY;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 10);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeProductModal();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      if (window.scrollY !== prevScrollY) {
        window.scrollTo({ top: prevScrollY, behavior: 'auto' });
      }
    };
  }, [activeProduct, closeProductModal]);

  if (!activeProduct) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#101C38]/55"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          closeProductModal();
        }
      }}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        className="w-full max-w-[760px] max-h-[92vh] overflow-y-auto bg-white rounded-[12px] border border-[#DFE9E5] shadow-xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6 border-b border-[#DFE9E5]">
          <div className="flex items-center gap-2.5">
            <span className="inline-block px-2.5 py-0.5 rounded bg-[#E8F5EF] text-[#006B50] text-[12px] font-semibold">
              {activeProduct.categoryName}
            </span>
            {activeProduct.rxRequired && (
              <span className="inline-block px-2 py-0.5 rounded border border-[#101C38]/25 text-[#101C38] text-[11.5px] font-bold">
                Rx
              </span>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeProductModal}
            aria-label="Close product details"
            className="w-9 h-9 rounded-[8px] border border-[#DFE9E5] text-[#101C38] hover:bg-[#F5F7F8] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4.5 h-4.5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-5 aspect-[4/3] bg-white border border-[#DFE9E5] rounded-[10px] overflow-hidden p-3 flex items-center justify-center">
              <SafeImage
                src={activeProduct.imageSrc}
                alt={activeProduct.imageAlt}
                fallbackLabel={activeProduct.name}
                width={1000}
                height={750}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="md:col-span-7 space-y-4">
              <div>
                <h3
                  id="product-modal-title"
                  className="text-[22px] sm:text-[24px] font-bold text-[#101C38]"
                >
                  {activeProduct.name}
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#44545C]">
                  {activeProduct.summaryNote}
                </p>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 border-t border-[#DFE9E5]">
                <div className="sm:col-span-2 flex items-start gap-2.5">
                  <Layers
                    className="w-4 h-4 text-[#006B50] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11.5px] font-semibold uppercase tracking-wide text-[#44545C]">
                      Composition
                    </dt>
                    <dd className="text-[14px] font-semibold text-[#101C38] mt-0.5">
                      {activeProduct.composition}
                    </dd>
                  </div>
                </div>

                <div className="sm:col-span-2 flex items-start gap-2.5">
                  <Tag
                    className="w-4 h-4 text-[#006B50] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11.5px] font-semibold uppercase tracking-wide text-[#44545C]">
                      Dosage Form &amp; Category
                    </dt>
                    <dd className="text-[14px] font-medium text-[#101C38] mt-0.5">
                      {activeProduct.dosageForm} • {activeProduct.categoryName}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Package
                    className="w-4 h-4 text-[#006B50] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11.5px] font-semibold uppercase tracking-wide text-[#44545C]">
                      Pack Size
                    </dt>
                    <dd className="text-[14px] font-medium text-[#101C38] mt-0.5">
                      {activeProduct.packSize}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <BadgeIndianRupee
                    className="w-4 h-4 text-[#006B50] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11.5px] font-semibold uppercase tracking-wide text-[#44545C]">
                      MRP
                    </dt>
                    <dd className="text-[14.5px] font-bold text-[#006B50] mt-0.5">
                      {activeProduct.mrp}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="rounded-[8px] bg-[#F0F7FA] border border-[#DFE9E5] p-3.5 flex items-start gap-2.5">
                <Info
                  className="w-4 h-4 text-[#006B50] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <p className="text-[12px] leading-relaxed text-[#44545C]">
                  {siteConfig.disclaimers.medicalInfo}
                </p>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => enquireAboutProduct(activeProduct)}
                  className="inline-flex items-center gap-2 bg-[#006B50] hover:bg-[#004B3B] text-white text-[13.5px] font-semibold px-5 py-2.5 rounded-[8px] transition-colors cursor-pointer"
                >
                  <span>Request Professional Information</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={closeProductModal}
                  className="inline-flex items-center justify-center bg-white hover:bg-[#F5F7F8] text-[#101C38] border border-[#DFE9E5] text-[13.5px] font-semibold px-4 py-2.5 rounded-[8px] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
