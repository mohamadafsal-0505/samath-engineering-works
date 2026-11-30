import React from 'react';
import { useStore } from '../../context/StoreContext';
import { Wrench, Scissors } from 'lucide-react';

export default function ServicesSection() {
  const { services } = useStore();

  const sharpening = services.find((service) => (
    service.slug === 'scissor-sharpening' || service.id === 'srv-1'
  ));
  const mixerRepair = services.find((service) => (
    service.slug === 'mixer-grinder-repair' || service.id === 'srv-2'
  ));
  const gasRepair = services.find((service) => (
    service.slug === 'gas-stove-repair' || service.id === 'srv-3'
  ));

  const serviceCards = [
    {
      id: 'scissor-sharpening',
      title: sharpening?.title || 'Scissor Sharpening',
      description: sharpening?.short_description || 'Precision sharpening and maintenance for salon, tailoring, and other scissors.',
      image: '/sharpening_scissors_2.jpg',
      icon: <Scissors className="w-5 h-5 text-[#F5B942]" />,
      imageAlt: 'Scissor sharpening service',
    },
    {
      id: 'repair-services',
      title: 'Mixie, Gas Stove & Grinder Repair',
      description: [mixerRepair?.short_description, gasRepair?.short_description]
        .filter(Boolean)
        .join(' '),
      image: mixerRepair?.image || gasRepair?.image || '/catalog/repair-service.png',
      icon: <Wrench className="w-5 h-5 text-[#F5B942]" />,
      imageAlt: 'Mixie, gas stove, and grinder repair service',
    },
  ];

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

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
          {serviceCards.map((service) => (
            <div
              key={service.id}
              className="group overflow-hidden rounded-xl border border-[#F5B942]/30 bg-[#121214] transition-all duration-300 hover:border-[#F5B942] hover:shadow-gold-glow"
            >
              <div className="relative h-52 w-full overflow-hidden bg-black/60 sm:h-60">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-transparent to-transparent opacity-80" />
                <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-lg border border-amber-500/40 bg-black/70 backdrop-blur-md">
                  {service.icon}
                </div>
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-lg font-bold leading-snug text-[#F5B942] transition-colors group-hover:text-[#ffd36d] sm:text-xl">
                  {service.title}
                </h3>
                {service.description && (
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {service.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
