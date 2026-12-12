import React from 'react';
import { useStore } from '../../context/StoreContext';
import { Flower2, Package, Scissors } from 'lucide-react';
import { getCategoryImageFallback } from '../../utils/catalogImages';

export default function CategoryGrid() {
  const { categories, selectedCategory, setSelectedCategory } = useStore();
  const visibleCategories = categories.filter((category) => category.slug !== 'more-products');

  const handleSelect = (catId) => {
    setSelectedCategory(catId);
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="categories" className="py-12 bg-[#FFF8E7] border-b border-[#E8C97A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-wide text-[#1A1A1A] font-serif inline-block relative pb-2">
            Our Product Categories
            {/* Subtle gold underline accent */}
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-0.5 bg-gradient-to-r from-transparent via-[#E8C97A] to-transparent" />
          </h2>
        </div>

        {/* 8 Categories Grid matching screenshot */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4">
          {visibleCategories.map((cat) => {
            const isSelected = selectedCategory === cat.id;

            return (
              <div
                key={cat.id}
                onClick={() => handleSelect(cat.id)}
                className={`group cursor-pointer rounded-xl p-3 flex flex-col items-center justify-between text-center transition-all duration-300 relative overflow-hidden ${
                  isSelected
                    ? 'bg-white border-2 border-[#E8C97A] shadow-gold-glow'
                    : 'bg-white border border-[#E8C97A] hover:border-[#E8C97A] hover:bg-white hover:shadow-gold-glow-sm hover:-translate-y-1'
                }`}
              >
                {/* Subtle card glow overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#E8C97A]/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Category Product Image or Icon */}
                <div className="w-full aspect-square rounded-lg overflow-hidden bg-[#FFF8E7] flex items-center justify-center p-2 mb-2.5 relative border border-[#E8C97A] group-hover:border-[#E8C97A] transition-colors">
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-contain filter group-hover:brightness-110 transition-all duration-300"
                      loading="lazy"
                      onError={(event) => {
                        if (event.currentTarget.dataset.fallbackApplied) return;
                        event.currentTarget.dataset.fallbackApplied = 'true';
                        event.currentTarget.src = getCategoryImageFallback(cat);
                      }}
                    />
                  ) : (
                    <div className="flex items-center justify-center w-full h-full text-[#E8C97A]">
                      {cat.slug === 'flower-scissors' ? (
                        <Flower2 className="w-12 h-12 stroke-[1.5]" />
                      ) : cat.slug === 'trimmers' ? (
                        <Scissors className="w-12 h-12 stroke-[1.5]" />
                      ) : (
                        <Package className="w-12 h-12 stroke-[1.5]" />
                      )}
                    </div>
                  )}
                </div>

                {/* Category Title */}
                <span className="text-[12px] sm:text-[13px] font-semibold text-[#1A1A1A] group-hover:text-[#E8C97A] transition-colors leading-tight line-clamp-2">
                  {cat.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
