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

  // Sort logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
    if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
    if (sortBy === 'newest') return (b.created_at || '').localeCompare(a.created_at || '');
    return 0; // default order
  });

  return (
    <section id="products" className="py-16 bg-[#080808] border-b border-[#1c1c20]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-1 text-xs font-bold uppercase tracking-widest text-[#F5B942] mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Catalogue &amp; Tools</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-wide text-gold-gradient font-serif block">
            Featured Products &amp; Equipment
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-zinc-400 font-serif italic max-w-2xl mx-auto">
            Discover our extensive range of professional barber tools, tailoring shears, gardening tools, and high-performance repair spare parts.
          </p>
        </div>

        {/* Controls: Search & Category Pills & Sort */}
        <div className="space-y-4 mb-8">
          
          {/* Top Row: Search and Sort */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative w-full sm:max-w-md">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search products by name, category, or features..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#121214] border border-zinc-700 focus:border-[#F5B942] focus:ring-1 focus:ring-[#F5B942] rounded-full pl-10 pr-9 py-2 text-xs text-white placeholder-zinc-500 outline-none transition-all shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sort and Count */}
            <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end">
              <span className="text-xs text-zinc-400">
                Showing <strong className="text-[#F5B942]">{sortedProducts.length}</strong> items
              </span>

              <div className="flex items-center space-x-1.5 bg-[#121214] border border-zinc-700 rounded-full px-3 py-1.5 text-xs text-zinc-300">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#F5B942]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-xs text-zinc-200 outline-none cursor-pointer"
                >
                  <option value="default" className="bg-[#121214] text-white">Featured</option>
                  <option value="name-asc" className="bg-[#121214] text-white">Name: A to Z</option>
                  <option value="name-desc" className="bg-[#121214] text-white">Name: Z to A</option>
                  <option value="newest" className="bg-[#121214] text-white">Newest Additions</option>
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
                  : 'bg-[#121214] text-zinc-300 border border-zinc-800 hover:border-[#F5B942]/60 hover:text-white'
              }`}
            >
              All Products
            </button>

            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    isSelected
                      ? 'bg-gold-gradient text-black shadow-gold-glow-sm'
                      : 'bg-[#121214] text-zinc-300 border border-zinc-800 hover:border-[#F5B942]/60 hover:text-white'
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
          <div className="text-center py-16 px-4 bg-[#121214] border border-dashed border-zinc-800 rounded-2xl max-w-lg mx-auto">
            <div className="w-12 h-12 rounded-full bg-zinc-800/80 flex items-center justify-center mx-auto text-zinc-400 mb-3">
              <Search className="w-6 h-6 text-zinc-500" />
            </div>
            <h3 className="text-base font-bold text-white">No products found</h3>
            <p className="mt-1 text-xs text-zinc-400">
              Try adjusting your search query or selecting a different category filter.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-1.5 rounded-full bg-[#F5B942]/20 border border-[#F5B942]/40 text-[#F5B942] text-xs font-semibold hover:bg-[#F5B942] hover:text-black transition-all"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
