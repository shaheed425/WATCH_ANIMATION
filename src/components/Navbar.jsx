import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, Home, Compass, Layers, MapPin } from 'lucide-react';

export default function Navbar({ onOpenSearch, onOpenCart, cartCount = 0 }) {
  const [visible, setVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight * 3.5; // hero scrollable height
      const currentScroll = window.scrollY;

      // Only show navbar when user scrolls to the hero text reveal (scrollProgress > ~0.70)
      if (currentScroll > heroHeight * 0.65) {
        setVisible(true);
      } else {
        setVisible(false);
      }

      if (currentScroll > heroHeight * 0.85) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* DESKTOP FLOATING PILL-SHAPED LUXURY NAVBAR — SHOWS ONLY WHEN TEXT APPEARS */}
      <header
        className={`hidden md:block fixed top-5 md:top-6 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-6xl transition-all duration-700 ease-out ${
          visible
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-6 pointer-events-none'
        }`}
      >
        <nav
          className={`w-full rounded-full transition-all duration-500 ease-out px-8 md:px-10 flex items-center justify-between shadow-2xl shadow-black/90 ${
            scrolled
              ? 'bg-[#050505]/90 backdrop-blur-2xl border border-[#EDE9E1]/30 py-4 shadow-black'
              : 'bg-[#050505]/75 backdrop-blur-xl border border-[#EDE9E1]/20 py-4.5'
          }`}
        >
          {/* Left: Authentic Swiss Brand Mark */}
          <a
            href="#hero"
            className="flex items-center gap-3.5 group focus:outline-none"
          >
            <div className="w-7 h-7 border border-[#EDE9E1]/60 rounded-full flex items-center justify-center transition-transform duration-500 group-hover:rotate-180">
              <div className="w-1.5 h-1.5 bg-[#EDE9E1] rounded-full"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-editorial text-lg md:text-xl tracking-[0.25em] font-light text-[#EDE9E1] uppercase leading-none">
                VAUCHER & CIE
              </span>
              <span className="text-[8px] tracking-[0.35em] text-[#A8A8A8] uppercase block mt-1 font-body">
                GENÈVE 1888
              </span>
            </div>
          </a>

          {/* Center: Desktop Nav Links inside Pill */}
          <div className="flex items-center space-x-6 lg:space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[11px] uppercase tracking-[0.2em] font-light text-[#A8A8A8] hover:text-[#EDE9E1] transition-colors duration-300 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#EDE9E1] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Far Right: Search & Shopping Bag Actions */}
          <div className="flex items-center space-x-5">
            <button
              onClick={onOpenSearch}
              aria-label="Search"
              className="text-[#A8A8A8] hover:text-[#EDE9E1] transition-colors duration-300 p-1.5 focus:outline-none cursor-pointer"
            >
              <Search className="w-4 h-4 stroke-[1.5]" />
            </button>

            <button
              onClick={onOpenCart}
              aria-label="Shopping Bag"
              className="text-[#A8A8A8] hover:text-[#EDE9E1] transition-colors duration-300 p-1.5 focus:outline-none relative cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#EDE9E1] text-[#050505] font-sans font-semibold text-[9px] rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* MOBILE FULL-WIDTH TOP HEADER BAR — SHOWS ONLY WHEN TEXT APPEARS */}
      <div
        className={`md:hidden fixed top-0 left-0 right-0 z-40 bg-[#050505]/85 backdrop-blur-2xl border-b border-[#EDE9E1]/20 px-6 py-3.5 flex items-center justify-between shadow-lg shadow-black/80 transition-all duration-700 ease-out ${
          visible
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        <a href="#hero" className="flex items-center gap-3">
          <div className="w-6 h-6 border border-[#EDE9E1]/60 rounded-full flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-[#EDE9E1] rounded-full"></div>
          </div>
          <div className="flex flex-col">
            <span className="font-editorial text-sm tracking-[0.25em] font-light text-[#EDE9E1] uppercase leading-none">
              VAUCHER & CIE
            </span>
            <span className="text-[7px] tracking-[0.3em] text-[#A8A8A8] uppercase block mt-0.5 font-body">
              GENÈVE 1888
            </span>
          </div>
        </a>

        <div className="flex items-center space-x-3">
          <button
            onClick={onOpenSearch}
            className="text-[#A8A8A8] hover:text-[#EDE9E1] p-1 focus:outline-none"
            aria-label="Search"
          >
            <Search className="w-4 h-4 stroke-[1.5]" />
          </button>

          <button
            onClick={onOpenCart}
            className="text-[#A8A8A8] hover:text-[#EDE9E1] p-1 relative focus:outline-none"
            aria-label="Bag"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#EDE9E1] text-[#050505] font-sans font-semibold text-[8px] rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* MOBILE IPHONE-STYLE FLOATING BOTTOM NAVIGATION DOCK — SHOWS ONLY WHEN TEXT APPEARS */}
      <div
        className={`md:hidden fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm transition-all duration-700 ease-out ${
          visible
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-8 pointer-events-none'
        }`}
      >
        <nav className="w-full bg-[#050505]/85 backdrop-blur-2xl border border-[#EDE9E1]/25 rounded-full px-5 py-3 flex items-center justify-between shadow-2xl shadow-black/90">
          <a
            href="#hero"
            className="flex flex-col items-center gap-0.5 text-[#A8A8A8] hover:text-[#EDE9E1] transition-colors p-1"
            aria-label="Home"
          >
            <Home className="w-4 h-4 stroke-[1.5]" />
            <span className="text-[8px] uppercase tracking-wider font-body">Home</span>
          </a>

          <a
            href="#collection"
            className="flex flex-col items-center gap-0.5 text-[#A8A8A8] hover:text-[#EDE9E1] transition-colors p-1"
            aria-label="Collection"
          >
            <Layers className="w-4 h-4 stroke-[1.5]" />
            <span className="text-[8px] uppercase tracking-wider font-body">Catalog</span>
          </a>

          <a
            href="#craftsmanship"
            className="flex flex-col items-center gap-0.5 text-[#A8A8A8] hover:text-[#EDE9E1] transition-colors p-1"
            aria-label="Craft"
          >
            <Compass className="w-4 h-4 stroke-[1.5]" />
            <span className="text-[8px] uppercase tracking-wider font-body">Craft</span>
          </a>

          <a
            href="#boutiques"
            className="flex flex-col items-center gap-0.5 text-[#A8A8A8] hover:text-[#EDE9E1] transition-colors p-1"
            aria-label="Salons"
          >
            <MapPin className="w-4 h-4 stroke-[1.5]" />
            <span className="text-[8px] uppercase tracking-wider font-body">Salons</span>
          </a>

          <button
            onClick={onOpenSearch}
            className="flex flex-col items-center gap-0.5 text-[#A8A8A8] hover:text-[#EDE9E1] transition-colors p-1 focus:outline-none cursor-pointer"
            aria-label="Search"
          >
            <Search className="w-4 h-4 stroke-[1.5]" />
            <span className="text-[8px] uppercase tracking-wider font-body">Search</span>
          </button>

          <button
            onClick={onOpenCart}
            className="flex flex-col items-center gap-0.5 text-[#A8A8A8] hover:text-[#EDE9E1] transition-colors p-1 relative focus:outline-none cursor-pointer"
            aria-label="Bag"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#EDE9E1] text-[#050505] font-sans font-semibold text-[8px] rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
            <span className="text-[8px] uppercase tracking-wider font-body">Bag</span>
          </button>
        </nav>
      </div>
    </>
  );
}

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'Collection', href: '#collection' },
  { name: 'Craftsmanship', href: '#craftsmanship' },
  { name: 'Raw Materials', href: '#materials' },
  { name: 'Salons', href: '#boutiques' },
  { name: 'About', href: '#about' }
];
