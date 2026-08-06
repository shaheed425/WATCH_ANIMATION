import React, { useState } from 'react';
import { WATCH_COLLECTION } from '../data/watches';
import { ArrowUpRight, Eye, Sparkles } from 'lucide-react';

export default function Collection({ onSelectWatch }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Tourbillon', 'Chronograph', 'Heritage'];

  const filteredWatches = activeCategory === 'All'
    ? WATCH_COLLECTION
    : WATCH_COLLECTION.filter(w => w.category === activeCategory);

  return (
    <section id="collection" className="py-28 md:py-36 px-6 md:px-12 lg:px-16 bg-[#050505] relative border-t border-[#EDE9E1]/10">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-16 md:mb-20 flex flex-col md:flex-row md:items-end justify-between border-b border-[#EDE9E1]/10 pb-8">
        <div>
          <span className="text-[11px] uppercase tracking-[0.35em] text-[#A8A8A8] font-body block mb-3">
            EXCLUSIVITY & HOROLOGY
          </span>
          <h2 className="font-editorial text-4xl md:text-6xl font-light text-[#EDE9E1] tracking-tight">
            The Masterpiece Collection
          </h2>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center space-x-6 md:space-x-8 mt-8 md:mt-0 overflow-x-auto pb-2 md:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-xs uppercase tracking-[0.2em] transition-all duration-300 pb-1 relative focus:outline-none whitespace-nowrap cursor-pointer ${
                activeCategory === cat
                  ? 'text-[#EDE9E1] font-normal after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[#EDE9E1]'
                  : 'text-[#A8A8A8]/60 hover:text-[#A8A8A8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Timepieces — 4 Items per Row on Desktop */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {filteredWatches.map((watch) => (
          <div
            key={watch.id}
            onClick={() => onSelectWatch(watch)}
            className="group cursor-pointer bg-[#0A0A0A] border border-[#EDE9E1]/10 rounded-sm p-5 transition-all duration-500 hover:-translate-y-2 hover:border-[#EDE9E1]/40 hover:bg-[#111111] hover:shadow-2xl hover:shadow-black flex flex-col justify-between relative overflow-hidden"
          >
            {/* Ambient Sheen Glint Effect on Hover */}
            <div className="absolute -inset-full top-0 block w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-[400%] transition-transform duration-1000 ease-out pointer-events-none z-20"></div>

            {/* Watch Image Frame */}
            <div className="relative aspect-[4/3] overflow-hidden bg-[#050505] mb-6 flex items-center justify-center rounded-xs border border-white/5">
              <img
                src={watch.image}
                alt={watch.name}
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity"></div>
              
              {/* Quick View Hover Badge */}
              <div className="absolute bottom-3 right-3 bg-[#050505]/90 backdrop-blur-md border border-[#EDE9E1]/30 px-2.5 py-1 rounded-xs opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0 flex items-center gap-1.5 z-10">
                <Eye className="w-3 h-3 text-[#EDE9E1]" />
                <span className="text-[9px] uppercase tracking-[0.2em] text-[#EDE9E1] font-medium">Quick View</span>
              </div>
            </div>

            {/* Watch Details */}
            <div className="flex flex-col flex-1 justify-between">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[9px] uppercase tracking-[0.25em] text-[#A8A8A8] font-body">
                    {watch.category}
                  </span>
                  <span className="font-editorial text-base text-[#EDE9E1] font-light">
                    {watch.price}
                  </span>
                </div>

                <h3 className="font-editorial text-xl text-[#EDE9E1] font-light mb-1.5 group-hover:text-white transition-colors line-clamp-1">
                  {watch.name}
                </h3>

                <p className="text-[11px] text-[#A8A8A8] font-body font-light mb-4 line-clamp-1">
                  {watch.tagline}
                </p>
              </div>

              <div>
                {/* Specs Pills */}
                <div className="border-t border-[#EDE9E1]/10 pt-3 text-[10px] font-body text-[#A8A8A8] space-y-1">
                  <div className="flex justify-between">
                    <span className="text-[#A8A8A8]/50 uppercase tracking-wider text-[8px]">Caliber</span>
                    <span className="truncate text-[#EDE9E1]/80 max-w-[130px] text-right">{watch.caliber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#A8A8A8]/50 uppercase tracking-wider text-[8px]">Case</span>
                    <span className="truncate text-[#EDE9E1]/80 max-w-[130px] text-right">{watch.caseMaterial}</span>
                  </div>
                </div>

                {/* Minimal Hover Link */}
                <div className="mt-5 flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-[#EDE9E1] font-light border-t border-white/5 pt-3">
                  <span className="group-hover:translate-x-1 transition-transform duration-300">Discover</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.2] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#EDE9E1]" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
