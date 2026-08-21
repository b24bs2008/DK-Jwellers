import React from 'react';
import { Sparkles, ShieldCheck, Award, Heart, Gem, MapPin } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface RajkotStorySectionProps {
  currentLanguage: Language;
}

export const RajkotStorySection: React.FC<RajkotStorySectionProps> = ({ currentLanguage }) => {
  const t = translations[currentLanguage];

  return (
    <section id="rajkot-story" className="py-16 md:py-24 bg-[#070709] relative border-b border-zinc-800 overflow-hidden">
      {/* Background Subtle Map / Gujarat Motif */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Visual Showcase (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#D4AF37]/40 shadow-2xl gold-glow-lg aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=1200"
                alt="Rajkot Jewellery Craftsmanship"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent opacity-80" />

              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#0e0e14]/90 border border-[#D4AF37]/40 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gold-gradient-bg flex items-center justify-center text-black font-bold shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif-luxury font-bold text-white text-sm">
                      Palace Road, Soni Bazar
                    </h4>
                    <p className="text-[#E6CA65] text-xs font-medium">
                      Rajkot, Gujarat, India
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text & Heritage Story (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#F3E5AB] text-xs font-semibold uppercase tracking-wider mb-2.5">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{t.rajkotStorySection.badge}</span>
              </div>

              <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif-luxury font-bold text-white tracking-wide leading-tight">
                {t.rajkotStorySection.title}
              </h2>
              <p className="text-[#F3E5AB] text-sm sm:text-base font-light font-serif-luxury mt-2">
                {t.rajkotStorySection.subtitle}
              </p>
            </div>

            <div className="space-y-4 text-zinc-300 text-xs sm:text-sm leading-relaxed font-normal">
              <p>{t.rajkotStorySection.p1}</p>
              <p>{t.rajkotStorySection.p2}</p>
              <p>{t.rajkotStorySection.p3}</p>
            </div>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-[#121218] border border-zinc-800 hover:border-[#D4AF37]/40 transition-all">
                <div className="flex items-center gap-2.5 text-[#D4AF37] font-semibold text-sm font-serif-luxury">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{t.rajkotStorySection.pillars.trust.title}</span>
                </div>
                <p className="text-zinc-400 text-xs mt-1 leading-normal">
                  {t.rajkotStorySection.pillars.trust.desc}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#121218] border border-zinc-800 hover:border-[#D4AF37]/40 transition-all">
                <div className="flex items-center gap-2.5 text-[#D4AF37] font-semibold text-sm font-serif-luxury">
                  <Award className="w-4 h-4" />
                  <span>{t.rajkotStorySection.pillars.purity.title}</span>
                </div>
                <p className="text-zinc-400 text-xs mt-1 leading-normal">
                  {t.rajkotStorySection.pillars.purity.desc}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#121218] border border-zinc-800 hover:border-[#D4AF37]/40 transition-all">
                <div className="flex items-center gap-2.5 text-[#D4AF37] font-semibold text-sm font-serif-luxury">
                  <Gem className="w-4 h-4" />
                  <span>{t.rajkotStorySection.pillars.craftsmanship.title}</span>
                </div>
                <p className="text-zinc-400 text-xs mt-1 leading-normal">
                  {t.rajkotStorySection.pillars.craftsmanship.desc}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#121218] border border-zinc-800 hover:border-[#D4AF37]/40 transition-all">
                <div className="flex items-center gap-2.5 text-[#D4AF37] font-semibold text-sm font-serif-luxury">
                  <Heart className="w-4 h-4" />
                  <span>{t.rajkotStorySection.pillars.family.title}</span>
                </div>
                <p className="text-zinc-400 text-xs mt-1 leading-normal">
                  {t.rajkotStorySection.pillars.family.desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
