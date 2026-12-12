import React from 'react';
import { Search, SlidersHorizontal, X, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import ProductCard from '../product/ProductCard';

export default function ProductGrid() {
  const {
    categories,
    filteredProducts,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
  } = useStore();
  const visibleCategories = categories.filter((category) => category.slug !== 'more-products');

  // Sort logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
    if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
    if (sortBy === 'newest') return (b.created_at || '').localeCompare(a.created_at || '');
    return 0; // default order
  });

  return (
    <section id="products" className="py-16 bg-[#FFF8E7] border-b border-[#E8C97A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-1 text-xs font-bold uppercase tracking-widest text-[#E8C97A] mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Catalogue &amp; Tools</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-wide text-[#1A1A1A] font-serif block">
            Featured Products &amp; Equipment
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#5A5A5A] font-serif italic max-w-2xl mx-auto">
            Discover our extensive range of professional barber tools, tailoring shears, gardening tools, and high-performance repair spare parts.
          </p>
        </div>

        {/* Controls: Search & Category Pills & Sort */}
        <div className="space-y-4 mb-8">
          
          {/* Top Row: Search and Sort */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative w-full sm:max-w-md">
              <Search className="w-4 h-4 text-[#5A5A5A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search products by name, category, or features..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-[#E8C97A] focus:border-[#E8C97A] focus:ring-1 focus:ring-[#E8C97A] rounded-full pl-10 pr-9 py-2 text-xs text-[#1A1A1A] placeholder-[#5A5A5A] outline-none transition-all shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5A5A5A] hover:text-[#1A1A1A]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sort and Count */}
            <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end">
              <span className="text-xs text-[#5A5A5A]">
                Showing <strong className="text-[#1A1A1A]">{sortedProducts.length}</strong> items
              </span>

              <div className="flex items-center space-x-1.5 bg-white border border-[#E8C97A] rounded-full px-3 py-1.5 text-xs text-[#1A1A1A]">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#E8C97A]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-xs text-[#1A1A1A] outline-none cursor-pointer"
                >
                  <option value="default" className="bg-white text-[#1A1A1A]">Featured</option>
                  <option value="name-asc" className="bg-white text-[#1A1A1A]">Name: A to Z</option>
                  <option value="name-desc" className="bg-white text-[#1A1A1A]">Name: Z to A</option>
                  <option value="newest" className="bg-white text-[#1A1A1A]">Newest Additions</option>
                </select>
              </div>
            </div>
          </div>

          {/* Category Filter Pills (Horizontal Scroll) */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === 'all'
                  ? 'bg-gold-gradient text-black shadow-gold-glow-sm'
                  : 'bg-white text-[#1A1A1A] border border-[#E8C97A] hover:border-[#E8C97A] hover:text-[#1A1A1A]'
              }`}
            >
              All Products
            </button>

            {visibleCategories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    isSelected
                      ? 'bg-gold-gradient text-black shadow-gold-glow-sm'
                      : 'bg-white text-[#1A1A1A] border border-[#E8C97A] hover:border-[#E8C97A] hover:text-[#1A1A1A]'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-16 px-4 bg-white border border-dashed border-[#E8C97A] rounded-2xl max-w-lg mx-auto">
            <div className="w-12 h-12 rounded-full bg-[#FFF8E7] flex items-center justify-center mx-auto text-[#5A5A5A] mb-3">
              <Search className="w-6 h-6 text-[#5A5A5A]" />
            </div>
            <h3 className="text-base font-bold text-[#1A1A1A]">No products found</h3>
            <p className="mt-1 text-xs text-[#5A5A5A]">
              Try adjusting your search query or selecting a different category filter.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-1.5 rounded-full bg-[#FFD970] border border-[#E8C97A] text-black text-xs font-semibold hover:bg-[#FFD970] hover:text-black transition-all"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
