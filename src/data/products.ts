import type { Product } from '@/types/product.types';

const VALID_CATEGORIES = new Set([
  'gastrointestinal',
  'nutritional',
  'pain-management',
]);

export const PRODUCTS: Product[] = [
  {
    id: 'panomak-dsr',
    name: 'PANOMAK DSR',
    composition: 'Pantoprazole 40 mg + Domperidone IP SR 30 mg',
    dosageForm: 'Capsule',
    categoryId: 'gastrointestinal',
    categoryName: 'Gastrointestinal',
    packSize: '10 × 10 capsules',
    mrp: '₹110 / Strip',
    rxRequired: true,
    imageSrc: '/images/products/panomak-dsr.webp',
    cutoutSrc: '/images/products/panomak-dsr-cutout.webp',
    imageAlt: 'PANOMAK DSR front panel carton packaging',
    summaryNote:
      'Gastrointestinal capsule formulation containing Pantoprazole 40 mg and Domperidone IP SR 30 mg in 10 × 10 capsules presentation.',
  },
  {
    id: 'panomak-40',
    name: 'PANOMAK 40',
    composition: 'Pantoprazole 40 mg',
    dosageForm: 'Gastro-resistant tablet',
    categoryId: 'gastrointestinal',
    categoryName: 'Gastrointestinal',
    packSize: '10 × 10 tablets',
    mrp: '₹75 / Strip',
    rxRequired: true,
    imageSrc: '/images/products/panomak-40.webp',
    cutoutSrc: '/images/products/panomak-40-cutout.webp',
    imageAlt: 'PANOMAK 40 front panel carton packaging',
    summaryNote:
      'Gastro-resistant tablet formulation containing Pantoprazole 40 mg in 10 × 10 tablets presentation.',
  },
  {
    id: 'joyful-forte',
    name: 'Joyful Forte',
    composition:
      'Methylcobalamin with antioxidants, multivitamins and minerals.',
    dosageForm: 'Film-coated tablet',
    categoryId: 'nutritional',
    categoryName: 'Nutritional',
    packSize: '10 × 10 tablets',
    mrp: '₹135 / Strip',
    rxRequired: false,
    imageSrc: '/images/products/joyful-forte.webp',
    cutoutSrc: '/images/products/joyful-forte-cutout.webp',
    imageAlt: 'Joyful Forte front panel carton packaging',
    summaryNote:
      'Nutritional film-coated tablet formulation combining Methylcobalamin with antioxidants, multivitamins and minerals in 10 × 10 tablets.',
  },
  {
    id: 'acemak-p',
    name: 'Acemak P',
    composition: 'Aceclofenac 100 mg + Paracetamol 325 mg',
    dosageForm: 'Tablet',
    categoryId: 'pain-management',
    categoryName: 'Pain Management',
    packSize: '10 × 10 tablets',
    mrp: '₹55 / Strip',
    rxRequired: true,
    imageSrc: '/images/products/acemak-p.webp',
    cutoutSrc: '/images/products/acemak-p-cutout.webp',
    imageAlt: 'Acemak P front panel carton packaging with Rx marking',
    summaryNote:
      'Pain management tablet formulation containing Aceclofenac 100 mg and Paracetamol 325 mg in 10 × 10 tablets.',
  },
];

export function validateProductsIntegrity(items: Product[]): void {
  const seenIds = new Set<string>();
  for (const item of items) {
    if (!item.id || seenIds.has(item.id)) {
      throw new Error(`Invalid or duplicate product ID: "${item.id}"`);
    }
    seenIds.add(item.id);

    if (!VALID_CATEGORIES.has(item.categoryId)) {
      throw new Error(
        `Invalid category "${item.categoryId}" on product "${item.id}"`,
      );
    }

    if (
      !item.name.trim() ||
      !item.composition.trim() ||
      !item.packSize.trim() ||
      !item.mrp.trim()
    ) {
      throw new Error(`Missing required fields on product "${item.id}"`);
    }

    if (
      !item.imageSrc.startsWith('/images/products/') ||
      !item.cutoutSrc.startsWith('/images/products/')
    ) {
      throw new Error(`Invalid product image path on "${item.id}"`);
    }
  }
}

validateProductsIntegrity(PRODUCTS);
