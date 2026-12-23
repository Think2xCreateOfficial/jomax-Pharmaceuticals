import type { ProductCategory } from '@/types/product.types';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'gastrointestinal',
    name: 'Gastrointestinal Formulations',
    shortLabel: 'Gastrointestinal',
    description:
      'Gastrointestinal formulations including PANOMAK DSR capsules and PANOMAK 40 gastro-resistant tablets.',
    productNames: ['PANOMAK DSR', 'PANOMAK 40'],
    imageSrc: '/images/categories/gastrointestinal.webp',
    imageAlt:
      'Clinical 3D illustration of human gastrointestinal anatomy on a soft mint backdrop',
    bgClass: 'bg-[#E8F5EF]',
    overlayClass:
      'bg-gradient-to-t from-[#E8F5EF]/80 via-[#E8F5EF]/30 to-[#E8F5EF]/20',
    badgeClass: 'bg-white/75 text-[#006B50] border-[#CFE3DC]',
  },
  {
    id: 'nutritional',
    name: 'Nutritional Formulations',
    shortLabel: 'Nutritional',
    description:
      'Nutritional supplement formulation featuring Joyful Forte film-coated tablets in 10 × 10 tablets.',
    productNames: ['Joyful Forte'],
    imageSrc: '/images/categories/nutritional.webp',
    imageAlt:
      'Neutral nutritional product containers and tablet blister packaging on a warm cream surface',
    bgClass: 'bg-[#FBF7E8]',
    overlayClass:
      'bg-gradient-to-t from-[#FBF7E8]/80 via-[#FBF7E8]/30 to-[#FBF7E8]/20',
    badgeClass: 'bg-white/75 text-[#7A6118] border-[#E7DEC0]',
  },
  {
    id: 'pain-management',
    name: 'Pain Management Formulations',
    shortLabel: 'Pain Management',
    description:
      'Pain management formulation featuring Acemak P tablets in 10 × 10 tablets pack presentation.',
    productNames: ['Acemak P'],
    imageSrc: '/images/categories/pain-management.webp',
    imageAlt:
      'Neutral tablet blister packs and clean carton packaging on a soft medical-blue background',
    bgClass: 'bg-[#EBF4FA]',
    overlayClass:
      'bg-gradient-to-t from-[#EBF4FA]/80 via-[#EBF4FA]/30 to-[#EBF4FA]/20',
    badgeClass: 'bg-white/75 text-[#101C38] border-[#CCE0EE]',
  },
];

export const CATEGORY_FILTER_OPTIONS = [
  { id: 'all' as const, label: 'All Products' },
  { id: 'gastrointestinal' as const, label: 'Gastrointestinal' },
  { id: 'nutritional' as const, label: 'Nutritional' },
  { id: 'pain-management' as const, label: 'Pain Management' },
];
