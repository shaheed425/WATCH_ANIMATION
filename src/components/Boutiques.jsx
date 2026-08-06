import React, { useState } from 'react';
import { MapPin, Calendar, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Boutiques({ onBookAppointment }) {
  const [selectedCity, setSelectedCity] = useState('Geneva');

  const boutiques = [
    {
      city: 'Geneva',
      name: 'Flagship Atelier Place du Rhône',
      address: 'Rue du Rhône 42, 1204 Genève, Switzerland',
      hours: 'Mon – Sat: 10:00 – 19:00',
      phone: '+41 22 819 9000',
      image: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?q=80&w=1000&auto=format&fit=crop'
    },
    {
      city: 'Paris',
      name: 'Place Vendôme Salon',
      address: '14 Place Vendôme, 75001 Paris, France',
      hours: 'Mon – Sat: 10:30 – 19:30',
      phone: '+33 1 42 68 55 00',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1000&auto=format&fit=crop'
    },
    {
      city: 'New York',
      name: 'Madison Avenue Boutique',
      address: '745 Madison Ave, New York, NY 10065',
      hours: 'Mon – Sat: 10:00 – 18:00',
      phone: '+1 212 555 0192',
      image: 'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?q=80&w=1000&auto=format&fit=crop'
    },
    {
      city: 'Tokyo',
      name: 'Ginza Six Private Lounge',
      address: '6-10-1 Ginza, Chuo-ku, Tokyo 104-0061',
      hours: 'Daily: 11:00 – 20:00',
      phone: '+81 3 5555 0143',
      image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1000&auto=format&fit=crop'
    },
    {
      city: 'Dubai',
      name: 'The Dubai Mall Haute Horlogerie',
      address: 'Financial Center Rd, Downtown Dubai',
      hours: 'Daily: 10:00 – 23:00',
      phone: '+971 4 333 8899',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1000&auto=format&fit=crop'
    }
  ];

  const currentBoutique = boutiques.find(b => b.city === selectedCity);

  return (
    <section id="boutiques" className="py-28 md:py-36 bg-[#050505] relative border-t border-[#EDE9E1]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-[11px] uppercase tracking-[0.35em] text-[#A8A8A8] font-body block mb-3">
            GLOBAL ATELIERS & SALONS
          </span>
          <h2 className="font-editorial text-4xl md:text-6xl font-light text-[#EDE9E1] tracking-tight">
            Visit Our Private Salons
          </h2>
          <p className="text-xs text-[#A8A8A8] font-body font-light mt-3">
            Experience our master horologists in an intimate, private consultation environment.
          </p>
        </div>

        {/* City Selector Tabs */}
        <div className="flex items-center space-x-6 md:space-x-10 mb-12 border-b border-[#EDE9E1]/10 pb-4 overflow-x-auto">
          {boutiques.map((b) => (
            <button
              key={b.city}
              onClick={() => setSelectedCity(b.city)}
              className={`text-xs uppercase tracking-[0.25em] transition-all duration-300 pb-2 relative focus:outline-none whitespace-nowrap ${
                selectedCity === b.city
                  ? 'text-[#EDE9E1] font-normal after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[#EDE9E1]'
                  : 'text-[#A8A8A8]/50 hover:text-[#A8A8A8]'
              }`}
            >
              {b.city}
            </button>
          ))}
        </div>

        {/* Boutique Card & Image Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#0A0A0A] border border-[#EDE9E1]/10 rounded-sm p-8 md:p-12">
          {/* Image */}
          <div className="lg:col-span-6 aspect-[16/10] overflow-hidden rounded-xs relative">
            <img
              src={currentBoutique.image}
              alt={currentBoutique.name}
              className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60"></div>
            <div className="absolute bottom-4 left-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-[#EDE9E1] bg-[#050505]/80 backdrop-blur-sm px-3 py-1.5 rounded-xs border border-[#EDE9E1]/20">
              <MapPin className="w-3 h-3 text-[#EDE9E1]" />
              <span>{currentBoutique.city} Salon</span>
            </div>
          </div>

          {/* Details & Appointment Action */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-[9px] uppercase tracking-[0.3em] text-[#A8A8A8] block mb-1">
                PRIVATE HOROLOGICAL SALON
              </span>
              <h3 className="font-editorial text-3xl md:text-4xl text-[#EDE9E1] font-light">
                {currentBoutique.name}
              </h3>
            </div>

            <div className="space-y-3 text-xs font-body text-[#A8A8A8] border-y border-[#EDE9E1]/10 py-6">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#EDE9E1] shrink-0 mt-0.5" />
                <span>{currentBoutique.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#EDE9E1] shrink-0" />
                <span>{currentBoutique.hours}</span>
              </div>
            </div>

            <p className="text-xs text-[#A8A8A8] font-body font-light leading-relaxed">
              Book a 1-on-1 private viewing session with our resident Master Watchmaker. Complimentary champagne tasting and personalized timepieces exhibition included.
            </p>

            <button
              onClick={() => onBookAppointment(currentBoutique)}
              className="w-full md:w-auto px-8 py-4 bg-[#EDE9E1] hover:bg-white text-[#050505] text-xs uppercase tracking-[0.25em] font-body transition-colors font-medium flex items-center justify-center gap-3 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Request Private Appointment</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
