import React, { useState } from 'react';
import { X, Sparkles, MessageCircle, Phone, Share2, Check, ShieldCheck, Gem, Scale, ArrowRight } from 'lucide-react';
import { JewelleryProduct, Language } from '../types';
import { translations } from '../translations';

interface ProductDetailModalProps {
  product: JewelleryProduct | null;
  currentLanguage: Language;
  onClose: () => void;
  onEnquire: (product: JewelleryProduct) => void;
  onAskConsultant: (query: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  currentLanguage,
  onClose,
  onEnquire,
  onAskConsultant,
}) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const t = translations[currentLanguage];

  if (!product) return null;

  const handleShare = () => {
    const text = `${product.name} (${product.purity}) from DK Jewellers Rajkot: ${window.location.href}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getWhatsAppLink = () => {
    const text = encodeURIComponent(
      `Namaste DK Jewellers! I am looking at "${product.name}" (${product.purity}, ${product.weightGrams}g). Please let me know today's quotation with making charges and hallmarking details.`
    );
    return `https://wa.me/918238301782?text=${text}`;
  };

  const handleAskConsultant = () => {
    const query = `What is the estimated gold value and making charges for ${product.name} (${product.weightGrams}g, ${product.purity})?`;
    onClose();
    onAskConsultant(query);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#0f0f14] border border-[#D4AF37]/40 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative animate-in fade-in zoom-in-95 my-8">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-700 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product Media Column */}
          <div className="p-6 bg-[#09090c] flex flex-col justify-between space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden border border-[#D4AF37]/30 bg-[#121217] relative">
              <img
                src={product.images[activeImageIdx] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full gold-gradient-bg text-black text-[10px] font-black uppercase tracking-wider">
                {product.purity}
              </div>
            </div>

            {/* Thumbnails if multiple images */}
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImageIdx(i)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                      activeImageIdx === i ? 'border-[#D4AF37] scale-105' : 'border-zinc-800 opacity-60'
                    }`}
                  >
                    <img src={img} alt="thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <div className="p-3 rounded-xl bg-[#14141d] border border-zinc-800/80 flex items-center justify-between text-xs text-zinc-300">
              <span className="flex items-center gap-1 text-[#D4AF37]">
                <ShieldCheck className="w-4 h-4" />
                100% BIS 916 Hallmarked
              </span>
              <span className="text-zinc-500">•</span>
              <span>Rajkot Soni Bazar</span>
            </div>
          </div>

          {/* Product Details Column */}
          <div className="p-6 md:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-semibold">
                  {product.category.toUpperCase()} COLLECTION
                </span>
                <h2 className="text-xl sm:text-2xl font-serif-luxury font-bold text-white mt-1">
                  {product.name}
                </h2>
              </div>

              {/* Specs Pills */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-2.5 rounded-xl bg-[#181822] border border-zinc-800 flex items-center gap-2">
                  <Gem className="w-4 h-4 text-[#D4AF37]" />
                  <div>
                    <span className="text-[10px] text-zinc-500 block">Purity</span>
                    <span className="text-xs font-semibold text-white font-mono">{product.purity}</span>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-[#181822] border border-zinc-800 flex items-center gap-2">
                  <Scale className="w-4 h-4 text-[#D4AF37]" />
                  <div>
                    <span className="text-[10px] text-zinc-500 block">Gross Weight</span>
                    <span className="text-xs font-semibold text-white font-mono">
                      {product.weightGrams ? `${product.weightGrams} grams` : 'On Request'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed">
                {product.description}
              </p>

              {/* AI Consultant Assistant Button for this specific piece */}
              <button
                type="button"
                onClick={handleAskConsultant}
                className="w-full py-2.5 px-3 rounded-xl bg-[#161622] hover:bg-[#202030] border border-[#D4AF37]/30 text-xs text-[#F3E5AB] flex items-center justify-between transition-all"
              >
                <span className="flex items-center gap-1.5 font-medium">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Ask AI Consultant about this piece&apos;s price
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
              </button>
            </div>

            {/* Action CTAs */}
            <div className="space-y-3 pt-4 border-t border-zinc-800">
              <div className="flex gap-2">
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Quote</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onEnquire(product);
                  }}
                  className="flex-1 py-3 px-4 rounded-xl gold-gradient-bg text-black font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all hover:brightness-110"
                >
                  <Phone className="w-4 h-4" />
                  <span>Book Appointment</span>
                </button>
              </div>

              <div className="flex items-center justify-between text-xs text-zinc-400">
                <button
                  type="button"
                  onClick={handleShare}
                  className="flex items-center gap-1 hover:text-white transition-colors"
                >
                  {copied ? (
                    <span className="text-emerald-400 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Link Copied!
                    </span>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share Piece</span>
                    </>
                  )}
                </button>

                <a
                  href="tel:+918238301782"
                  className="hover:text-[#D4AF37] transition-colors flex items-center gap-1"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Call +91 82383 01782</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
