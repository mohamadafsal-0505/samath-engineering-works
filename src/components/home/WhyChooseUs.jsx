import React from 'react';
import { Gem, Cog, Handshake, Headphones, MessageCircle, Phone } from 'lucide-react';
import { openWhatsApp, getWhatsAppLink, DISPLAY_PHONE } from '../../utils/whatsapp';

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Gem className="w-8 h-8 text-[#F5B942]" />,
      title: 'Premium Quality Products',
      subtitle: 'Forged materials & precision craft',
    },
    {
      icon: <Cog className="w-8 h-8 text-[#F5B942]" />,
      title: 'Expert Repair Services',
      subtitle: 'Decades of industrial experience',
    },
    {
      icon: <Handshake className="w-8 h-8 text-[#F5B942]" />,
      title: 'Competitive Enquiry Prices',
      subtitle: 'Fair, enquiry-based pricing',
    },
    {
      icon: <Headphones className="w-8 h-8 text-[#F5B942]" />,
      title: 'Friendly Support',
      subtitle: 'Instant WhatsApp assistance',
    },
  ];

  const waLink = getWhatsAppLink('Hello SAMATH ENGINEERING WORKS, I would like to enquire about your products and services.');
  // High-contrast clean QR code API pointing to the exact WhatsApp link
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(waLink)}&color=000000&bgcolor=FFFFFF`;

  return (
    <section id="why-choose-us" className="py-14 bg-[#080808] border-b border-[#1c1c20]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading matching screenshot */}
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-wide text-gold-gradient font-serif inline-block relative pb-2">
            Why Choose SAMATH ENGINEERING WORKS?
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-28 h-0.5 bg-gradient-to-r from-transparent via-[#F5B942] to-transparent" />
          </h2>
        </div>

        {/* Feature Row + WhatsApp Contact Card Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Left / Middle: 4 Horizontal Features */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 sm:p-6 rounded-2xl bg-[#121214] border border-[#F5B942]/30 shadow-lg">
            {features.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center sm:items-start text-center sm:text-left space-y-2.5 p-2 group"
              >
                <div className="p-2.5 rounded-xl bg-black/60 border border-amber-500/20 group-hover:border-[#F5B942] transition-all duration-300">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-[#F5B942] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-zinc-400 mt-0.5 hidden sm:block">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Golden For Enquiries & Orders Banner matching screenshot */}
          <div className="lg:col-span-4">
            <div
              onClick={() => openWhatsApp(waLink)}
              className="cursor-pointer group relative overflow-hidden rounded-2xl bg-gold-gradient p-5 sm:p-6 shadow-gold-glow hover:shadow-gold-glow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Decorative background swirl */}
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-xl pointer-events-none" />

              <div className="flex items-center justify-between gap-4">
                
                {/* Left side text and phone */}
                <div className="flex-1 text-black">
                  <span className="text-xs uppercase font-extrabold tracking-wider text-black/80 block">
                    For Enquiries &amp; Orders
                  </span>
                  
                  <div className="flex items-center space-x-2 mt-1">
                    <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 fill-black stroke-black shrink-0" />
                    <span className="text-2xl sm:text-3xl font-black tracking-tight text-black font-sans leading-none">
                      {DISPLAY_PHONE}
                    </span>
                  </div>

                  <div className="mt-3 inline-flex items-center space-x-1 text-xs font-bold text-black group-hover:translate-x-1 transition-transform">
                    <span>Click to Chat on WhatsApp</span>
                    <span className="text-sm font-black">→</span>
                  </div>
                </div>

                {/* Right side: QR Code Box */}
                <div className="shrink-0 bg-white p-2 rounded-xl shadow-md border border-black/10 transition-transform duration-300">
                  <img
                    src={qrCodeUrl}
                    alt="WhatsApp QR Code"
                    className="w-16 h-16 sm:w-20 sm:h-20 object-contain"
                  />
                  <span className="block text-[9px] font-bold text-center text-black/70 mt-0.5 uppercase tracking-tighter">
                    Scan to Chat
                  </span>
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
