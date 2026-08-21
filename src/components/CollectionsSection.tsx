import React, { useState } from 'react';
import { Sparkles, MessageCircle, Phone, Share2, Eye, ShieldCheck, Check, Heart } from 'lucide-react';
import { JewelleryProduct, Language } from '../types';
import { translations } from '../translations';

interface CollectionsSectionProps {
  products: JewelleryProduct[];
  currentLanguage: Language;
  onEnquireProduct: (product: JewelleryProduct) => void;
  onSelectProductDetails: (product: JewelleryProduct) => void;
}

export const CollectionsSection: React.FC<CollectionsSectionProps> = ({
  products,
  currentLanguage,
  onEnquireProduct,
  onSelectProductDetails,
}) => {
  const t = translations[currentLanguage];
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: t.collectionsSection.categories.all },
    { id: 'gold', label: t.collectionsSection.categories.gold },
    { id: 'silver', label: t.collectionsSection.categories.silver },
    { id: 'diamond', label: t.collectionsSection.categories.diamond },
    { id: 'bridal', label: t.collectionsSection.categories.bridal },
    { id: 'wedding', label: t.collectionsSection.categories.wedding },
    { id: 'dailyWear', label: t.collectionsSection.categories.dailyWear },
    { id: 'mens', label: t.collectionsSection.categories.mens },
    { id: 'kids', label: t.collectionsSection.categories.kids },
    { id: 'temple', label: t.collectionsSection.categories.temple },
    { id: 'custom', label: t.collectionsSection.categories.custom },
    { id: 'newArrivals', label: t.collectionsSection.categories.newArrivals },
  ];

  const filteredProducts = products.filter((p) => {
    if (!p.isVisible) return false;
    if (activeCategory === 'all') return true;
    if (activeCategory === 'newArrivals') return p.isNewArrival;
    return p.category.toLowerCase() === activeCategory.toLowerCase();
  });

  const handleShare = async (e: React.MouseEvent, prod: JewelleryProduct) => {
    e.stopPropagation();
    const shareData = {
      title: `${prod.name} | DK Jewellers Rajkot`,
      text: `${prod.name} (${prod.purity}, ${prod.weightGrams}g) from DK Jewellers, Rajkot.`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        // Fallback to clipboard
        navigator.clipboard.writeText(`${prod.name} - DK Jewellers Rajkot: ${window.location.href}`);
        setCopiedId(prod.id);
        setTimeout(() => setCopiedId(null), 2500);
      }
    } else {
      navigator.clipboard.writeText(`${prod.name} - DK Jewellers Rajkot: ${window.location.href}`);
      setCopiedId(prod.id);
      setTimeout(() => setCopiedId(null), 2500);
    }
  };

  const getWhatsAppLink = (prod: JewelleryProduct) => {
    const text = encodeURIComponent(
      `Namaste DK Jewellers! I am interested in "${prod.name}" (${prod.purity}${
        prod.weightGrams ? `, Approx ${prod.weightGrams}g` : ''
      }). Please share current pricing, making charges, and showroom availability.`
    );
    return `https://wa.me/918238301782?text=${text}`;
  };

  return (
    <section id="collections" className="py-14 md:py-20 bg-[#09090b] relative border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#F3E5AB] text-xs font-semibold uppercase tracking-wider mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{t.collectionsSection.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif-luxury font-bold text-white tracking-wide">
            {t.collectionsSection.title}
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm mt-2">
            {t.collectionsSection.subtitle}
          </p>
        </div>

        {/* Category Filter Horizontal Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none justify-start lg:justify-center">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-medium transition-all ${
                activeCategory === cat.id
                  ? 'gold-gradient-bg text-black font-bold shadow-lg shadow-[#D4AF37]/20 scale-105'
                  : 'bg-[#181822] text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProducts.map((prod) => (
            <div
              key={prod.id}
              onClick={() => onSelectProductDetails(prod)}
              className="glass-card glass-card-hover rounded-2xl overflow-hidden group cursor-pointer flex flex-col justify-between border border-[#D4AF37]/20 hover:border-[#D4AF37]/60"
            >
              {/* Product Image Stage */}
              <div className="relative aspect-[4/3] bg-[#121217] overflow-hidden">
                <img
                  src={prod.images[0]}
                  alt={prod.name}
                  className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d12] via-transparent to-transparent opacity-80" />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                  {prod.isNewArrival && (
                    <span className="px-2.5 py-0.5 rounded-full gold-gradient-bg text-black text-[10px] font-black uppercase tracking-wider shadow-md">
                      New Arrival
                    </span>
                  )}
                  {prod.isOwnerUploaded && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-semibold backdrop-blur-sm">
                      Showroom Piece
                    </span>
                  )}
                </div>

                {/* Quick Purity Tag */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between z-10">
                  <span className="px-2.5 py-1 rounded-md bg-[#101018]/90 border border-[#D4AF37]/40 text-[#F3E5AB] text-[11px] font-mono font-semibold backdrop-blur-sm">
                    {prod.purity}
                  </span>

                  {prod.weightGrams && (
                    <span className="px-2 py-1 rounded-md bg-black/70 text-zinc-300 text-[11px] font-mono backdrop-blur-sm">
                      {prod.weightGrams}g
                    </span>
                  )}
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-base sm:text-lg font-serif-luxury font-bold text-white group-hover:text-[#F3E5AB] transition-colors leading-snug line-clamp-1">
                    {prod.name}
                  </h3>
                  <p className="text-zinc-400 text-xs mt-1.5 line-clamp-2 leading-relaxed">
                    {prod.description}
                  </p>
                </div>

                {/* Pricing Display */}
                <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider block">
                      Price
                    </span>
                    <span className="text-sm font-serif-luxury font-bold text-[#FFF2B2]">
                      {prod.priceOnRequest || !prod.price
                        ? t.collectionsSection.priceOnRequest
                        : new Intl.NumberFormat('en-IN', {
                            style: 'currency',
                            currency: 'INR',
                            maximumFractionDigits: 0,
                          }).format(prod.price)}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                    {/* Share Button */}
                    <button
                      type="button"
                      onClick={(e) => handleShare(e, prod)}
                      className="p-2 rounded-lg bg-[#1a1a24] hover:bg-[#252535] border border-zinc-800 text-zinc-300 hover:text-[#D4AF37] transition-all"
                      title="Share Product"
                      aria-label="Share product"
                    >
                      {copiedId === prod.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Share2 className="w-3.5 h-3.5" />
                      )}
                    </button>

                    {/* WhatsApp Button */}
                    <a
                      href={getWhatsAppLink(prod)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/40 text-[#25D366] transition-all"
                      title="Enquire on WhatsApp"
                      aria-label="WhatsApp Enquiry"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                    </a>

                    {/* Enquire CTA */}
                    <button
                      type="button"
                      onClick={() => onEnquireProduct(prod)}
                      className="px-3 py-1.5 rounded-lg gold-gradient-bg text-black font-bold text-xs hover:brightness-110 transition-all shadow-sm"
                    >
                      {t.collectionsSection.enquireNow}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-16 text-center text-zinc-400">
            <p className="text-sm">No jewellery pieces found in this category currently.</p>
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className="mt-3 text-xs font-semibold text-[#D4AF37] underline"
            >
              View all collections
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
