import React, { useState } from 'react';
import {
  Menu,
  X,
  ChevronDown,
  MessageCircle,
  Home,
  Scissors,
  Wrench,
  Info,
  PhoneCall,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { getWhatsAppLink, openWhatsApp } from '../../utils/whatsapp';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  const { categories, services, setSelectedCategory } = useStore();
  const visibleCategories = categories.filter((category) => category.slug !== 'more-products');

  const handleCategoryClick = (catId) => {
    setSelectedCategory(catId);
    setProductsDropdownOpen(false);
    setMobileMenuOpen(false);
    const element = document.getElementById('products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    setProductsDropdownOpen(false);
    setServicesDropdownOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B0B0B]/95 backdrop-blur-md border-b border-[#E8C97A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo */}
          <div
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex min-w-0 items-center space-x-2 sm:space-x-3 cursor-pointer group select-none"
          >
            {/* Brand emblem */}
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center rounded-lg overflow-hidden bg-black">
              <img
                src="/samath-logo.png"
                alt="SAMATH Logo"
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Brand Typography */}
            <div className="flex min-w-0 flex-col">
              <span className="max-w-[120px] sm:max-w-[190px] lg:max-w-none truncate text-sm sm:text-xl lg:text-2xl font-black tracking-[0.08em] sm:tracking-widest text-gold-gradient font-serif leading-none">
                SAMATH SALON COSMETICS &
              </span>
              <span className="max-w-[120px] sm:max-w-[190px] lg:max-w-none truncate text-[8px] sm:text-[10px] lg:text-xs font-bold tracking-[0.12em] sm:tracking-[0.2em] text-[#E8C97A] uppercase leading-tight mt-0.5">
                ENGINEERING WORKS
              </span>
              <span className="hidden sm:block text-[9px] sm:text-[10px] font-serif italic text-zinc-400 tracking-wider">
                Precision. Quality. Reliability.
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {/* Home (Active Pill Button matching screenshot) */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center space-x-1.5 px-4 py-1.5 rounded-full bg-gold-gradient text-black font-semibold text-xs tracking-wide shadow-gold-glow-sm hover:brightness-105 transition-all"
            >
              <Home className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Home</span>
            </button>

            {/* Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setProductsDropdownOpen(true)}
              onMouseLeave={() => setProductsDropdownOpen(false)}
            >
              <button
                onClick={() => scrollToSection('products')}
                className="flex items-center space-x-1 px-3 py-2 text-xs font-medium text-white hover:text-[#E8C97A] transition-colors"
              >
                <span>Products</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#E8C97A] group-hover:text-[#E8C97A]" />
              </button>

              {productsDropdownOpen && (
                <div className="absolute top-full left-0 w-64 bg-[#0B0B0B] border border-[#E8C97A] rounded-xl shadow-2xl p-2 py-3 z-50 backdrop-blur-md animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 px-3 pb-2 border-b border-zinc-800">
                    Product Categories
                  </div>
                  <div className="mt-1 space-y-0.5 max-h-72 overflow-y-auto">
                    <button
                      onClick={() => handleCategoryClick('all')}
                      className="w-full text-left px-3 py-1.5 text-xs rounded-lg text-white hover:bg-[#E8C97A]/15 hover:text-[#E8C97A] transition-colors"
                    >
                      All Products
                    </button>
                    {visibleCategories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => handleCategoryClick(cat.id)}
                        className="w-full text-left px-3 py-1.5 text-xs rounded-lg text-white hover:bg-[#E8C97A]/15 hover:text-[#E8C97A] transition-colors flex items-center justify-between"
                      >
                        <span>{cat.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button
                onClick={() => scrollToSection('services')}
                className="flex items-center space-x-1 px-3 py-2 text-xs font-medium text-white hover:text-[#E8C97A] transition-colors"
              >
                <span>Services</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#E8C97A]" />
              </button>

              {servicesDropdownOpen && (
                <div className="absolute top-full left-0 w-64 bg-[#0B0B0B] border border-[#E8C97A] rounded-xl shadow-2xl p-2 py-3 z-50 backdrop-blur-md animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 px-3 pb-2 border-b border-zinc-800">
                    Precision Repair &amp; Service
                  </div>
                  <div className="mt-1 space-y-0.5">
                    {services.map((srv) => (
                      <button
                        key={srv.id}
                        onClick={() => scrollToSection('services')}
                        className="w-full text-left px-3 py-1.5 text-xs rounded-lg text-white hover:bg-[#E8C97A]/15 hover:text-[#E8C97A] transition-colors"
                      >
                        {srv.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* About Us */}
            <button
              onClick={() => scrollToSection('why-choose-us')}
              className="px-3 py-2 text-xs font-medium text-white hover:text-[#E8C97A] transition-colors"
            >
              About Us
            </button>

            {/* Contact */}
            <button
              onClick={() => scrollToSection('contact')}
              className="px-3 py-2 text-xs font-medium text-white hover:text-[#E8C97A] transition-colors"
            >
              Contact
            </button>

            {/* WhatsApp Header Pill Button matching screenshot */}
            <button
              onClick={() => openWhatsApp(getWhatsAppLink('Hello SAMATH ENGINEERING WORKS, I would like to enquire about your products and repair services.'))}
              className="ml-3 flex items-center space-x-2 px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-medium text-xs tracking-wide shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Chat on WhatsApp</span>
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={() => openWhatsApp(getWhatsAppLink('Hello SAMATH ENGINEERING WORKS, I would like to enquire.'))}
              className="p-2 rounded-full bg-[#25D366] text-white"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#E8C97A] hover:text-white hover:bg-[#0B0B0B] border border-[#E8C97A]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B0B0B] border-b border-[#E8C97A] px-4 pt-3 pb-6 space-y-3">
          <button
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setMobileMenuOpen(false);
            }}
            className="flex items-center space-x-3 w-full px-3 py-2.5 rounded-lg bg-[#FFD970] text-black font-semibold text-sm"
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </button>

          <button
            onClick={() => scrollToSection('products')}
            className="flex items-center space-x-3 w-full px-3 py-2 text-white hover:text-[#E8C97A] text-sm"
          >
            <Scissors className="w-4 h-4 text-[#E8C97A]" />
            <span>Products</span>
          </button>

          <button
            onClick={() => scrollToSection('services')}
            className="flex items-center space-x-3 w-full px-3 py-2 text-white hover:text-[#E8C97A] text-sm"
          >
            <Wrench className="w-4 h-4 text-[#E8C97A]" />
            <span>Services</span>
          </button>

          <button
            onClick={() => scrollToSection('why-choose-us')}
            className="flex items-center space-x-3 w-full px-3 py-2 text-white hover:text-[#E8C97A] text-sm"
          >
            <Info className="w-4 h-4 text-[#E8C97A]" />
            <span>Why Choose Us</span>
          </button>

          <button
            onClick={() => scrollToSection('contact')}
            className="flex items-center space-x-3 w-full px-3 py-2 text-white hover:text-[#E8C97A] text-sm"
          >
            <PhoneCall className="w-4 h-4 text-[#E8C97A]" />
            <span>Contact Information</span>
          </button>

          <div className="pt-2">
            <button
              onClick={() => openWhatsApp(getWhatsAppLink('Hello SAMATH ENGINEERING WORKS, I would like to enquire.'))}
              className="w-full flex items-center justify-center space-x-2 py-3 rounded-full bg-[#25D366] text-white font-medium text-sm shadow-lg"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>Chat on WhatsApp (+91 9047615098)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
