import React from 'react';
import TopBar from './components/common/TopBar';
import Navbar from './components/common/Navbar';
import HeroBanner from './components/home/HeroBanner';
import CategoryGrid from './components/home/CategoryGrid';
import ServicesSection from './components/home/ServicesSection';
import WhyChooseUs from './components/home/WhyChooseUs';
import ProductGrid from './components/home/ProductGrid';
import ContactSection from './components/contact/ContactSection';
import Footer from './components/common/Footer';
import WhatsAppButton from './components/common/WhatsAppButton';
import ProductDetailModal from './components/product/ProductDetailModal';
import AdminLoginModal from './components/admin/AdminLoginModal';
import AdminDashboard from './components/admin/AdminDashboard';

export default function App() {
  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col font-sans selection:bg-[#F5B942] selection:text-black">
      {/* 1. Top Information Bar */}
      <TopBar />

      {/* 2. Sticky Header / Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* 3. Hero Section with Carousel & Glowing Gold Wave */}
        <HeroBanner />

        {/* 4. Product Categories (8 cards matching screenshot) */}
        <CategoryGrid />

        {/* 5. Services Section (Scissor Sharpening, Mixer Repair, Gas Stove Repair, Quality Service) */}
        <ServicesSection />

        {/* 6. Why Choose SAMATH ENGINEERING WORKS & WhatsApp QR Banner */}
        <WhyChooseUs />

        <section
          aria-label="Product photo information"
          className="overflow-hidden border-y border-[#F5B942]/20 bg-[#121214]"
        >
          <div className="product-marquee flex w-max items-center py-3.5 sm:py-4">
            <div className="product-marquee__group">
              <p className="whitespace-nowrap text-xs font-semibold tracking-wide text-[#F5B942] sm:text-sm">
                All THE PRODUCTS ARE PHOTOGRAPHED AT OUR SHOP
              </p>
            </div>
            <div className="product-marquee__group" aria-hidden="true">
              <p className="whitespace-nowrap text-xs font-semibold tracking-wide text-[#F5B942] sm:text-sm">
                All THE PRODUCTS ARE PHOTOGRAPHED AT OUT SHOP
              </p>
            </div>
          </div>
        </section>

        {/* 7. Full Product Catalogue with Search, Filter, Sort */}
        <ProductGrid />

        {/* 8. Contact & Workshop Information */}
        <ContactSection />
      </main>

      {/* 9. Footer matching screenshot */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <WhatsAppButton />

      {/* Modals & Overlays */}
      <ProductDetailModal />
      <AdminLoginModal />
      <AdminDashboard />
    </div>
  );
}
