import React, { useState } from 'react';
import { Sliders, Sparkles } from 'lucide-react';

export default function InteractiveCustomizer({ onAcquireCustom }) {
  const [dialColor, setDialColor] = useState('obsidian');
  const [strapStyle, setStrapStyle] = useState('alligator-black');
  const [metalCase, setMetalCase] = useState('titanium');

  const dialOptions = [
    { id: 'obsidian', name: 'Obsidian Sunburst', bg: '#080808' },
    { id: 'slate', name: 'Graphite Slate', bg: '#1E2022' },
    { id: 'champagne', name: 'Champagne Ivory', bg: '#3D3830' }
  ];

  const strapOptions = [
    { id: 'alligator-black', name: 'Black Alligator', color: '#0F0F0F' },
    { id: 'espresso-brown', name: 'Espresso Calfskin', color: '#2A1D15' },
    { id: 'titanium-mesh', name: 'Titanium Milanese Mesh', color: '#4A4E51' }
  ];

  const metalOptions = [
    { id: 'titanium', name: 'Grade 5 Titanium', text: 'Silver Mirror Polish' },
    { id: 'rosegold', name: '18K Rose Gold', text: 'Warm 5N Polish' }
  ];

  return (
    <section className="py-28 md:py-36 bg-[#050505] relative border-t border-[#EDE9E1]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-[11px] uppercase tracking-[0.35em] text-[#A8A8A8] font-body block mb-3">
            ATELIER SUR MESURE
          </span>
          <h2 className="font-editorial text-4xl md:text-6xl font-light text-[#EDE9E1] tracking-tight">
            Configure Your Timepiece
          </h2>
          <p className="text-xs text-[#A8A8A8] font-body font-light mt-3">
            Personalize dial finishes, case metallurgy, and hand-stitched straps with instant visual simulation.
          </p>
        </div>

        {/* Customizer Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Watch Visualizer Display */}
          <div className="lg:col-span-7 bg-[#0A0A0A] border border-[#EDE9E1]/10 rounded-sm p-8 md:p-12 flex flex-col items-center justify-center relative min-h-[420px]">
            {/* Dynamic Simulated Watch Frame */}
            <div className="relative w-72 h-72 md:w-80 md:h-80 flex items-center justify-center">
              {/* Outer Strap */}
              <div
                className="absolute inset-y-0 w-36 rounded-2xl transition-colors duration-500 shadow-2xl border border-white/5"
                style={{
                  backgroundColor: strapOptions.find(s => s.id === strapStyle)?.color
                }}
              ></div>

              {/* Watch Case Bezel */}
              <div
                className={`relative w-64 h-64 rounded-full border-4 flex items-center justify-center transition-all duration-500 shadow-2xl ${
                  metalCase === 'rosegold'
                    ? 'border-[#C59B79] bg-[#1A1613]'
                    : 'border-[#A8A8A8] bg-[#111111]'
                }`}
              >
                {/* Watch Dial Inner */}
                <div
                  className="w-52 h-52 rounded-full border border-white/10 flex items-center justify-center relative overflow-hidden transition-colors duration-500"
                  style={{
                    backgroundColor: dialOptions.find(d => d.id === dialColor)?.bg
                  }}
                >
                  {/* Subtle Sunburst Ray Effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent"></div>

                  {/* Brand Monogram */}
                  <div className="absolute top-8 font-editorial text-xs tracking-[0.3em] text-[#EDE9E1]/80">
                    AETERNA
                  </div>

                  {/* Watch Hands */}
                  <div className="relative w-full h-full flex items-center justify-center">
                    {/* Hour Hand */}
                    <div
                      className={`absolute w-1 h-16 origin-bottom -translate-y-8 rounded-xs ${
                        metalCase === 'rosegold' ? 'bg-[#C59B79]' : 'bg-[#EDE9E1]'
                      }`}
                      style={{ transform: 'rotate(45deg) translateY(-2rem)' }}
                    ></div>
                    {/* Minute Hand */}
                    <div
                      className={`absolute w-0.5 h-20 origin-bottom -translate-y-10 rounded-xs ${
                        metalCase === 'rosegold' ? 'bg-[#C59B79]' : 'bg-[#EDE9E1]'
                      }`}
                      style={{ transform: 'rotate(180deg) translateY(-2.5rem)' }}
                    ></div>
                    {/* Center Pinion */}
                    <div className="w-3 h-3 rounded-full bg-[#EDE9E1] z-10 border border-black"></div>
                  </div>

                  {/* Dial Indices */}
                  <div className="absolute top-3 w-0.5 h-3 bg-[#EDE9E1]/60"></div>
                  <div className="absolute bottom-3 w-0.5 h-3 bg-[#EDE9E1]/60"></div>
                  <div className="absolute left-3 w-3 h-0.5 bg-[#EDE9E1]/60"></div>
                  <div className="absolute right-3 w-3 h-0.5 bg-[#EDE9E1]/60"></div>
                </div>
              </div>
            </div>

            <span className="text-[10px] uppercase tracking-[0.25em] text-[#A8A8A8]/60 mt-8">
              Live Atelier Preview — AETERNA Customizer
            </span>
          </div>

          {/* Controls Panel */}
          <div className="lg:col-span-5 space-y-8 bg-[#0A0A0A] p-6 md:p-8 border border-[#EDE9E1]/10 rounded-sm">
            {/* Metal Case Option */}
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#A8A8A8] block mb-3">
                1. Select Case Metallurgy
              </span>
              <div className="grid grid-cols-2 gap-3">
                {metalOptions.map(m => (
                  <button
                    key={m.id}
                    onClick={() => setMetalCase(m.id)}
                    className={`p-3 text-left border rounded-xs transition-colors ${
                      metalCase === m.id
                        ? 'border-[#EDE9E1] bg-[#111111] text-[#EDE9E1]'
                        : 'border-[#EDE9E1]/10 text-[#A8A8A8]'
                    }`}
                  >
                    <span className="text-xs font-editorial block">{m.name}</span>
                    <span className="text-[9px] block text-[#A8A8A8]/60">{m.text}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Dial Finish Option */}
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#A8A8A8] block mb-3">
                2. Select Dial Finish
              </span>
              <div className="grid grid-cols-3 gap-3">
                {dialOptions.map(d => (
                  <button
                    key={d.id}
                    onClick={() => setDialColor(d.id)}
                    className={`p-3 text-left border rounded-xs transition-colors ${
                      dialColor === d.id
                        ? 'border-[#EDE9E1] bg-[#111111] text-[#EDE9E1]'
                        : 'border-[#EDE9E1]/10 text-[#A8A8A8]'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full block mb-2 border border-white/20" style={{ backgroundColor: d.bg }}></span>
                    <span className="text-[10px] font-body block truncate">{d.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Strap Options */}
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#A8A8A8] block mb-3">
                3. Select Bracelet & Strap
              </span>
              <div className="space-y-2">
                {strapOptions.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setStrapStyle(s.id)}
                    className={`w-full p-3 text-left border rounded-xs transition-colors flex items-center justify-between ${
                      strapStyle === s.id
                        ? 'border-[#EDE9E1] bg-[#111111] text-[#EDE9E1]'
                        : 'border-[#EDE9E1]/10 text-[#A8A8A8]'
                    }`}
                  >
                    <span className="text-xs font-body">{s.name}</span>
                    <span className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: s.color }}></span>
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Custom Order */}
            <button
              onClick={() => {
                onAcquireCustom({
                  id: `custom-${Date.now()}`,
                  name: `AETERNA Custom (${metalCase === 'rosegold' ? 'Rose Gold' : 'Titanium'})`,
                  category: 'Sur Mesure',
                  price: '$38,500',
                  image: '/images/hero-watch.png',
                  caliber: 'AE-01 Custom Atelier Movement',
                  description: `Custom configuration with ${metalCase} case, ${dialColor} dial finish, and ${strapStyle} strap.`
                });
              }}
              className="w-full py-4 bg-[#EDE9E1] hover:bg-white text-[#050505] text-xs uppercase tracking-[0.25em] font-body transition-colors font-medium text-center focus:outline-none cursor-pointer flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Reserve Custom Bespoke Configuration</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
