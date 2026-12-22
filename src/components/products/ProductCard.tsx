'use client';

import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Product } from '@/types/product.types';
import { SafeImage } from '@/components/ui/SafeImage';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product, triggerEl: HTMLButtonElement | null) => void;
}

export function ProductCard({ product, onViewDetails }: ProductCardProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  return (
    <article className="min-w-0 bg-white border border-[#DFE9E5] hover:border-[#83BFAE] rounded-[10px] p-4 flex flex-col justify-between transition-colors">
      <div>
        {/* Clean White Studio Product Packshot (object-contain, zero dark overlay) */}
        <div className="relative aspect-[4/3] w-full bg-white border border-[#DFE9E5]/70 rounded-[8px] overflow-hidden mb-3.5 p-2 flex items-center justify-center">
          <SafeImage
            src={product.imageSrc}
            alt={product.imageAlt}
            fallbackLabel={product.name}
            width={1000}
            height={750}
            loading="lazy"
            className="w-full h-full object-contain"
          />
          {product.rxRequired && (
            <span
              className="absolute top-2 right-2 inline-flex items-center px-1.5 py-0.5 rounded border border-[#101C38]/20 bg-white/95 text-[#101C38] text-[10px] font-bold"
              title="Rx prescription formulation reference"
            >
              Rx
            </span>
          )}
        </div>

        {/* Category & Dosage Form */}
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-[#006B50]">
            {product.categoryName}
          </span>
          <span className="text-[11px] font-medium text-[#44545C] text-right">
            {product.dosageForm}
          </span>
        </div>

        {/* Product Name */}
        <h3 className="text-[17px] font-bold text-[#101C38] leading-snug">
          {product.name}
        </h3>

        {/* Composition */}
        <p className="mt-1.5 text-[13px] leading-relaxed text-[#44545C] line-clamp-3">
          {product.composition}
        </p>

        {product.packSize && (
          <p className="mt-2 text-[12px] font-medium text-[#101C38]">
            Pack Size:{' '}
            <span className="text-[#44545C]">{product.packSize}</span>
          </p>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-[#DFE9E5]">
        <button
          ref={buttonRef}
          type="button"
          onClick={() => onViewDetails(product, buttonRef.current)}
          className="w-full inline-flex items-center justify-center gap-2 bg-[#F5F7F8] hover:bg-[#006B50] text-[#101C38] hover:text-white border border-[#DFE9E5] hover:border-[#006B50] text-[13px] font-semibold py-2.5 px-3 rounded-[8px] transition-colors cursor-pointer"
        >
          <span>View Product Details</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
