import React, { useState } from 'react';
import { Gem, ShieldCheck, Layers, Sparkles } from 'lucide-react';

export default function WatchCraftingMaterials() {
  const [activeMaterial, setActiveMaterial] = useState(0);

  const materials = [
    {
      id: 'titanium-gold',
      title: 'Grade 5 Titanium & 18K 5N Gold Ingot',
      category: 'METALLURGY & CASEWORK',
      purity: 'Aerospace Alloy Ti-6Al-4V',
      origin: 'Biel / Bienne, Switzerland',
      icon: ShieldCheck,
      image: '/images/hero-watch.png',
      description: 'Forged under 400 tons of hydraulic pressure. Grade 5 titanium offers three times the tensile strength of stainless steel at half the weight, paired with 18K solid rose gold bezel accents hand-polished to mirror perfection.',
      specs: [
        { label: 'Density', val: '4.43 g/cm³' },
        { label: 'Tensile Strength', val: '950 MPa' },
        { label: 'Vickers Hardness', val: '350 HV' },
        { label: 'Corrosion Resistance', val: '100% Sea & Saltwater Proof' }
      ]
    },
    {
      id: 'sapphire-crystal',
      title: 'Diamond-Cut Sapphire Glass',
      category: 'OPTICAL CRYSTAL',
      purity: '99.99% Pure Al₂O₃ Single Crystal',
      origin: 'Chaux-de-Fonds, Switzerland',
      icon: Sparkles,
      image: '/images/movement-watch.png',
      description: 'Crystallized at 2,050°C in Verneuil furnaces. The domed sapphire crystal receives dual-sided anti-reflective nanocoating, delivering 99.8% light transparency with absolute scratch resistance.',
      specs: [
        { label: 'Mohs Scale Hardness', val: '9 / 10 (Second to Diamond)' },
        { label: 'Refractive Index', val: '1.768' },
        { label: 'Coating', val: 'Dual Anti-Reflective Nano Layer' },
        { label: 'Dome Thickness', val: '2.8mm Reinforced' }
      ]
    },
    {
      id: 'ruby-bearings',
      title: 'Synthetic Ruby Jewel Bearings',
      category: 'MOVEMENT FRICTION CONTROL',
      purity: '25 Synthetic Corundum Rubies',
      origin: 'Le Locle Atelier',
      icon: Gem,
      image: '/images/rosegold-watch.png',
      description: 'Precision synthetic ruby jewels inserted into movement pivot points reduce mechanical friction to near zero, preserving precision timekeeping across decades of continuous oscillation.',
      specs: [
        { label: 'Jewel Count', val: '25 Synthetic Rubies' },
        { label: 'Friction Coefficient', val: '0.0015 (Lubricated)' },
        { label: 'Tolerance', val: '±0.001mm Micro-Precision' },
        { label: 'Finish', val: 'Olive-Cut & Mirror Polished' }
      ]
    },
    {
      id: 'obsidian-dial',
      title: 'Obsidian Sunburst Dial Base',
      category: 'DIAL ARTISTRY',
      purity: 'Volcanic Obsidian Stone & Galvanic Black',
      origin: 'Geneva Dial Manufactory',
      icon: Layers,
      image: '/images/chronograph-watch.png',
      description: 'Sliced to an ultra-thin 0.4mm obsidian stone wafer, treated with galvanic sunburst brushing and hand-applied 18K gold hour markers for exceptional legibility under studio chiaroscuro lighting.',
      specs: [
        { label: 'Wafer Thickness', val: '0.40 mm' },
        { label: 'Indices', val: 'Hand-Applied 18K Solid Gold' },
        { label: 'Luminescence', val: 'Grade X1 Super-LumiNova' },
        { label: 'Guilloché Finish', val: 'Traditional Hand-Turned' }
      ]
    }
  ];

  const currentMat = materials[activeMaterial];

  return (
    <section id="materials" className="py-28 md:py-36 bg-[#050505] relative border-t border-[#EDE9E1]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 md:mb-20">
          <span className="text-[11px] uppercase tracking-[0.35em] text-[#A8A8A8] font-body block mb-3">
            RAW MATERIALS & ATELIER ARTISTRY
          </span>
          <h2 className="font-editorial text-4xl md:text-6xl font-light text-[#EDE9E1] tracking-tight">
            The Anatomic Elements
          </h2>
          <p className="text-xs text-[#A8A8A8] font-body font-light mt-3">
            Explore the raw aerospace alloys, single-crystal sapphires, and synthetic rubies forged into every AETERNA timepiece.
          </p>
        </div>

        {/* Interactive Material Breakdown Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Column: Material Selector Cards */}
          <div className="lg:col-span-4 space-y-4 flex flex-col justify-between">
            {materials.map((mat, idx) => {
              const Icon = mat.icon;
              const isSelected = activeMaterial === idx;
              return (
                <div
                  key={mat.id}
                  onClick={() => setActiveMaterial(idx)}
                  className={`p-5 border rounded-sm cursor-pointer transition-all duration-300 relative overflow-hidden ${
                    isSelected
                      ? 'bg-[#111111] border-[#EDE9E1]/30 translate-x-1.5'
                      : 'bg-[#0A0A0A] border-[#EDE9E1]/10 hover:border-[#EDE9E1]/20 hover:bg-[#0E0E0E]'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute top-0 left-0 bottom-0 w-1 bg-[#EDE9E1]"></div>
                  )}

                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[9px] uppercase tracking-[0.25em] text-[#A8A8A8]/60">
                      {mat.category}
                    </span>
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-[#EDE9E1]' : 'text-[#A8A8A8]/40'}`} />
                  </div>

                  <h3 className={`font-editorial text-lg font-light mb-1 ${isSelected ? 'text-[#EDE9E1]' : 'text-[#A8A8A8]'}`}>
                    {mat.title}
                  </h3>

                  <p className="text-[10px] text-[#A8A8A8]/60 font-body font-light">
                    {mat.purity}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right Column: Detailed Showcase with Integrated Macro Watch Photo */}
          <div className="lg:col-span-8 bg-[#0A0A0A] border border-[#EDE9E1]/10 rounded-sm p-6 md:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              {/* Photo & Material Header Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center border-b border-[#EDE9E1]/10 pb-6">
                {/* Watch / Material Macro Photograph */}
                <div className="md:col-span-5 aspect-[4/3] overflow-hidden rounded-xs bg-[#050505] border border-[#EDE9E1]/15 relative group">
                  <img
                    src={currentMat.image}
                    alt={currentMat.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-40"></div>
                  <div className="absolute bottom-2 left-2 text-[9px] uppercase tracking-[0.2em] text-[#EDE9E1] bg-[#050505]/80 backdrop-blur-sm px-2 py-0.5 rounded-xs border border-[#EDE9E1]/20">
                    Macro Atelier Detail
                  </div>
                </div>

                {/* Header Text & Icon */}
                <div className="md:col-span-7 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] uppercase tracking-[0.3em] text-[#A8A8A8]">
                      {currentMat.category}
                    </span>
                    <div className="w-8 h-8 border border-[#EDE9E1]/20 rounded-full flex items-center justify-center">
                      <currentMat.icon className="w-4 h-4 text-[#EDE9E1]" />
                    </div>
                  </div>

                  <h3 className="font-editorial text-2xl md:text-3xl text-[#EDE9E1] font-light">
                    {currentMat.title}
                  </h3>

                  <p className="text-[11px] text-[#A8A8A8] font-body font-light">
                    {currentMat.purity} — {currentMat.origin}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-[#A8A8A8] font-body font-light leading-relaxed">
                {currentMat.description}
              </p>

              {/* Technical Material Specifications */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#111111] p-4 rounded-xs border border-[#EDE9E1]/10">
                {currentMat.specs.map((spec, i) => (
                  <div key={i}>
                    <span className="text-[#A8A8A8]/50 block text-[8px] uppercase tracking-wider mb-0.5">
                      {spec.label}
                    </span>
                    <span className="text-[#EDE9E1] text-[11px] font-mono font-light">{spec.val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Origin Hallmark Footer */}
            <div className="flex items-center justify-between border-t border-[#EDE9E1]/10 pt-4 mt-6 text-[9px] uppercase tracking-[0.25em] text-[#A8A8A8]/60 font-body">
              <span>Swiss Origin — {currentMat.origin}</span>
              <span className="text-[#EDE9E1]/80">GENEVA SEAL CERTIFIED</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
