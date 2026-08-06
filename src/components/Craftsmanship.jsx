import React, { useState } from 'react';
import { ShieldCheck, Compass, Sparkles, Feather } from 'lucide-react';

export default function Craftsmanship() {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: Compass,
      title: 'Manufacture Calibre AE-01',
      subtitle: 'Swiss Mechanical Precision',
      description: 'Engineered in Le Locle, Switzerland. Each movement comprises 312 micro-components, assembled entirely by hand by master horologists over 140 meticulous hours.'
    },
    {
      icon: Sparkles,
      title: 'Double Anti-Reflective Sapphire',
      subtitle: 'Impenetrable Clarity',
      description: 'Diamond-cut synthetic sapphire crystal treated with dual-sided anti-reflective coating, offering 99.8% visual transparency and Mohs 9 hardness scratch resistance.'
    },
    {
      icon: ShieldCheck,
      title: 'Grade 5 Titanium & Gold',
      subtitle: 'Aerospace Architectural Integrity',
      description: 'Forged from hypoallergenic Grade 5 Titanium alloy and 18K 5N solid rose gold, vacuum-sealed for water endurance up to 100 meters depth.'
    },
    {
      icon: Feather,
      title: 'Geneva Seal Finishing',
      subtitle: 'Artisanal Decoration',
      description: 'Every bridge is meticulously decorated with traditional Côtes de Genève striping, mirror-polished screw heads, and hand-chamfered anglage bevels.'
    }
  ];

  return (
    <section id="craftsmanship" className="py-28 md:py-36 bg-[#050505] relative border-t border-[#EDE9E1]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24">
        {/* Section Title */}
        <div className="max-w-2xl mb-16 md:mb-20">
          <span className="text-[11px] uppercase tracking-[0.35em] text-[#A8A8A8] font-body block mb-3">
            SAVOIR-FAIRE & ENGINEERING
          </span>
          <h2 className="font-editorial text-4xl md:text-6xl font-light text-[#EDE9E1] tracking-tight leading-tight">
            Pursuit of Absolute Perfection.
          </h2>
        </div>

        {/* Two-Column Feature Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Movement Macro Photograph */}
          <div className="lg:col-span-7 relative group">
            <div className="relative aspect-square md:aspect-[16/11] overflow-hidden rounded-sm border border-[#EDE9E1]/10 bg-[#0A0A0A]">
              <img
                src="/images/movement-watch.png"
                alt="Swiss Watch Movement Craftsmanship"
                className="w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-50"></div>
              
              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-[#050505]/85 backdrop-blur-md border border-[#EDE9E1]/15 rounded-xs">
                <span className="text-[9px] uppercase tracking-[0.3em] text-[#A8A8A8] block mb-1">
                  HIGHLIGHT DETAIL
                </span>
                <h4 className="font-editorial text-xl text-[#EDE9E1] font-light">
                  {features[activeFeature].title}
                </h4>
                <p className="text-xs text-[#A8A8A8] font-body font-light mt-1">
                  {features[activeFeature].subtitle}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Feature Interactive Selector */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            {features.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = activeFeature === idx;
              return (
                <div
                  key={item.title}
                  onClick={() => setActiveFeature(idx)}
                  className={`p-6 border rounded-sm cursor-pointer transition-all duration-300 ${
                    isSelected
                      ? 'bg-[#111111] border-[#EDE9E1]/30 pl-8'
                      : 'bg-transparent border-[#EDE9E1]/10 hover:border-[#EDE9E1]/20'
                  }`}
                >
                  <div className="flex items-center gap-4 mb-2">
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-[#EDE9E1]' : 'text-[#A8A8A8]/50'}`} />
                    <h3 className={`font-editorial text-xl font-light ${isSelected ? 'text-[#EDE9E1]' : 'text-[#A8A8A8]'}`}>
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs text-[#A8A8A8] font-body font-light leading-relaxed pl-8">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
