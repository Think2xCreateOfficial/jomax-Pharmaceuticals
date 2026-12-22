'use client';

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import type {
  BusinessTypeOption,
  EnquiryTypeOption,
} from '@/types/enquiry.types';
import type { Product, ProductCategoryId } from '@/types/product.types';

interface LandingInteractionContextValue {
  selectedCategory: ProductCategoryId;
  setSelectedCategory: (category: ProductCategoryId) => void;
  activeProduct: Product | null;
  openProductModal: (
    product: Product,
    triggerEl?: HTMLButtonElement | null,
  ) => void;
  closeProductModal: () => void;
  enquireAboutProduct: (product: Product) => void;
  preselectedBusinessType: BusinessTypeOption | '';
  preselectedEnquiryType: EnquiryTypeOption | '';
  preselectedMessageNote: string;
  preselectBusinessTypeAndScroll: (businessType: BusinessTypeOption) => void;
  filterByCategoryAndScroll: (category: ProductCategoryId) => void;
}

const LandingInteractionContext =
  createContext<LandingInteractionContextValue | null>(null);

export function scrollToSectionId(sectionId: string, updateHash = true) {
  const el = document.getElementById(sectionId);
  if (!el) return;

  const header = document.getElementById('site-header');
  const headerOffset = header ? header.getBoundingClientRect().height + 10 : 96;
  const targetTop = Math.max(
    0,
    el.getBoundingClientRect().top + window.scrollY - headerOffset,
  );

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.scrollTo({
    top: targetTop,
    behavior: prefersReduced ? 'auto' : 'smooth',
  });

  if (updateHash && window.location.hash !== `#${sectionId}`) {
    window.history.replaceState(null, '', `#${sectionId}`);
  }
}

export function LandingInteractionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategoryId>('all');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const modalTriggerRef = useRef<HTMLButtonElement | null>(null);

  const [preselectedBusinessType, setPreselectedBusinessType] = useState<
    BusinessTypeOption | ''
  >('');
  const [preselectedEnquiryType, setPreselectedEnquiryType] = useState<
    EnquiryTypeOption | ''
  >('');
  const [preselectedMessageNote, setPreselectedMessageNote] = useState('');

  // Align initial hash navigation cleanly beneath the sticky header on load/hashchange
  useEffect(() => {
    const handleHashNavigation = () => {
      const hash = window.location.hash.replace('#', '');
      if (!hash) return;
      const target = document.getElementById(hash);
      if (!target) return;

      const header = document.getElementById('site-header');
      const headerOffset = header
        ? header.getBoundingClientRect().height + 10
        : 96;
      const targetTop = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - headerOffset,
      );
      window.scrollTo({ top: targetTop, behavior: 'auto' });
    };

    if (window.location.hash) {
      window.requestAnimationFrame(handleHashNavigation);
    }
    window.addEventListener('hashchange', handleHashNavigation);
    return () => window.removeEventListener('hashchange', handleHashNavigation);
  }, []);

  const openProductModal = (
    product: Product,
    triggerEl: HTMLButtonElement | null = null,
  ) => {
    modalTriggerRef.current = triggerEl;
    setActiveProduct(product);
  };

  const closeProductModal = () => {
    setActiveProduct(null);
    window.requestAnimationFrame(() => {
      modalTriggerRef.current?.focus({ preventScroll: true });
    });
  };

  const enquireAboutProduct = (product: Product) => {
    setActiveProduct(null);
    setPreselectedEnquiryType('Product Portfolio Information');
    setPreselectedMessageNote(
      `Requesting wholesale product portfolio information for ${product.name} (${product.composition}).`,
    );
    // Wait two frames so modal body-scroll lock restores cleanly before scrolling
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        scrollToSectionId('business-enquiry');
      });
    });
  };

  const preselectBusinessTypeAndScroll = (
    businessType: BusinessTypeOption,
  ) => {
    setPreselectedBusinessType(businessType);
    scrollToSectionId('business-enquiry');
  };

  const filterByCategoryAndScroll = (category: ProductCategoryId) => {
    setSelectedCategory(category);
    scrollToSectionId('products');
  };

  return (
    <LandingInteractionContext.Provider
      value={{
        selectedCategory,
        setSelectedCategory,
        activeProduct,
        openProductModal,
        closeProductModal,
        enquireAboutProduct,
        preselectedBusinessType,
        preselectedEnquiryType,
        preselectedMessageNote,
        preselectBusinessTypeAndScroll,
        filterByCategoryAndScroll,
      }}
    >
      {children}
    </LandingInteractionContext.Provider>
  );
}

export function useLandingInteraction() {
  const ctx = useContext(LandingInteractionContext);
  if (!ctx) {
    throw new Error(
      'useLandingInteraction must be used within LandingInteractionProvider',
    );
  }
  return ctx;
}
