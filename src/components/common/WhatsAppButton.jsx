import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { getWhatsAppLink, openWhatsApp, DISPLAY_PHONE } from '../../utils/whatsapp';

export default function WhatsAppButton() {
  const [tooltipVisible, setTooltipVisible] = useState(true);

  const handleClick = () => {
    openWhatsApp(getWhatsAppLink('Hello SAMATH ENGINEERING WORKS, I would like to enquire about your products and services.'));
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Tooltip speech bubble */}
      {tooltipVisible && (
        <div className="mb-2 bg-[#121214] border border-[#25D366]/40 text-white text-xs px-3 py-1.5 rounded-xl shadow-xl flex items-center space-x-2 animate-bounce">
          <span className="font-medium text-emerald-400">Chat with us on WhatsApp!</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setTooltipVisible(false);
            }}
            className="text-zinc-400 hover:text-white"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={handleClick}
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-2xl transition-all duration-300 group relative"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute -inset-1 rounded-full bg-[#25D366]/40 animate-ping pointer-events-none" />
        <MessageCircle className="w-7 h-7 fill-white stroke-none relative z-10" />
      </button>
    </div>
  );
}
