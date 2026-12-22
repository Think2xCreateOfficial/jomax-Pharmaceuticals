export const BUSINESS_TYPE_OPTIONS = [
  'Pharmacy / Medical Store',
  'Pharmaceutical Retailer',
  'Distributor',
  'Healthcare Organization',
  'Other Business',
] as const;

export type BusinessTypeOption = (typeof BUSINESS_TYPE_OPTIONS)[number];

export const ENQUIRY_TYPE_OPTIONS = [
  'General Business Enquiry',
  'Product Portfolio Information',
  'Distribution Discussion',
  'Other Professional Enquiry',
] as const;

export type EnquiryTypeOption = (typeof ENQUIRY_TYPE_OPTIONS)[number];

export interface QuickEnquiryPayload {
  fullName: string;
  phone: string;
  businessType: BusinessTypeOption;
}

export interface BusinessEnquiryPayload {
  fullName: string;
  organizationName: string;
  phone: string;
  email?: string;
  businessType: BusinessTypeOption;
  businessLocation?: string;
  enquiryType: EnquiryTypeOption;
  message: string;
}

export interface WholesaleAudience {
  id: string;
  title: string;
  description: string;
  businessType: BusinessTypeOption;
  imageSrc: string;
  imageAlt: string;
}
