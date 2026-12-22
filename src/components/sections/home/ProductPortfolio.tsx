'use client';

import { CATEGORY_FILTER_OPTIONS } from '@/data/categories';
import { PRODUCTS } from '@/data/products';
import { useLandingInteraction } from '@/components/providers/LandingInteractionProvider';
import { ProductCard } from '@/components/products/ProductCard';

export function ProductPortfolio() {
  const { selectedCategory, setSelectedCategory, openProductModal } =
    useLandingInteraction();

  const filteredProducts =
    selectedCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.categoryId === selectedCategory);

  return (
    <section
      id="products"
      aria-labelledby="catalogue-heading"
      className="anchor-section section-py bg-[#F5F7F8] border-y border-[#DFE9E5]"
    >
      <div className="container-jomak">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 lg:mb-8">
          <div>
            <h2
              id="catalogue-heading"
              className="text-[24px] sm:text-[28px] lg:text-[32px] font-bold text-[#101C38] tracking-tight"
            >
              Our Pharmaceutical Product Portfolio
            </h2>
            <p className="mt-1.5 text-[14.5px] sm:text-[15px] text-[#44545C]">
              Explore our product range and formulation information.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            role="group"
            aria-label="Filter products by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORY_FILTER_OPTIONS.map((option) => {
              const isSelected = selectedCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedCategory(option.id)}
                  aria-pressed={isSelected}
                  className={`px-3.5 py-2 rounded-[8px] text-[13px] font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#006B50] text-white'
                      : 'bg-white text-[#101C38] border border-[#DFE9E5] hover:border-[#006B50] hover:text-[#006B50]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={openProductModal}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
