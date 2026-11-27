import React from 'react';
import { X, MessageCircle, Phone, CheckCircle2, Tag, Shield } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { getProductEnquiryLink, openWhatsApp, DISPLAY_PHONE } from '../../utils/whatsapp';
import { getProductImageFallback } from '../../utils/catalogImages';

export default function ProductDetailModal() {
  const { activeProductModal, setActiveProductModal } = useStore();

  if (!activeProductModal) return null;

  const product = activeProductModal;

  const handleWhatsApp = () => {
    openWhatsApp(getProductEnquiryLink(product.name, product.category_name));
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      
      {/* Modal Dialog */}
      <div className="relative w-full max-w-3xl bg-[#121214] border border-[#F5B942]/50 rounded-2xl overflow-hidden shadow-2xl text-white">
        
        {/* Close Button */}
        <button
          onClick={() => setActiveProductModal(null)}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/70 hover:bg-[#F5B942] hover:text-black text-zinc-300 border border-zinc-700 flex items-center justify-center transition-colors"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Left: Product Image */}
          <div className="p-6 bg-black/60 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-[#222226] relative">
            <div className="w-full aspect-square rounded-xl overflow-hidden flex items-center justify-center">
              <img
                src={product.image || product.image_url || '/reference-full.jpg'}
                alt={product.name}
                className="w-full h-full object-contain filter drop-shadow-2xl"
                onError={(event) => {
                  if (event.currentTarget.dataset.fallbackApplied) return;
                  event.currentTarget.dataset.fallbackApplied = 'true';
                  event.currentTarget.src = getProductImageFallback(product);
                }}
              />
            </div>

            {/* Quality seal badge */}
            <div className="mt-4 flex items-center space-x-2 text-xs text-[#F5B942]">
              <Shield className="w-4 h-4" />
              <span className="font-semibold tracking-wider uppercase font-mono">100% Quality Inspected</span>
            </div>
          </div>

          {/* Right: Details & Enquiry */}
          <div className="p-6 flex flex-col justify-between">
            <div>
              {/* Category */}
              {product.category_name && (
                <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-[#F5B942]/15 border border-[#F5B942]/40 text-[#F5B942] text-xs font-semibold uppercase tracking-wider mb-2">
                  <Tag className="w-3 h-3" />
                  <span>{product.category_name}</span>
                </div>
              )}

              {/* Title */}
              <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                {product.name}
              </h2>

              {/* Price on Enquiry */}
              <div className="mt-3 flex items-center space-x-2">
                <span className="text-base font-extrabold text-[#F5B942] bg-[#F5B942]/10 border border-[#F5B942]/30 px-3 py-1 rounded-lg">
                  {product.price_text || 'Price on Enquiry'}
                </span>
              </div>

              {/* Description */}
              <div className="mt-4">
                <h4 className="text-xs uppercase tracking-wider font-semibold text-zinc-400">
                  Overview
                </h4>
                <p className="mt-1 text-sm text-zinc-300 leading-relaxed">
                  {product.description || product.short_description}
                </p>
              </div>

              {/* Features List */}
              {product.features && product.features.length > 0 && (
                <div className="mt-4">
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-zinc-400 mb-2">
                    Key Features &amp; Specifications
                  </h4>
                  <ul className="space-y-1.5">
                    {product.features.map((feat, i) => (
                      <li key={i} className="flex items-start space-x-2 text-xs text-zinc-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F5B942] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="mt-6 pt-4 border-t border-zinc-800 space-y-2.5">
              <button
                onClick={handleWhatsApp}
                className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm tracking-wide shadow-lg transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Enquire Price on WhatsApp</span>
              </button>

              <a
                href={`tel:${DISPLAY_PHONE}`}
                className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl border border-zinc-700 hover:border-[#F5B942] text-zinc-300 hover:text-[#F5B942] font-semibold text-xs tracking-wide transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#F5B942]" />
                <span>Call Directly: {DISPLAY_PHONE}</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
