import React from 'react';
import { Star, ShieldCheck, Quote, Sparkles } from 'lucide-react';
import { INITIAL_REVIEWS } from '../data/products';
import { Language } from '../types';
import { translations } from '../translations';

interface ReviewsSectionProps {
  currentLanguage: Language;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ currentLanguage }) => {
  const t = translations[currentLanguage];

  return (
    <section id="reviews" className="py-14 md:py-20 bg-[#0c0c10] relative border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#F3E5AB] text-xs font-semibold uppercase tracking-wider mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{t.reviewsSection.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif-luxury font-bold text-white tracking-wide">
            {t.reviewsSection.title}
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm mt-1.5">
            {t.reviewsSection.subtitle}
          </p>

          {/* Rating Summary Pill */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#181822] border border-[#D4AF37]/40 mt-4 shadow-lg">
            <div className="flex items-center gap-1 text-[#D4AF37]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
              ))}
            </div>
            <span className="text-white font-bold text-sm">4.9 / 5.0</span>
            <span className="text-zinc-500 text-xs">|</span>
            <span className="text-zinc-400 text-xs">500+ Verified Patron Reviews</span>
          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {INITIAL_REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="glass-card rounded-2xl p-6 border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 transition-all flex flex-col justify-between space-y-4 relative group shadow-lg"
            >
              <div className="space-y-3">
                {/* Top: Stars & Quote Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-[#D4AF37]/30 group-hover:text-[#D4AF37]/60 transition-colors" />
                </div>

                {/* Comment */}
                <p className="text-zinc-300 text-xs leading-relaxed italic">
                  &quot;{rev.comment}&quot;
                </p>
              </div>

              {/* Author & Verification Footer */}
              <div className="pt-3 border-t border-zinc-800/80">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-serif-luxury font-bold text-white text-xs sm:text-sm">
                      {rev.author}
                    </h4>
                    <p className="text-zinc-400 text-[11px]">{rev.location}</p>
                  </div>
                  {rev.verified && (
                    <span className="p-1 rounded-full bg-emerald-500/20 text-emerald-400" title="Verified Customer">
                      <ShieldCheck className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>

                <div className="mt-2 text-[10px] text-[#D4AF37] font-mono">
                  Purchased: {rev.jewelleryType}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
