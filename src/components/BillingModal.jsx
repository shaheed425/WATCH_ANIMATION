import React, { useState } from 'react';
import { X, Printer, Download, ShieldCheck, CheckCircle2, CreditCard, Receipt } from 'lucide-react';

export default function BillingModal({ isOpen, onClose, cartItems, onClearCart }) {
  const [paymentStatus, setPaymentStatus] = useState('review'); // 'review' | 'success'
  const [customerInfo, setCustomerInfo] = useState({
    name: 'Lord Alexander Wright',
    email: 'a.wright@private-wealth.ch',
    address: 'Bahnhofstrasse 45, 8001 Zürich',
    paymentMethod: 'Amex Black Centurion'
  });

  if (!isOpen) return null;

  const invoiceNumber = `AE-INV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const invoiceDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const subtotal = cartItems.reduce((acc, item) => {
    const numericPrice = parseFloat(item.price.replace(/[^0-9.]/g, ''));
    return acc + (isNaN(numericPrice) ? 0 : numericPrice);
  }, 0);

  const vatTax = subtotal * 0.077; // Swiss VAT 7.7%
  const grandTotal = subtotal + vatTax;

  const handlePrint = () => {
    window.print();
  };

  const handleCompletePayment = () => {
    setPaymentStatus('success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050505]/90 backdrop-blur-xl animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#0A0A0A] border border-[#EDE9E1]/20 rounded-sm p-8 md:p-12 text-[#EDE9E1] shadow-2xl my-auto print:border-none print:bg-white print:text-black">
        {/* Close Button (Hidden on print) */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-[#A8A8A8] hover:text-[#EDE9E1] p-2 transition-colors focus:outline-none print:hidden"
        >
          <X className="w-5 h-5 stroke-[1.5]" />
        </button>

        {paymentStatus === 'review' ? (
          <div className="space-y-8">
            {/* Header / Brand Mark */}
            <div className="flex items-center justify-between border-b border-[#EDE9E1]/15 pb-6">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 border border-[#EDE9E1]/40 rounded-full flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-[#EDE9E1] rounded-full"></div>
                </div>
                <div>
                  <span className="font-editorial text-2xl tracking-[0.25em] text-[#EDE9E1] uppercase font-light">
                    AETERNA
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.3em] text-[#A8A8A8] block">
                    Manufacture d'Horlogerie Genève
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#A8A8A8] block">OFFICIAL INVOICE</span>
                <span className="font-mono text-sm text-[#EDE9E1] font-light">{invoiceNumber}</span>
                <span className="text-[10px] text-[#A8A8A8] block">{invoiceDate}</span>
              </div>
            </div>

            {/* Customer Billing Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#111111] p-6 rounded-xs border border-[#EDE9E1]/10 text-xs font-body">
              <div>
                <span className="text-[9px] uppercase tracking-wider text-[#A8A8A8]/60 block mb-1">Billed To</span>
                <p className="font-editorial text-base text-[#EDE9E1]">{customerInfo.name}</p>
                <p className="text-[#A8A8A8]">{customerInfo.email}</p>
                <p className="text-[#A8A8A8]">{customerInfo.address}</p>
              </div>
              <div className="md:text-right">
                <span className="text-[9px] uppercase tracking-wider text-[#A8A8A8]/60 block mb-1">Payment Channel</span>
                <p className="text-[#EDE9E1] font-medium">{customerInfo.paymentMethod}</p>
                <p className="text-[#A8A8A8] text-[10px]">Geneva Vault Escrow Secured</p>
                <span className="inline-block mt-2 px-2 py-0.5 bg-[#EDE9E1]/10 text-[#EDE9E1] border border-[#EDE9E1]/20 text-[9px] uppercase tracking-wider">
                  Geneva Seal Authenticated
                </span>
              </div>
            </div>

            {/* Itemized Table */}
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#A8A8A8] block mb-3">
                Itemized Timepiece Acquisition
              </span>
              <div className="border border-[#EDE9E1]/10 rounded-xs overflow-hidden">
                <table className="w-full text-left text-xs font-body">
                  <thead className="bg-[#111111] text-[#A8A8A8] border-b border-[#EDE9E1]/10 uppercase text-[9px] tracking-wider">
                    <tr>
                      <th className="p-3">Timepiece & Caliber</th>
                      <th className="p-3">Serial No.</th>
                      <th className="p-3 text-right">Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDE9E1]/5">
                    {cartItems.map((item, idx) => (
                      <tr key={idx} className="hover:bg-[#111111]/50">
                        <td className="p-3">
                          <div className="font-editorial text-sm text-[#EDE9E1]">{item.name}</div>
                          <div className="text-[10px] text-[#A8A8A8]">{item.caliber}</div>
                        </td>
                        <td className="p-3 font-mono text-[10px] text-[#A8A8A8]">
                          AE-2026-{(idx + 1).toString().padStart(3, '0')}/250
                        </td>
                        <td className="p-3 text-right font-editorial text-sm text-[#EDE9E1]">
                          {item.price}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Financial Summary */}
            <div className="border-t border-[#EDE9E1]/10 pt-4 space-y-2 text-xs font-body">
              <div className="flex justify-between text-[#A8A8A8]">
                <span>Subtotal Net</span>
                <span className="font-editorial text-sm text-[#EDE9E1]">
                  ${subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between text-[#A8A8A8]">
                <span>Swiss Federal VAT (7.7%)</span>
                <span>${vatTax.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-[#A8A8A8]">
                <span>Insured Armored Transport</span>
                <span className="text-[#EDE9E1]">COMPLIMENTARY</span>
              </div>
              <div className="flex justify-between text-base font-editorial text-[#EDE9E1] border-t border-[#EDE9E1]/20 pt-3">
                <span className="uppercase text-xs font-body tracking-[0.2em]">Total Amount Due</span>
                <span className="text-xl">
                  ${grandTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-[#EDE9E1]/10 print:hidden">
              <button
                onClick={handlePrint}
                className="flex-1 py-3.5 border border-[#EDE9E1]/30 hover:border-[#EDE9E1] text-[#EDE9E1] text-xs uppercase tracking-[0.2em] font-body transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Export Bill</span>
              </button>

              <button
                onClick={handleCompletePayment}
                className="flex-1 py-3.5 bg-[#EDE9E1] hover:bg-white text-[#050505] text-xs uppercase tracking-[0.2em] font-body transition-colors font-medium flex items-center justify-center gap-2 cursor-pointer"
              >
                <Receipt className="w-4 h-4" />
                <span>Confirm & Issue Bill</span>
              </button>
            </div>
          </div>
        ) : (
          /* Payment Success State */
          <div className="py-12 text-center space-y-6">
            <CheckCircle2 className="w-16 h-16 text-[#EDE9E1] mx-auto stroke-[1.2] animate-bounce" />
            <h3 className="font-editorial text-4xl text-[#EDE9E1]">Bill Issued & Authenticated</h3>
            <p className="text-xs text-[#A8A8A8] max-w-md mx-auto font-body font-light leading-relaxed">
              Official invoice <span className="font-mono text-[#EDE9E1]">{invoiceNumber}</span> has been finalized. Your physical Certificate of Authenticity and Geneva Seal warranty card will accompany armored delivery.
            </p>

            <div className="bg-[#111111] p-4 rounded-xs border border-[#EDE9E1]/10 max-w-sm mx-auto text-xs font-mono text-[#EDE9E1]">
              STATUS: PAID & ESCROW CLEARED
            </div>

            <div className="flex justify-center gap-4 pt-4">
              <button
                onClick={handlePrint}
                className="px-6 py-3 border border-[#EDE9E1]/30 text-xs uppercase tracking-[0.2em] text-[#EDE9E1] hover:bg-[#EDE9E1] hover:text-[#050505] transition-colors flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF Receipt</span>
              </button>
              <button
                onClick={() => {
                  onClearCart();
                  onClose();
                  setPaymentStatus('review');
                }}
                className="px-6 py-3 bg-[#EDE9E1] text-[#050505] text-xs uppercase tracking-[0.2em] hover:bg-white transition-colors"
              >
                Return to Atelier
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
