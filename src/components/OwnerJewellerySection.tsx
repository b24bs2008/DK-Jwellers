import React from 'react';
import { Sparkles, Shield, MessageCircle, ExternalLink, PlusCircle } from 'lucide-react';
import { JewelleryProduct, Language } from '../types';
import { translations } from '../translations';

interface OwnerJewellerySectionProps {
  products: JewelleryProduct[];
  currentLanguage: Language;
  onOpenOwnerPortal: () => void;
  onSelectProductDetails: (product: JewelleryProduct) => void;
  onEnquireProduct: (product: JewelleryProduct) => void;
}

export const OwnerJewellerySection: React.FC<OwnerJewellerySectionProps> = ({
  products,
  currentLanguage,
  onOpenOwnerPortal,
  onSelectProductDetails,
  onEnquireProduct,
}) => {
  const t = translations[currentLanguage];
  const ownerUploaded = products.filter((p) => p.isOwnerUploaded && p.isVisible);

  return (
    <section id="owner-showcase" className="py-14 md:py-20 bg-[#09090b] relative border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-2.5">
              <Shield className="w-3.5 h-3.5 text-emerald-400" />
              <span>{t.ownerSection.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif-luxury font-bold text-white tracking-wide">
              {t.ownerSection.title}
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm mt-1.5 max-w-xl">
              {t.ownerSection.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenOwnerPortal}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#181822] hover:bg-[#222230] border border-[#D4AF37]/40 text-xs font-semibold text-[#F3E5AB] transition-all"
            >
              <PlusCircle className="w-4 h-4 text-[#D4AF37]" />
              <span>Add / Manage Jewellery</span>
            </button>
          </div>
        </div>

        {ownerUploaded.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ownerUploaded.map((prod) => (
              <div
                key={prod.id}
                onClick={() => onSelectProductDetails(prod)}
                className="glass-card rounded-2xl overflow-hidden group cursor-pointer border border-emerald-500/30 hover:border-emerald-500/70 transition-all flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] bg-[#121217] overflow-hidden">
                  <img
                    src={prod.images[0]}
                    alt={prod.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-emerald-500 text-black text-[10px] font-black uppercase tracking-wider">
                    Fresh in Showroom
                  </div>
                  <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded-md bg-black/80 text-[#F3E5AB] text-[10px] font-mono">
                    {prod.purity} • {prod.weightGrams}g
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-serif-luxury font-bold text-white text-base group-hover:text-emerald-300 transition-colors">
                      {prod.name}
                    </h3>
                    <p className="text-zinc-400 text-xs mt-1 line-clamp-2">
                      {prod.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-zinc-800 flex items-center justify-between">
                    <span className="font-serif-luxury text-sm font-bold text-[#FFF2B2]">
                      {prod.priceOnRequest || !prod.price ? 'Price on Request' : `₹${prod.price.toLocaleString('en-IN')}`}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEnquireProduct(prod);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-emerald-500 text-black text-xs font-bold hover:brightness-110"
                    >
                      Enquire Piece
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-2xl bg-[#111116] border border-dashed border-zinc-800 text-center flex flex-col items-center justify-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#1c1c28] flex items-center justify-center text-[#D4AF37]">
              <Sparkles className="w-6 h-6" />
            </div>
            <h4 className="text-base font-serif-luxury font-bold text-white">
              Daily Real-Time Showroom Updates
            </h4>
            <p className="text-zinc-400 text-xs max-w-md">
              The showroom manager updates our exclusive walk-in showcase daily. Authenticated owners can click &quot;Add / Manage Jewellery&quot; to upload live photos directly from mobile or desktop.
            </p>
            <button
              type="button"
              onClick={onOpenOwnerPortal}
              className="mt-2 px-4 py-2 rounded-xl gold-gradient-bg text-black font-bold text-xs"
            >
              Open Owner Dashboard
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
