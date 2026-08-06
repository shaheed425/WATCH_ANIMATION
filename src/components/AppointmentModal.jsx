import React, { useState } from 'react';
import { X, Calendar, Clock, CheckCircle2 } from 'lucide-react';

export default function AppointmentModal({ boutique, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '14:00',
    notes: ''
  });

  if (!boutique) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050505]/90 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-xl bg-[#0A0A0A] border border-[#EDE9E1]/20 rounded-sm p-8 md:p-10 text-[#EDE9E1] shadow-2xl my-auto">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-[#A8A8A8] hover:text-[#EDE9E1] p-2 transition-colors focus:outline-none"
        >
          <X className="w-5 h-5 stroke-[1.5]" />
        </button>

        {!submitted ? (
          <div>
            <span className="text-[9px] uppercase tracking-[0.3em] text-[#A8A8A8] block mb-1">
              PRIVATE CONSULTATION
            </span>
            <h3 className="font-editorial text-2xl md:text-3xl text-[#EDE9E1] font-light mb-2">
              Reserve Appointment at {boutique.city}
            </h3>
            <p className="text-xs text-[#A8A8A8] font-body font-light mb-6 border-b border-[#EDE9E1]/10 pb-4">
              {boutique.name} — {boutique.address}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-body">
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#A8A8A8] mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Lord Alexander Wright"
                  className="w-full bg-[#111111] border border-[#EDE9E1]/15 rounded-xs p-3 text-[#EDE9E1] outline-none focus:border-[#EDE9E1]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#A8A8A8] mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alexander@domain.com"
                    className="w-full bg-[#111111] border border-[#EDE9E1]/15 rounded-xs p-3 text-[#EDE9E1] outline-none focus:border-[#EDE9E1]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#A8A8A8] mb-1">Telephone</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+41 79 123 4567"
                    className="w-full bg-[#111111] border border-[#EDE9E1]/15 rounded-xs p-3 text-[#EDE9E1] outline-none focus:border-[#EDE9E1]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#A8A8A8] mb-1">Preferred Date</label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-[#111111] border border-[#EDE9E1]/15 rounded-xs p-3 text-[#EDE9E1] outline-none focus:border-[#EDE9E1]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#A8A8A8] mb-1">Time Slot</label>
                  <select
                    value={formData.time}
                    onChange={e => setFormData({ ...formData, time: e.target.value })}
                    className="w-full bg-[#111111] border border-[#EDE9E1]/15 rounded-xs p-3 text-[#EDE9E1] outline-none focus:border-[#EDE9E1]"
                  >
                    <option value="11:00">11:00 AM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="16:00">04:00 PM</option>
                    <option value="18:00">06:00 PM</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#EDE9E1] hover:bg-white text-[#050505] text-xs uppercase tracking-[0.25em] font-body transition-colors font-medium text-center focus:outline-none cursor-pointer mt-4"
              >
                Confirm Salon Reservation
              </button>
            </form>
          </div>
        ) : (
          <div className="py-12 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#EDE9E1] mx-auto stroke-[1.2]" />
            <h3 className="font-editorial text-3xl text-[#EDE9E1]">Reservation Requested</h3>
            <p className="text-xs text-[#A8A8A8] max-w-sm mx-auto font-body font-light leading-relaxed">
              Thank you, {formData.name}. Our Master Horologist at the {boutique.city} Salon will contact you personally within 2 hours to confirm your private appointment.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-3 border border-[#EDE9E1]/30 text-xs uppercase tracking-[0.2em] text-[#EDE9E1] hover:bg-[#EDE9E1] hover:text-[#050505] transition-colors mt-4"
            >
              Close Window
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
