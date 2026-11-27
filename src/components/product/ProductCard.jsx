import React from 'react';
import { MessageCircle, Eye, Tag } from 'lucide-react';
import { getProductEnquiryLink, openWhatsApp } from '../../utils/whatsapp';
import { useStore } from '../../context/StoreContext';
import { getProductImageFallback } from '../../utils/catalogImages';

export default function ProductCard({ product }) {
  const { setActiveProductModal } = useStore();

  return (
    <div
      onClick={() => setActiveProductModal(product)}
      className="group cursor-pointer bg-[#121214] border border-[#F5B942]/30 hover:border-[#F5B942] rounded-xl overflow-hidden transition-all duration-300 hover:shadow-gold-glow flex flex-col justify-between"
    >
      <div>
        {/* Product Image Container */}
        <div className="relative aspect-square w-full overflow-hidden bg-black/70 p-3 flex items-center justify-center">
          <img
            src={product.image || product.image_url || '/reference-full.jpg'}
            alt={product.name}
            className="w-full h-full object-contain filter group-hover:brightness-110 transition-transform duration-500"
            loading="lazy"
            onError={(event) => {
              if (event.currentTarget.dataset.fallbackApplied) return;
              event.currentTarget.dataset.fallbackApplied = 'true';
              event.currentTarget.src = getProductImageFallback(product);
            }}
          />

          {/* Category Pill Tag */}
          {product.category_name && (
            <div className="absolute top-2.5 left-2.5 bg-black/75 backdrop-blur-md border border-amber-500/40 text-[#F5B942] text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full flex items-center space-x-1">
              <Tag className="w-2.5 h-2.5" />
              <span>{product.category_name}</span>
            </div>
          )}

          {/* Quick View Hover Icon */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-[#F5B942] text-black font-bold text-xs shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform">
              <Eye className="w-3.5 h-3.5" />
              <span>Quick View</span>
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-3.5 sm:p-4">
          <h3 className="text-sm sm:text-base font-bold text-zinc-100 group-hover:text-[#F5B942] transition-colors line-clamp-2 leading-snug">
            {product.name}
          </h3>

          <p className="mt-1.5 text-xs text-zinc-400 line-clamp-2 leading-relaxed">
            {product.short_description || product.description}
          </p>

          {/* Price on Enquiry Badge */}
          <div className="mt-3 flex items-center justify-between">
            <span className="text-xs font-semibold text-[#F5B942] tracking-wide bg-[#F5B942]/10 px-2.5 py-1 rounded-md border border-[#F5B942]/30">
              {product.price_text || 'Price on Enquiry'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
