import { BUSINESS_TYPE_OPTIONS, ENQUIRY_TYPE_OPTIONS } from '@/types/enquiry.types';

export const siteConfig = {
  companyName: 'JOMAK PHARMACEUTICALS',
  displayName: 'JOMAK Pharmaceuticals',
  businessCategory: 'Pharmaceutical Products Wholesaler',
  tagline: 'Excellence in Healthcare',
  locationShort: 'Coimbatore, Tamil Nadu',
  contact: {
    person: 'V. Manigandan, B.Pharm.',
    designation: 'Sales Manager',
    phoneDisplay: '+91 84890 82417',
    phoneHref: 'tel:+918489082417',
    whatsappDigits: '918489082417',
    email: 'jomakpharmaceuticals@gmail.com',
    emailHref: 'mailto:jomakpharmaceuticals@gmail.com',
    websiteDisplay: 'jomakpharmaceuticals.com',
    websiteUrl: 'https://jomakpharmaceuticals.com',
    addressLines: [
      'No.17, Lakshmi Nagar Phase 3,',
      'KN Palayam,',
      'Coimbatore – 641017,',
      'Tamil Nadu, India.',
    ],
    addressSingleLine:
      'No.17, Lakshmi Nagar Phase 3, KN Palayam, Coimbatore – 641017, Tamil Nadu, India.',
  },
  features: {
    /**
     * WhatsApp B2B enquiry channel confirmed for +91 84890 82417.
     */
    enableWhatsAppEnquiry: true,
  },
  businessTypeOptions: BUSINESS_TYPE_OPTIONS,
  enquiryTypeOptions: ENQUIRY_TYPE_OPTIONS,
  disclaimers: {
    medicalInfo:
      'Product listings and composition summaries are provided strictly for B2B pharmaceutical trade and corporate reference. This information is not medical advice, does not provide dosage or treatment guidance, and requires qualified review prior to public regulatory or clinical use.',
  },
} as const;
