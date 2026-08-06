import React from 'react';
import { X, Check, Shield, Award, Clock } from 'lucide-react';

export default function WatchDetailModal({ watch, onClose, onAddToCart }) {
  if (!watch) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#050505]/90 backdrop-blur-xl animate-fade-in overflow-y-auto">
      {/* Modal Container */}
      <div className="relative w-full max-w-5xl bg-[#0A0A0A] border border-[#EDE9E1]/20 rounded-sm overflow-hidden text-[#EDE9E1] shadow-2xl my-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 text-[#A8A8A8] hover:text-[#EDE9E1] p-2 transition-colors focus:outline-none"
        >
          <X className="w-5 h-5 stroke-[1.5]" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Product Media Preview */}
          <div className="lg:col-span-6 bg-[#050505] p-8 md:p-12 flex items-center justify-center relative border-b lg:border-b-0 lg:border-r border-[#EDE9E1]/10 min-h-[350px] lg:min-h-[500px]">
            <img
              src={watch.image}
              alt={watch.name}
              className="w-full h-full object-cover object-center max-h-[420px] rounded-xs"
            />
            <div className="absolute bottom-6 left-6 text-[10px] uppercase tracking-[0.3em] text-[#A8A8A8]/60 font-body">
              Swiss Horology — Calibre Certification
            </div>
          </div>

          {/* Right: Technical Specs & Acquisition */}
          <div className="lg:col-span-6 p-8 md:p-12 flex flex-col justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#A8A8A8] font-body block mb-2">
                {watch.category} — COLLECTION
              </span>

              <h2 className="font-editorial text-3xl md:text-4xl text-[#EDE9E1] font-light mb-3">
                {watch.name}
              </h2>

              <div className="font-editorial text-2xl text-[#EDE9E1] font-light mb-6">
                {watch.price}
              </div>

              <p className="text-xs text-[#A8A8A8] font-body font-light leading-relaxed mb-8 border-b border-[#EDE9E1]/10 pb-6">
                {watch.description}
              </p>

              {/* Technical Specifications Grid */}
              <div className="space-y-4 mb-8 text-xs font-body">
                <h4 className="text-[10px] uppercase tracking-[0.25em] text-[#EDE9E1] font-medium mb-3">
                  Technical Specifications
                </h4>

                <div className="grid grid-cols-2 gap-4 bg-[#111111] p-4 rounded-xs border border-[#EDE9E1]/5 text-[#A8A8A8]">
                  <div>
                    <span className="text-[#A8A8A8]/50 block text-[9px] uppercase tracking-wider">Caliber</span>
                    <span className="text-[#EDE9E1] text-[11px] font-light">{watch.caliber}</span>
                  </div>
                  <div>
                    <span className="text-[#A8A8A8]/50 block text-[9px] uppercase tracking-wider">Power Reserve</span>
                    <span className="text-[#EDE9E1] text-[11px] font-light">{watch.powerReserve}</span>
                  </div>
                  <div>
                    <span className="text-[#A8A8A8]/50 block text-[9px] uppercase tracking-wider">Case & Diameter</span>
                    <span className="text-[#EDE9E1] text-[11px] font-light">{watch.caseMaterial} ({watch.diameter})</span>
                  </div>
                  <div>
                    <span className="text-[#A8A8A8]/50 block text-[9px] uppercase tracking-wider">Water Resistance</span>
                    <span className="text-[#EDE9E1] text-[11px] font-light">{watch.waterResistance}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Acquisition CTA Button */}
            <div className="space-y-4 pt-4 border-t border-[#EDE9E1]/10">
              <button
                onClick={() => {
                  onAddToCart(watch);
                  onClose();
                }}
                className="w-full py-4 bg-[#EDE9E1] hover:bg-white text-[#050505] text-xs uppercase tracking-[0.25em] font-body transition-colors duration-300 font-medium text-center focus:outline-none cursor-pointer"
              >
                Acquire Timepiece
              </button>

              <div className="flex items-center justify-around text-[10px] text-[#A8A8A8]/70 font-body">
                <span className="flex items-center gap-1.5"><Shield className="w-3 h-3 text-[#EDE9E1]" /> 5-Yr Manufacture Warranty</span>
                <span className="flex items-center gap-1.5"><Award className="w-3 h-3 text-[#EDE9E1]" /> Geneva Seal Certified</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
