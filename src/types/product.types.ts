export type ProductCategoryId =
  | 'all'
  | 'gastrointestinal'
  | 'nutritional'
  | 'pain-management';

export interface ProductCategory {
  id: Exclude<ProductCategoryId, 'all'>;
  name: string;
  shortLabel: string;
  description: string;
  productNames: string[];
  imageSrc: string;
  imageAlt: string;
  bgClass: string;
  overlayClass: string;
  badgeClass: string;
}

export interface Product {
  id: string;
  name: string;
  composition: string;
  dosageForm: string;
  categoryId: Exclude<ProductCategoryId, 'all'>;
  categoryName: string;
  packSize: string;
  mrp: string;
  rxRequired?: boolean;
  imageSrc: string;
  cutoutSrc: string;
  imageAlt: string;
  summaryNote: string;
}
