import React from 'react';
import { X, Trash2, ShieldCheck, Lock, Receipt } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cartItems, onRemoveItem, onOpenBilling }) {
  if (!isOpen) return null;

  const total = cartItems.reduce((acc, item) => {
    const numericPrice = parseFloat(item.price.replace(/[^0-9.]/g, ''));
    return acc + (isNaN(numericPrice) ? 0 : numericPrice);
  }, 0);

  const formattedTotal = `$${total.toLocaleString('en-US', { minimumFractionDigits: 0 })}`;

  return (
    <div className="fixed inset-0 z-50 bg-[#050505]/80 backdrop-blur-md animate-fade-in flex justify-end">
      {/* Slide-in Container */}
      <div className="w-full max-w-md bg-[#0A0A0A] border-l border-[#EDE9E1]/20 h-full flex flex-col justify-between p-6 md:p-8 text-[#EDE9E1] shadow-2xl">
        {/* Drawer Header */}
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-[#EDE9E1]/10">
            <div>
              <span className="text-[9px] uppercase tracking-[0.3em] text-[#A8A8A8] block">
                PRIVATE RESERVATION
              </span>
              <h3 className="font-editorial text-2xl text-[#EDE9E1] font-light">
                Shopping Bag ({cartItems.length})
              </h3>
            </div>
            <button
              onClick={onClose}
              className="text-[#A8A8A8] hover:text-[#EDE9E1] p-2 transition-colors focus:outline-none cursor-pointer"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          {/* Cart Items List */}
          {cartItems.length === 0 ? (
            <div className="py-20 text-center text-[#A8A8A8]/60 font-body text-xs tracking-wider">
              Your bag is currently empty.
            </div>
          ) : (
            <div className="space-y-6 py-6 max-h-[55vh] overflow-y-auto pr-2">
              {cartItems.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="flex items-center justify-between bg-[#111111] p-4 rounded-xs border border-[#EDE9E1]/10"
                >
                  <div className="flex items-center gap-4">
                    <img src={item.image} alt={item.name} className="w-14 h-14 object-cover rounded-xs" />
                    <div>
                      <h4 className="font-editorial text-base text-[#EDE9E1] font-light">{item.name}</h4>
                      <span className="text-[10px] text-[#A8A8A8] block">{item.caliber}</span>
                      <span className="font-editorial text-sm text-[#EDE9E1] mt-1 block">{item.price}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => onRemoveItem(index)}
                    className="text-[#A8A8A8]/60 hover:text-red-400 p-2 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4 stroke-[1.5]" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Checkout & Billing Trigger */}
        {cartItems.length > 0 && (
          <div className="border-t border-[#EDE9E1]/10 pt-6 space-y-4">
            <div className="flex items-center justify-between text-xs font-body">
              <span className="uppercase tracking-[0.2em] text-[#A8A8A8]">Total Estimated Value</span>
              <span className="font-editorial text-xl text-[#EDE9E1] font-light">{formattedTotal}</span>
            </div>

            <button
              onClick={() => {
                onClose();
                onOpenBilling();
              }}
              className="w-full py-4 bg-[#EDE9E1] hover:bg-white text-[#050505] text-xs uppercase tracking-[0.25em] font-body transition-colors font-medium text-center focus:outline-none flex items-center justify-center gap-2 cursor-pointer"
            >
              <Receipt className="w-4 h-4" />
              <span>Generate Billing Invoice</span>
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-[#A8A8A8]/60 text-center font-body">
              <ShieldCheck className="w-3 h-3 text-[#EDE9E1]" /> Complimentary Insured Express Delivery
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
