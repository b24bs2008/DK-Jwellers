import React from 'react';
import { Sparkles, ArrowRight, MessageCircle } from 'lucide-react';
import { JewelleryProduct, Language } from '../types';
import { translations } from '../translations';

interface NewArrivalsSectionProps {
  products: JewelleryProduct[];
  currentLanguage: Language;
  onSelectProductDetails: (product: JewelleryProduct) => void;
  onEnquireProduct: (product: JewelleryProduct) => void;
}

export const NewArrivalsSection: React.FC<NewArrivalsSectionProps> = ({
  products,
  currentLanguage,
  onSelectProductDetails,
  onEnquireProduct,
}) => {
  const t = translations[currentLanguage];
  const newArrivals = products.filter((p) => p.isNewArrival && p.isVisible).slice(0, 4);

  if (newArrivals.length === 0) return null;

  return (
    <section id="new-arrivals" className="py-14 md:py-20 bg-[#0c0c10] relative border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#F3E5AB] text-xs font-semibold uppercase tracking-wider mb-2.5">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{t.newArrivalsSection.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif-luxury font-bold text-white tracking-wide">
              {t.newArrivalsSection.title}
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm mt-1.5 max-w-xl">
              {t.newArrivalsSection.subtitle}
            </p>
          </div>

          <a
            href="#collections"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#D4AF37] hover:text-[#FFF5D0] transition-colors"
          >
            <span>{t.newArrivalsSection.viewCollection}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* 4-Item Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectProductDetails(item)}
              className="glass-card rounded-2xl overflow-hidden group cursor-pointer border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 transition-all flex flex-col justify-between"
            >
              <div className="relative aspect-square overflow-hidden bg-[#121217]">
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full gold-gradient-bg text-black text-[10px] font-black uppercase tracking-wider shadow-md">
                  NEW
                </span>
                <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded-md bg-black/80 text-[#F3E5AB] text-[10px] font-mono backdrop-blur-sm border border-[#D4AF37]/30">
                  {item.purity}
                </span>
              </div>

              <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
                <div>
                  <h3 className="font-serif-luxury font-bold text-white text-sm group-hover:text-[#F3E5AB] transition-colors line-clamp-1">
                    {item.name}
                  </h3>
                  <p className="text-zinc-400 text-[11px] mt-1 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between">
                  <span className="text-xs font-serif-luxury font-bold text-[#FFF2B2]">
                    {item.priceOnRequest || !item.price ? 'Price on Request' : `₹${item.price.toLocaleString('en-IN')}`}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEnquireProduct(item);
                    }}
                    className="px-2.5 py-1 rounded-md gold-gradient-bg text-black text-[11px] font-bold hover:brightness-110"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
