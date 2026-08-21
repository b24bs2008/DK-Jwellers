import React from 'react';
import { Sparkles, MessageCircle, Phone, ArrowDown, Award, ShieldCheck, Heart, Gem } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface CinematicHeroProps {
  currentLanguage: Language;
}

export const CinematicHero: React.FC<CinematicHeroProps> = ({ currentLanguage }) => {
  const t = translations[currentLanguage];

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center bg-[#070709] overflow-hidden border-b border-zinc-800">
      {/* Background Image with Dark Vignette & Gold Atmospheric Glow */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=2000"
          alt="DK Jewellers Luxury Jewellery Showcase"
          className="w-full h-full object-cover object-center opacity-30 scale-105 transform motion-safe:animate-pulse duration-[8000ms]"
        />
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/80 to-transparent" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#070709]/60 to-[#070709]" />
      </div>

      {/* Decorative Gold Ambient Lighting Orbs */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Content Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 text-center">
        {/* Royal Crown / Tagline Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16161e]/90 border border-[#D4AF37]/40 text-[#F3E5AB] text-xs font-semibold uppercase tracking-[0.25em] mb-6 shadow-xl shadow-black/60">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>{t.heroSection.tagline}</span>
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
        </div>

        {/* Cinematic Main Title */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif-luxury font-bold text-white tracking-tight leading-[1.15] max-w-4xl mx-auto">
          Timeless Jewellery,{' '}
          <span className="gold-gradient-text block sm:inline">Crafted with Elegance</span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-xl md:text-2xl text-zinc-300 font-light tracking-wide mt-5 max-w-2xl mx-auto font-serif-luxury">
          {t.heroSection.subtitle}
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8 sm:mt-10">
          {/* Explore Collections */}
          <a
            href="#collections"
            className="px-8 py-3.5 rounded-full gold-gradient-bg text-black font-bold text-sm tracking-wider uppercase shadow-xl gold-glow hover:brightness-110 transition-all flex items-center gap-2 cursor-pointer"
          >
            <span>{t.heroSection.exploreCta}</span>
            <ArrowDown className="w-4 h-4" />
          </a>

          {/* Contact DK Jewellers */}
          <a
            href="#contact"
            className="px-7 py-3.5 rounded-full bg-[#181822] hover:bg-[#232330] border border-[#D4AF37]/50 text-[#F3E5AB] font-semibold text-sm tracking-wider uppercase transition-all flex items-center gap-2"
          >
            <Phone className="w-4 h-4 text-[#D4AF37]" />
            <span>{t.heroSection.contactCta}</span>
          </a>

          {/* WhatsApp Direct */}
          <a
            href="https://wa.me/918238301782?text=Namaste%20DK%20Jewellers,%20I%20would%20like%20to%20know%20more%20about%20your%20bridal%20and%20gold%20collections."
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-full bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/50 text-[#25D366] font-semibold text-sm tracking-wider transition-all flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{t.heroSection.whatsappCta}</span>
          </a>
        </div>

        {/* 4 Trust Pillars Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-10 border-t border-zinc-800/80">
          <div className="flex flex-col items-center text-center p-3">
            <Award className="w-6 h-6 text-[#D4AF37] mb-1.5" />
            <span className="text-white font-serif-luxury font-bold text-sm sm:text-base">
              {t.heroSection.stats.yearsLegacy}
            </span>
            <span className="text-zinc-400 text-xs mt-0.5">Soni Bazar, Rajkot</span>
          </div>

          <div className="flex flex-col items-center text-center p-3">
            <ShieldCheck className="w-6 h-6 text-[#D4AF37] mb-1.5" />
            <span className="text-white font-serif-luxury font-bold text-sm sm:text-base">
              {t.heroSection.stats.hallmarkedPurity}
            </span>
            <span className="text-zinc-400 text-xs mt-0.5">916 Purity Guaranteed</span>
          </div>

          <div className="flex flex-col items-center text-center p-3">
            <Heart className="w-6 h-6 text-[#D4AF37] mb-1.5" />
            <span className="text-white font-serif-luxury font-bold text-sm sm:text-base">
              {t.heroSection.stats.happyFamilies}
            </span>
            <span className="text-zinc-400 text-xs mt-0.5">Across Gujarat & Beyond</span>
          </div>

          <div className="flex flex-col items-center text-center p-3">
            <Gem className="w-6 h-6 text-[#D4AF37] mb-1.5" />
            <span className="text-white font-serif-luxury font-bold text-sm sm:text-base">
              {t.heroSection.stats.rajkotCraft}
            </span>
            <span className="text-zinc-400 text-xs mt-0.5">Heritage Filigree & Polki</span>
          </div>
        </div>
      </div>
    </section>
  );
};
