import React, { useState } from 'react';
import { X, Search, ArrowRight } from 'lucide-react';
import { WATCH_COLLECTION } from '../data/watches';

export default function SearchDrawer({ isOpen, onClose, onSelectWatch }) {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const results = query.trim() === ''
    ? []
    : WATCH_COLLECTION.filter(w =>
        w.name.toLowerCase().includes(query.toLowerCase()) ||
        w.category.toLowerCase().includes(query.toLowerCase()) ||
        w.caliber.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <div className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-xl animate-fade-in flex flex-col justify-between p-6 md:p-16">
      {/* Search Header */}
      <div className="max-w-4xl mx-auto w-full pt-12">
        <div className="flex items-center justify-between pb-6 border-b border-[#EDE9E1]/20">
          <div className="flex items-center space-x-4 w-full mr-6">
            <Search className="w-6 h-6 text-[#EDE9E1]/60 stroke-[1.2]" />
            <input
              type="text"
              autoFocus
              placeholder="Search timepieces, calibers, materials..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="bg-transparent border-none outline-none font-editorial text-2xl md:text-4xl text-[#EDE9E1] placeholder-[#A8A8A8]/40 w-full"
            />
          </div>
          <button
            onClick={onClose}
            className="text-[#A8A8A8] hover:text-[#EDE9E1] p-2 transition-colors focus:outline-none"
          >
            <X className="w-6 h-6 stroke-[1.5]" />
          </button>
        </div>

        {/* Suggested Quick Searches */}
        {query === '' && (
          <div className="mt-8">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#A8A8A8]/60 block mb-4">
              SUGGESTED SEARCHES
            </span>
            <div className="flex flex-wrap gap-3">
              {['Tourbillon', 'Chronograph', '18K Rose Gold', 'Titanium', 'AE-01'].map((term) => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  className="px-4 py-2 bg-[#111111] hover:bg-[#181818] border border-[#EDE9E1]/10 text-xs text-[#EDE9E1] rounded-xs transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results List */}
        {query !== '' && (
          <div className="mt-8 space-y-4 max-h-[60vh] overflow-y-auto pr-2">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#A8A8A8]/60 block mb-4">
              {results.length} TIMEPIECE{results.length !== 1 ? 'S' : ''} FOUND
            </span>
            {results.map((watch) => (
              <div
                key={watch.id}
                onClick={() => {
                  onSelectWatch(watch);
                  onClose();
                }}
                className="flex items-center justify-between p-4 bg-[#0A0A0A] hover:bg-[#111111] border border-[#EDE9E1]/10 rounded-xs cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-4">
                  <img src={watch.image} alt={watch.name} className="w-12 h-12 object-cover rounded-xs" />
                  <div>
                    <h4 className="font-editorial text-lg text-[#EDE9E1]">{watch.name}</h4>
                    <span className="text-[10px] uppercase tracking-wider text-[#A8A8A8]">{watch.category} — {watch.caliber}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-editorial text-lg text-[#EDE9E1]">{watch.price}</span>
                  <ArrowRight className="w-4 h-4 text-[#A8A8A8]" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="text-center text-[10px] uppercase tracking-[0.3em] text-[#A8A8A8]/40 pb-4">
        AETERNA HORLOGERIE GENÈVE
      </div>
    </div>
  );
}
