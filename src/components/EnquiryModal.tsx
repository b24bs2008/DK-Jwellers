import React, { useState } from 'react';
import { X, Send, CheckCircle2, Phone, MessageCircle, Calendar, Sparkles } from 'lucide-react';
import { JewelleryProduct, Language } from '../types';
import { translations } from '../translations';

interface EnquiryModalProps {
  product: JewelleryProduct | null;
  currentLanguage: Language;
  onClose: () => void;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  product,
  currentLanguage,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [note, setNote] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const t = translations[currentLanguage];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#121218] border border-[#D4AF37]/40 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-zinc-900 text-zinc-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-serif-luxury font-bold text-white">
              Appointment Request Confirmed
            </h3>
            <p className="text-zinc-300 text-xs sm:text-sm">
              Thank you, <span className="text-[#F3E5AB] font-semibold">{name}</span>. DK Jewellers Rajkot will connect with you at <span className="font-mono text-[#F3E5AB]">{phone}</span> to finalize your viewing.
            </p>
            <div className="pt-4 flex justify-center gap-3">
              <a
                href={`https://wa.me/918238301782?text=Namaste%20DK%20Jewellers,%20I%20have%20submitted%20an%20enquiry%20for%20${encodeURIComponent(
                  product ? product.name : 'Showroom Jewellery'
                )}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-[#25D366] text-black font-bold text-xs flex items-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4" />
                Notify on WhatsApp
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300 text-xs hover:text-white"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#F3E5AB] text-xs font-semibold uppercase mb-3">
              <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              <span>VIP Showroom Appointment</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-serif-luxury font-bold text-white">
              {product ? `Enquire: ${product.name}` : 'Book Private Consultation'}
            </h3>
            <p className="text-zinc-400 text-xs mt-1 mb-6">
              Experience the luxury of DK Jewellers at Palace Road, Soni Bazar, Rajkot.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Anandbhai Parekh"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#181822] border border-zinc-700 text-white text-xs sm:text-sm focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  Phone Number (WhatsApp Preferred) *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 82383 01782"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#181822] border border-zinc-700 text-white text-xs sm:text-sm focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  Preferred Visit Date
                </label>
                <input
                  type="date"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#181822] border border-zinc-700 text-white text-xs sm:text-sm focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  Special Notes / Custom Requirements
                </label>
                <textarea
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Inquiring for bridal set, approx 80 grams 22K 916 gold..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#181822] border border-zinc-700 text-white text-xs sm:text-sm focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl gold-gradient-bg text-black font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-110 shadow-lg"
              >
                <Send className="w-4 h-4" />
                <span>Confirm Appointment</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
