import React from 'react';

export default function BrandStory() {
  return (
    <section id="about" className="py-32 md:py-44 bg-[#050505] relative border-t border-[#EDE9E1]/10">
      <div className="max-w-5xl mx-auto px-6 md:px-16 text-center">
        <span className="text-[11px] uppercase tracking-[0.4em] text-[#A8A8A8] font-body block mb-6">
          THE PHILOSOPHY OF AETERNA
        </span>

        <h2 className="font-editorial text-4xl md:text-6xl lg:text-7xl font-light text-[#EDE9E1] leading-[1.15] mb-12">
          "Time is not measured in seconds, but in the enduring beauty of moments preserved."
        </h2>

        <div className="w-12 h-[1px] bg-[#EDE9E1]/20 mx-auto mb-12"></div>

        <p className="text-sm md:text-base text-[#A8A8A8] font-body font-light leading-relaxed max-w-2xl mx-auto mb-16">
          Founded in the Vallée de Joux, AETERNA stands at the intersection of centuries-old Swiss watchmaking heritage and modern architectural minimalism. We handcraft fewer than 250 timepieces each year, reserving each creation for individuals who value true exclusivity.
        </p>

        {/* Heritage Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-[#EDE9E1]/10 py-12 text-center">
          <div>
            <span className="font-editorial text-3xl md:text-4xl text-[#EDE9E1] font-light block mb-1">1888</span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#A8A8A8] font-body">Geneva Heritage</span>
          </div>
          <div>
            <span className="font-editorial text-3xl md:text-4xl text-[#EDE9E1] font-light block mb-1">250</span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#A8A8A8] font-body">Annual Timepieces</span>
          </div>
          <div>
            <span className="font-editorial text-3xl md:text-4xl text-[#EDE9E1] font-light block mb-1">140h</span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#A8A8A8] font-body">Hand Assembly</span>
          </div>
          <div>
            <span className="font-editorial text-3xl md:text-4xl text-[#EDE9E1] font-light block mb-1">5 Years</span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#A8A8A8] font-body">Master Warranty</span>
          </div>
        </div>
      </div>
    </section>
  );
}
