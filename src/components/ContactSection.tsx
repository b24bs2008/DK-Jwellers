import React, { useState } from 'react';
import { Phone, MessageCircle, Mail, MapPin, Clock, Send, CheckCircle2, Copy, Check } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface ContactSectionProps {
  currentLanguage: Language;
  onEnquirySubmitted?: (data: any) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ currentLanguage, onEnquirySubmitted }) => {
  const t = translations[currentLanguage];

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    category: 'bridal',
    preferredDate: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);

  const handleCopy = (num: string) => {
    navigator.clipboard.writeText(num);
    setCopiedNumber(num);
    setTimeout(() => setCopiedNumber(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      if (onEnquirySubmitted) onEnquirySubmitted(formData);
    }, 800);
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-[#09090b] relative border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#F3E5AB] text-xs font-semibold uppercase tracking-wider mb-2.5">
            <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{t.contactSection.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif-luxury font-bold text-white tracking-wide">
            {t.contactSection.title}
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm mt-1.5">
            {t.contactSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Contacts & Showroom Location Info (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Primary Phone Cards */}
            <div className="glass-card rounded-2xl p-6 border border-[#D4AF37]/40 shadow-xl space-y-4">
              <h3 className="font-serif-luxury font-bold text-white text-base flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>Call DK Jewellers Direct</span>
              </h3>

              {/* Number 1: +91 8238301782 */}
              <div className="p-4 rounded-xl bg-[#14141d] border border-zinc-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-zinc-500 uppercase tracking-wider block">
                    Showroom Desk & WhatsApp
                  </span>
                  <a
                    href="tel:+918238301782"
                    className="font-mono text-base font-bold text-[#FFF2B2] hover:text-white transition-colors"
                  >
                    +91 82383 01782
                  </a>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleCopy('+918238301782')}
                    className="p-2 rounded-lg bg-[#1f1f2c] text-zinc-400 hover:text-white transition-colors"
                    title="Copy number"
                  >
                    {copiedNumber === '+918238301782' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                  <a
                    href="tel:+918238301782"
                    className="px-3 py-2 rounded-lg gold-gradient-bg text-black font-bold text-xs"
                  >
                    Call
                  </a>
                </div>
              </div>

              {/* Number 2: +91 8849846125 */}
              <div className="p-4 rounded-xl bg-[#14141d] border border-zinc-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-zinc-500 uppercase tracking-wider block">
                    Owner & Bullion Consultation
                  </span>
                  <a
                    href="tel:+918849846125"
                    className="font-mono text-base font-bold text-[#FFF2B2] hover:text-white transition-colors"
                  >
                    +91 88498 46125
                  </a>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleCopy('+918849846125')}
                    className="p-2 rounded-lg bg-[#1f1f2c] text-zinc-400 hover:text-white transition-colors"
                    title="Copy number"
                  >
                    {copiedNumber === '+918849846125' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                  <a
                    href="tel:+918849846125"
                    className="px-3 py-2 rounded-lg gold-gradient-bg text-black font-bold text-xs"
                  >
                    Call
                  </a>
                </div>
              </div>

              {/* Direct WhatsApp Button */}
              <a
                href="https://wa.me/918238301782?text=Namaste%20DK%20Jewellers,%20I%20would%20like%20to%20visit%20your%20Rajkot%20showroom%20and%20enquire%20about%20your%20latest%20jewellery%20collection."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on Official WhatsApp (+91 82383 01782)</span>
              </a>
            </div>

            {/* Address & Timings Card */}
            <div className="glass-card rounded-2xl p-6 border border-zinc-800 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#181824] flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-white font-serif-luxury font-bold text-sm">
                    {t.contactSection.addressTitle}
                  </h4>
                  <p className="text-zinc-300 text-xs mt-1 leading-relaxed">
                    {t.contactSection.addressLine}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-800/80 flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#181824] flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-white font-serif-luxury font-bold text-sm">
                    {t.contactSection.timingsTitle}
                  </h4>
                  <p className="text-zinc-300 text-xs mt-1 leading-relaxed">
                    {t.contactSection.timingsWeek}
                    <br />
                    <span className="text-zinc-400">{t.contactSection.timingsSun}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Google Maps Embed Frame */}
            <div className="rounded-2xl overflow-hidden border border-zinc-800 aspect-[16/9] shadow-lg">
              <iframe
                title="DK Jewellers Rajkot Showroom Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14766.425316499313!2d70.7963!3d22.2986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959ca1a37c95e11%3A0xb304b4c730e70b74!2sPalace%20Rd%2C%20Soni%20Bazar%2C%20Rajkot%2C%20Gujarat%20360001!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(85%) contrast(120%)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Appointment & Jewellery Enquiry Form (7 cols) */}
          <div className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 border border-[#D4AF37]/30 shadow-2xl">
            <h3 className="text-xl sm:text-2xl font-serif-luxury font-bold text-white">
              {t.contactSection.formTitle}
            </h3>
            <p className="text-zinc-400 text-xs mt-1 mb-6">
              {t.contactSection.formSubtitle}
            </p>

            {submitted ? (
              <div className="py-12 text-center space-y-4 animate-in fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-serif-luxury font-bold text-white">
                  Enquiry Received with Honour
                </h4>
                <p className="text-zinc-300 text-xs sm:text-sm max-w-md mx-auto">
                  Thank you, <span className="text-[#F3E5AB] font-semibold">{formData.name}</span>. Our master consultant at DK Jewellers Rajkot will connect with you at <span className="font-mono text-[#F3E5AB]">{formData.phone}</span> shortly.
                </p>
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        phone: '',
                        email: '',
                        category: 'bridal',
                        preferredDate: '',
                        message: '',
                      });
                    }}
                    className="px-6 py-2.5 rounded-xl bg-[#1a1a24] text-xs text-zinc-300 hover:text-white border border-zinc-700"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
                      {t.contactSection.formName} *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ramesh Patel"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#14141c] border border-zinc-800 text-white text-xs sm:text-sm focus:outline-none focus:border-[#D4AF37] transition-all"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
                      {t.contactSection.formPhone} *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#14141c] border border-zinc-800 text-white text-xs sm:text-sm focus:outline-none focus:border-[#D4AF37] transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Category of Interest */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
                      {t.contactSection.formCategory}
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#14141c] border border-zinc-800 text-white text-xs sm:text-sm focus:outline-none focus:border-[#D4AF37] transition-all"
                    >
                      <option value="bridal">Bridal & Wedding Sets</option>
                      <option value="gold">22K / 916 Gold Jewellery</option>
                      <option value="diamond">Certified Diamond Jewellery</option>
                      <option value="silver">Pure Silver Utensils & Ornaments</option>
                      <option value="coins">24K Gold & Silver Bullion Coins</option>
                      <option value="custom">Custom Order / Karigari</option>
                    </select>
                  </div>

                  {/* Preferred Date */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
                      {t.contactSection.formDate}
                    </label>
                    <input
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#14141c] border border-zinc-800 text-white text-xs sm:text-sm focus:outline-none focus:border-[#D4AF37] transition-all"
                    />
                  </div>
                </div>

                {/* Email (Optional) */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
                    {t.contactSection.formEmail} (Optional)
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#14141c] border border-zinc-800 text-white text-xs sm:text-sm focus:outline-none focus:border-[#D4AF37] transition-all"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
                    {t.contactSection.formMessage}
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about the occasion, approximate weight or design specifications you are looking for..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#14141c] border border-zinc-800 text-white text-xs sm:text-sm focus:outline-none focus:border-[#D4AF37] transition-all"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 rounded-xl gold-gradient-bg text-black font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-110 shadow-lg transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Sending Enquiry...' : t.contactSection.formSubmit}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
