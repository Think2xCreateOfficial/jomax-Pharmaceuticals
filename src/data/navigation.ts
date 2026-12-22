export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export const PRIMARY_NAVIGATION: NavItem[] = [
  { label: 'Home', href: '#home', sectionId: 'home' },
  { label: 'About Us', href: '#about', sectionId: 'about' },
  { label: 'Products', href: '#products', sectionId: 'products' },
  {
    label: 'Business Solutions',
    href: '#wholesale-solutions',
    sectionId: 'wholesale-solutions',
  },
  { label: 'Contact Us', href: '#business-enquiry', sectionId: 'business-enquiry' },
];

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { label: 'Home', href: '#home', sectionId: 'home' },
  { label: 'About Us', href: '#about', sectionId: 'about' },
  { label: 'Products', href: '#products', sectionId: 'products' },
  { label: 'Categories', href: '#categories', sectionId: 'categories' },
  {
    label: 'Business Enquiry',
    href: '#business-enquiry',
    sectionId: 'business-enquiry',
  },
];
