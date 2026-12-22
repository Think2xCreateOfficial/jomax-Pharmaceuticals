import { LandingInteractionProvider } from '@/components/providers/LandingInteractionProvider';
import { SectionErrorBoundary } from '@/components/ui/SectionErrorBoundary';
import { Header } from '@/components/layout/Header';
import { HeroSection } from '@/components/sections/home/HeroSection';
import { QuickEnquirySection } from '@/components/sections/home/QuickEnquirySection';
import { ProductCategories } from '@/components/sections/home/ProductCategories';
import { ProductPortfolio } from '@/components/sections/home/ProductPortfolio';
import { FeaturedProducts } from '@/components/sections/home/FeaturedProducts';
import { AboutSection } from '@/components/sections/home/AboutSection';
import { WholesaleSolutions } from '@/components/sections/home/WholesaleSolutions';
import { BusinessValues } from '@/components/sections/home/BusinessValues';
import { FAQSection } from '@/components/sections/home/FAQSection';
import { ContactSection } from '@/components/sections/home/ContactSection';
import { PreFooterCTASection } from '@/components/sections/home/PreFooterCTASection';
import { Footer } from '@/components/layout/Footer';
import { ProductDetailsModal } from '@/components/products/ProductDetailsModal';

export default function HomePage() {
  return (
    <LandingInteractionProvider>
      {/* Section 01: Corporate Header */}
      <Header />

      <main className="flex-1">
        {/* Section 02: Hero Section */}
        <HeroSection />

        {/* Section 03: Quick Business Enquiry */}
        <SectionErrorBoundary sectionTitle="Quick Business Enquiry">
          <QuickEnquirySection />
        </SectionErrorBoundary>

        {/* Section 04: Product Categories */}
        <ProductCategories />

        {/* Section 05: Pharmaceutical Product Portfolio */}
        <SectionErrorBoundary sectionTitle="Pharmaceutical Product Portfolio">
          <ProductPortfolio />
        </SectionErrorBoundary>

        {/* Section 06: Featured Product Range Banners */}
        <FeaturedProducts />

        {/* Section 07: About JOMAK Pharmaceuticals */}
        <AboutSection />

        {/* Section 08: Wholesale Business Solutions */}
        <WholesaleSolutions />

        {/* Section 09: Professional Business Values */}
        <BusinessValues />

        {/* Section 10: Contact & Detailed Business Enquiry */}
        <SectionErrorBoundary sectionTitle="Business Enquiry Form">
          <ContactSection />
        </SectionErrorBoundary>

        {/* Section 11: Frequently Asked Questions */}
        <FAQSection />

        {/* Section 12: Pre-Footer Call To Action */}
        <PreFooterCTASection />
      </main>

      {/* Corporate Footer */}
      <Footer />

      {/* Accessible Product Details Modal */}
      <SectionErrorBoundary sectionTitle="Product Details Modal">
        <ProductDetailsModal />
      </SectionErrorBoundary>
    </LandingInteractionProvider>
  );
}
