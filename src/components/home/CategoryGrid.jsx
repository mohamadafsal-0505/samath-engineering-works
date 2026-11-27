import React from 'react';
import { useStore } from '../../context/StoreContext';
import { Cog, Flower2, Package, Scissors, Wrench } from 'lucide-react';
import { getCategoryImageFallback } from '../../utils/catalogImages';

export default function CategoryGrid() {
  const { categories, selectedCategory, setSelectedCategory } = useStore();

  const handleSelect = (catId) => {
    setSelectedCategory(catId);
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="categories" className="py-12 bg-[#080808] border-b border-[#1c1c20]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-wide text-gold-gradient font-serif inline-block relative pb-2">
            Our Product Categories
            {/* Subtle gold underline accent */}
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-0.5 bg-gradient-to-r from-transparent via-[#F5B942] to-transparent" />
          </h2>
        </div>

        {/* 8 Categories Grid matching screenshot */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;

            return (
              <div
                key={cat.id}
                onClick={() => handleSelect(cat.id)}
                className={`group cursor-pointer rounded-xl p-3 flex flex-col items-center justify-between text-center transition-all duration-300 relative overflow-hidden ${
                  isSelected
                    ? 'bg-[#1a1a20] border-2 border-[#F5B942] shadow-gold-glow'
                    : 'bg-[#121214] border border-[#F5B942]/30 hover:border-[#F5B942] hover:bg-[#18181c] hover:shadow-gold-glow-sm hover:-translate-y-1'
                }`}
              >
                {/* Subtle card glow overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-amber-500/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Category Product Image or Icon */}
                <div className="w-full aspect-square rounded-lg overflow-hidden bg-black/60 flex items-center justify-center p-2 mb-2.5 relative border border-zinc-800/80 group-hover:border-amber-500/30 transition-colors">
                  {cat.slug === 'more-products' ? (
                    <div className="relative flex items-center justify-center w-full h-full text-[#F5B942]">
                      <Cog className="w-12 h-12 stroke-[1.5] animate-[spin_20s_linear_infinite]" />
                      <Wrench className="w-6 h-6 stroke-[2] absolute text-zinc-100" />
                    </div>
                  ) : cat.image ? (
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
                    <div className="flex items-center justify-center w-full h-full text-[#F5B942]">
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
                <span className="text-[12px] sm:text-[13px] font-semibold text-zinc-200 group-hover:text-[#F5B942] transition-colors leading-tight line-clamp-2">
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
