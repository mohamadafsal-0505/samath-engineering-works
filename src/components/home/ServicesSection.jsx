import React from 'react';
import { useStore } from '../../context/StoreContext';
import { MessageCircle, ShieldCheck, Wrench, Scissors, Flame } from 'lucide-react';
import { getServiceEnquiryLink, openWhatsApp } from '../../utils/whatsapp';

export default function ServicesSection() {
  const { services } = useStore();

  const getServiceIcon = (iconName) => {
    switch (iconName) {
      case 'Scissors':
        return <Scissors className="w-5 h-5 text-[#F5B942]" />;
      case 'Wrench':
        return <Wrench className="w-5 h-5 text-[#F5B942]" />;
      case 'Flame':
        return <Flame className="w-5 h-5 text-[#F5B942]" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-[#F5B942]" />;
    }
  };

  return (
    <section id="services" className="py-14 bg-[#080808] border-b border-[#1c1c20]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-wide text-gold-gradient font-serif inline-block relative pb-2">
            Our Services
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-0.5 bg-gradient-to-r from-transparent via-[#F5B942] to-transparent" />
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-zinc-400 font-serif italic">
            Precision engineering, certified craftsmanship, and trustworthy maintenance solutions.
          </p>
        </div>

        {/* 4 Service Cards matching screenshot */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {services.map((srv) => (
            <div
              key={srv.id}
              className="group bg-[#121214] border border-[#F5B942]/30 hover:border-[#F5B942] rounded-xl overflow-hidden transition-all duration-300 hover:shadow-gold-glow flex flex-col justify-between"
            >
              <div>
                {/* Service Image / Visual */}
                <div className="relative h-40 sm:h-44 w-full overflow-hidden bg-black/60">
                  {srv.slug === 'quality-service' ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#1c1913] to-[#0e0e10] p-4">
                      <div className="w-16 h-16 rounded-full bg-amber-500/10 border-2 border-[#F5B942] flex items-center justify-center shadow-gold-glow-sm">
                        <ShieldCheck className="w-10 h-10 text-[#F5B942] stroke-[1.75]" />
                      </div>
                      <span className="mt-3 text-[11px] font-bold tracking-widest text-[#F5B942] uppercase font-mono">
                        100% Guaranteed Work
                      </span>
                    </div>
                  ) : (
                    <>
                      <img
                        src={srv.image || '/sharpening_scissors_2.jpg'}
                        alt={srv.title}
                        className="w-full h-full object-cover transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-transparent to-transparent opacity-80" />
                    </>
                  )}

                  {/* Icon Badge */}
                  <div className="absolute top-3 left-3 w-8 h-8 rounded-lg bg-black/70 backdrop-blur-md border border-amber-500/40 flex items-center justify-center">
                    {getServiceIcon(srv.icon_name)}
                  </div>
                </div>

                {/* Service Content */}
                <div className="p-4 sm:p-5">
                  <h3 className="text-base sm:text-lg font-bold text-[#F5B942] group-hover:text-[#ffd36d] transition-colors leading-snug">
                    {srv.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {srv.short_description}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-4 sm:p-5 pt-0">
                <button
                  onClick={() => openWhatsApp(getServiceEnquiryLink(srv.title))}
                  className="w-full flex items-center justify-center space-x-2 py-2.5 px-3 rounded-lg border border-[#F5B942]/40 bg-[#F5B942]/10 hover:bg-[#F5B942] hover:text-black text-[#F5B942] font-semibold text-xs tracking-wide transition-all duration-200"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Enquire on WhatsApp</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
