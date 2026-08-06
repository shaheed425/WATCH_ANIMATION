import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] text-[#A8A8A8] border-t border-[#EDE9E1]/10 pt-20 pb-12 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#EDE9E1]/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 border border-[#EDE9E1]/40 rounded-full flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-[#EDE9E1] rounded-full"></div>
              </div>
              <span className="font-editorial text-2xl tracking-[0.25em] text-[#EDE9E1] uppercase font-light">
                AETERNA
              </span>
            </div>
            <p className="text-xs text-[#A8A8A8] font-body font-light max-w-sm leading-relaxed">
              Manufacture d'Horlogerie AETERNA SA. Swiss precision engineering meets timeless design. Geneva, Switzerland.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h5 className="text-[10px] uppercase tracking-[0.3em] text-[#EDE9E1] font-body">Navigation</h5>
            <ul className="space-y-2.5 text-xs font-body font-light">
              <li><a href="#hero" className="hover:text-[#EDE9E1] transition-colors">Home</a></li>
              <li><a href="#collection" className="hover:text-[#EDE9E1] transition-colors">Collection</a></li>
              <li><a href="#craftsmanship" className="hover:text-[#EDE9E1] transition-colors">Craftsmanship</a></li>
              <li><a href="#about" className="hover:text-[#EDE9E1] transition-colors">Brand Heritage</a></li>
            </ul>
          </div>

          {/* Concierge & Boutiques */}
          <div className="md:col-span-4 space-y-4">
            <h5 className="text-[10px] uppercase tracking-[0.3em] text-[#EDE9E1] font-body">Private Concierge</h5>
            <p className="text-xs font-body font-light text-[#A8A8A8]">
              Schedule a private appointment with our Master Horologist in Geneva, Paris, New York, or Tokyo.
            </p>
            <div className="pt-2">
              <a
                href="mailto:concierge@aeterna-watches.com"
                className="text-xs uppercase tracking-[0.2em] text-[#EDE9E1] underline underline-offset-4 hover:text-white transition-colors"
              >
                concierge@aeterna-watches.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[10px] uppercase tracking-[0.2em] font-body text-[#A8A8A8]/60 space-y-4 md:space-y-0">
          <div>
            © {new Date().getFullYear()} AETERNA HORLOGERIE SA. ALL RIGHTS RESERVED.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-[#EDE9E1] transition-colors focus:outline-none cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
