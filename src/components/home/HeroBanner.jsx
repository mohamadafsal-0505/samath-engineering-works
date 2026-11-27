import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ShoppingCart, Wrench } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function HeroBanner() {
  const { banners } = useStore();
  const [currentSlide, setCurrentSlide] = useState(0);

  const activeBanners = banners.filter((b) => b.is_active !== false);
  const slideCount = activeBanners.length || 1;

  useEffect(() => {
    if (slideCount <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideCount);
    }, 6500);
    return () => clearInterval(timer);
  }, [slideCount]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slideCount);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const currentBanner = activeBanners[currentSlide] || {
    title: 'Professional Tools & Repair Solutions.',
    subtitle: 'Your Trusted Partner for',
    tagline: 'Salon Products • Scissor Sharpening • Repair Services',
    image: '/reference-full.jpg',
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#080808] min-h-[500px] lg:min-h-[560px] flex items-center">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-900/20 via-black to-[#080808] pointer-events-none" />

      {/* Hero Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Heading and CTAs */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            
            {/* Subtitle / Pre-headline */}
            <div className="inline-block">
              <span className="text-xl sm:text-2xl md:text-3xl font-medium tracking-wide text-zinc-100 font-sans">
                {currentBanner.subtitle || 'Your Trusted Partner for'}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold leading-tight tracking-tight">
              <span className="text-gold-gradient drop-shadow-sm font-sans block">
                {currentBanner.title || 'Professional Tools & Repair Solutions.'}
              </span>
            </h1>

            {/* Sub-tagline with bullets matching screenshot */}
            <p className="text-sm sm:text-base md:text-lg font-serif italic text-zinc-300 tracking-wide font-normal">
              {currentBanner.tagline || 'Salon Products • Scissor Sharpening • Repair Services'}
            </p>

            {/* Buttons Row */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              {/* Explore Products (Solid Gold Pill) */}
              <button
                onClick={() => scrollToSection('products')}
                className="flex items-center space-x-2.5 px-6 sm:px-7 py-3 rounded-full bg-gold-gradient text-black font-bold text-sm tracking-wide shadow-gold-glow hover:shadow-gold-glow-lg hover:brightness-105 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                <ShoppingCart className="w-4 h-4 stroke-[2.5]" />
                <span>Explore Products</span>
                <span className="text-base font-bold">→</span>
              </button>

              {/* Our Services (Outlined Gold Pill) */}
              <button
                onClick={() => scrollToSection('services')}
                className="flex items-center space-x-2.5 px-6 sm:px-7 py-3 rounded-full border-2 border-[#F5B942] text-[#F5B942] hover:bg-[#F5B942]/10 font-bold text-sm tracking-wide backdrop-blur-sm transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <Wrench className="w-4 h-4 stroke-[2.5]" />
                <span>Our Services</span>
              </button>
            </div>
          </div>

          {/* Right Column: Hero Showcase Imagery matching screenshot */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end relative">
            <div className="relative w-full max-w-lg lg:max-w-none group">
              {/* Golden Ambient Glow behind image */}
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-500/20 to-yellow-600/20 rounded-2xl blur-xl opacity-75 group-hover:opacity-100 transition duration-500 pointer-events-none" />

              {/* Showcase Image Container */}
              <div className="relative rounded-2xl overflow-hidden border border-[#F5B942]/30 shadow-2xl bg-black/80 aspect-[16/10] sm:aspect-[16/9]">
                <img
                  src={currentBanner.image || '/reference-full.jpg'}
                  alt="SAMATH Engineering Works Tools & Equipment Showcase"
                  className="w-full h-full object-cover object-center transition duration-700"
                  onError={(e) => {
                    e.currentTarget.src = '/reference-full.jpg';
                  }}
                />

                {/* Subtle dark gradient overlay on image */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                
                {/* Floating badge */}
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-zinc-300 backdrop-blur-md bg-black/60 px-3.5 py-1.5 rounded-lg border border-amber-500/30">
                  <span className="font-semibold text-[#F5B942]">Authentic Tools &amp; Spare Parts</span>
                  <span className="text-zinc-400 font-mono">Precision Sharpening</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Carousel Dots */}
        {slideCount > 1 && (
          <div className="flex items-center justify-center space-x-2 pt-8">
            {activeBanners.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`transition-all duration-300 rounded-full ${
                  currentSlide === idx
                    ? 'w-7 h-2 bg-[#F5B942] shadow-gold-glow-sm'
                    : 'w-2 h-2 bg-zinc-600 hover:bg-zinc-400'
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Slider Left Arrow */}
      {slideCount > 1 && (
        <button
          onClick={prevSlide}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-amber-500/40 bg-black/60 hover:bg-[#F5B942] hover:text-black text-[#F5B942] flex items-center justify-center transition-all duration-200 z-20 backdrop-blur-sm"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      )}

      {/* Slider Right Arrow */}
      {slideCount > 1 && (
        <button
          onClick={nextSlide}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-amber-500/40 bg-black/60 hover:bg-[#F5B942] hover:text-black text-[#F5B942] flex items-center justify-center transition-all duration-200 z-20 backdrop-blur-sm"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      )}

      {/* Gold Wave Decoration at the Bottom matching the screenshot! */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none z-10">
        <svg
          viewBox="0 0 1440 85"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-8 sm:h-12 md:h-16 lg:h-20 preserve-3d"
        >
          <defs>
            <linearGradient id="waveGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#8F610E" stop-opacity="0.8" />
              <stop offset="25%" stop-color="#F5B942" stop-opacity="0.95" />
              <stop offset="60%" stop-color="#D69B27" stop-opacity="0.9" />
              <stop offset="100%" stop-color="#A16207" stop-opacity="0.85" />
            </linearGradient>
            <linearGradient id="waveBackdrop" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#080808" stop-opacity="0" />
              <stop offset="100%" stop-color="#080808" stop-opacity="1" />
            </linearGradient>
          </defs>
          {/* Subtle underglow */}
          <path
            d="M0,45 C280,75 520,10 820,40 C1100,68 1320,20 1440,35 L1440,85 L0,85 Z"
            fill="url(#waveBackdrop)"
          />
          {/* Metallic Gold Curved Ribbon */}
          <path
            d="M0,35 C320,65 580,5 880,38 C1160,65 1340,15 1440,28 L1440,33 C1340,20 1160,70 880,43 C580,10 320,70 0,40 Z"
            fill="url(#waveGold)"
            filter="drop-shadow(0 0 8px rgba(245, 185, 66, 0.5))"
          />
        </svg>
      </div>
    </section>
  );
}
