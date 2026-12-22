'use client';

import { PRODUCTS } from '@/data/products';
import { useLandingInteraction } from '@/components/providers/LandingInteractionProvider';

export function FooterProductLinks() {
  const { openProductModal } = useLandingInteraction();

  return (
    <ul className="space-y-2.5 text-[13.5px]">
      {PRODUCTS.map((product) => (
        <li key={product.id}>
          <button
            type="button"
            onClick={(e) => openProductModal(product, e.currentTarget)}
            className="text-left text-[#E8F5EF]/90 hover:text-[#83BFAE] transition-colors cursor-pointer"
          >
            {product.name}{' '}
            <span className="text-[12px] text-[#83BFAE]">
              ({product.categoryName})
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
