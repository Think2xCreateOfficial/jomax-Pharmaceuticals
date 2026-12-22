export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What type of business is JOMAK Pharmaceuticals?',
    answer:
      'JOMAK Pharmaceuticals is a pharmaceutical products wholesaler based in Coimbatore, Tamil Nadu.',
  },
  {
    id: 'faq-2',
    question: 'What product categories are showcased?',
    answer:
      'Our listed product portfolio includes gastrointestinal formulations, nutritional products and pain management formulations.',
  },
  {
    id: 'faq-3',
    question: 'How can pharmacies contact JOMAK Pharmaceuticals?',
    answer:
      'Pharmacy and healthcare business representatives can contact our sales team through the contact details or professional enquiry form.',
  },
  {
    id: 'faq-4',
    question: 'Can I view product composition information?',
    answer:
      'Yes. Open the relevant product details from the product catalogue.',
  },
  {
    id: 'faq-5',
    question: 'Can customers purchase medicines directly through this website?',
    answer:
      'No. This website provides corporate and product portfolio information and professional business enquiry options.',
  },
  {
    id: 'faq-6',
    question: 'Where is JOMAK Pharmaceuticals located?',
    answer: 'No.17, Lakshmi Nagar Phase 3, KN Palayam, Coimbatore – 641017.',
  },
];
