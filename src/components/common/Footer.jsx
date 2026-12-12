import React from 'react';
import { Facebook, Instagram, Phone, MapPin, MessageCircle, Heart } from 'lucide-react';
import { DISPLAY_PHONE, BUSINESS_NAME, BUSINESS_LOCATION, openWhatsApp, getWhatsAppLink } from '../../utils/whatsapp';
import { useStore } from '../../context/StoreContext';

export default function Footer() {
  const { categories, setSelectedCategory } = useStore();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCategoryClick = (catId) => {
    setSelectedCategory(catId);
    scrollTo('products');
  };

  return (
    <footer className="bg-[#0B0B0B] text-white border-t border-[#E8C97A] text-xs">
      
      {/* Upper Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-3">
              <img src="/samath-logo.png" alt="SAMATH Logo" className="w-12 h-12 object-contain rounded-lg shrink-0" />
              <div>
                <span className="text-lg font-black tracking-widest text-gold-gradient font-serif block leading-none">
                  SAMATH SALON COSMETICS &
                </span>
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#E8C97A] uppercase block mt-0.5">
                  ENGINEERING WORKS
                </span>
              </div>
            </div>

            <p className="text-xs text-white leading-relaxed max-w-sm">
              Your Trusted Partner for Professional Tools &amp; Repair Solutions. Precision scissor sharpening, salon equipment, mixer grinder rewinding, and safe gas stove servicing.
            </p>

            <div className="pt-2">
              <button
                onClick={() => openWhatsApp(getWhatsAppLink('Hello SAMATH ENGINEERING WORKS, I would like to enquire.'))}
                className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all text-xs font-semibold"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-current" />
                <span>+91 {DISPLAY_PHONE}</span>
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs uppercase tracking-wider font-bold text-white border-b border-[#E8C97A] pb-1.5">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-[#E8C97A] hover:text-white transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('products')} className="text-[#E8C97A] hover:text-white transition-colors">
                  Product Catalogue
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('services')} className="text-[#E8C97A] hover:text-white transition-colors">
                  Repair Services
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('why-choose-us')} className="text-[#E8C97A] hover:text-white transition-colors">
                  Why Choose Us
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('contact')} className="text-[#E8C97A] hover:text-white transition-colors">
                  Contact &amp; Location
                </button>
              </li>
            </ul>
          </div>

          {/* Categories Col */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-wider font-bold text-white border-b border-[#E8C97A] pb-1.5">
              Categories
            </h4>
            <ul className="space-y-2">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => handleCategoryClick(cat.id)}
                    className="text-[#E8C97A] hover:text-white transition-colors text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-wider font-bold text-white border-b border-[#E8C97A] pb-1.5">
              Store Location
            </h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#E8C97A] shrink-0 mt-0.5" />
                <span className="text-white">
                  {BUSINESS_NAME} Kailashanadhar Koil - South Side - 621 704
                </span>
              </div>
              <div className="flex items-start space-x-2">
                <Phone className="w-4 h-4 text-[#E8C97A] shrink-0 mt-0.5" />
                <span className="text-white font-mono">
                  +91 {DISPLAY_PHONE}
                </span>
              </div>
              <p className="text-white pt-1 text-[11px]">
                Authorized sharpening center for salon tools, tailors, and repair workshops.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar matching screenshot exactly! */}
      <div className="border-t border-[#E8C97A] bg-[#0B0B0B] py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          
          {/* Left: Brand Name in Gold */}
          <div className="font-extrabold tracking-wider text-[#E8C97A] font-serif uppercase">
            SAMATH ENGINEERING WORKS
          </div>

          {/* Center: Copyright matching screenshot */}
          <div className="text-white text-center text-[11px]">
            © 2025 SAMATH ENGINEERING WORKS. All Rights Reserved.
          </div>

          {/* Right: Follow Us with Social Icons matching screenshot */}
          <div className="flex items-center space-x-3 text-white">
            <span className="text-white text-[11px] font-medium">Follow Us:</span>
            
            <a
              href="https://www.facebook.com/share/1JycfWwmk7/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E8C97A] hover:text-white transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>

            <a
              href="https://www.instagram.com/samathsaloncosmetics/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E8C97A] hover:text-white transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>

        </div>
      </div>

    </footer>
  );
}
