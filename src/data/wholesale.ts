import type { WholesaleAudience } from '@/types/enquiry.types';

export const WHOLESALE_AUDIENCES: WholesaleAudience[] = [
  {
    id: 'pharmacies',
    title: 'Pharmacies & Medical Stores',
    description:
      'Explore pharmaceutical product information and contact our team for business discussions.',
    businessType: 'Pharmacy / Medical Store',
    imageSrc: '/images/wholesale/pharmacy.webp',
    imageAlt:
      'Pharmacy professional working behind an organized pharmacy counter',
  },
  {
    id: 'retailers',
    title: 'Pharmaceutical Retailers',
    description:
      'Connect with our sales team regarding relevant product enquiries.',
    businessType: 'Pharmaceutical Retailer',
    imageSrc: '/images/wholesale/retailer.webp',
    imageAlt:
      'Pharmaceutical retail business owner reviewing product inventory documentation',
  },
  {
    id: 'distributors',
    title: 'Distributors',
    description:
      'Discuss potential business requirements and professional collaboration.',
    businessType: 'Distributor',
    imageSrc: '/images/wholesale/distributor.webp',
    imageAlt:
      'Wholesale logistics coordinators inspecting pharmaceutical shipping cartons',
  },
  {
    id: 'procurement',
    title: 'Healthcare Procurement Teams',
    description: 'Request relevant company and product information.',
    businessType: 'Healthcare Organization',
    imageSrc: '/images/wholesale/procurement.webp',
    imageAlt:
      'Healthcare procurement managers reviewing medical supply documentation',
  },
];
