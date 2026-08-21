import React from 'react';
import { Phone, MessageCircle, MapPin, ShieldCheck, Award, Sparkles, Heart } from 'lucide-react';
import { DKLogo } from './Logo';
import { Language } from '../types';
import { translations } from '../translations';

interface FooterProps {
  currentLanguage: Language;
  onOpenOwnerPortal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ currentLanguage, onOpenOwnerPortal }) => {
  const t = translations[currentLanguage];

  return (
    <footer className="bg-[#060608] border-t border-[#D4AF37]/20 pt-16 pb-12 text-zinc-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-zinc-800/80">
          {/* Col 1: Brand & Heritage (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <DKLogo size="lg" />
            <p className="text-zinc-400 text-xs leading-relaxed max-w-sm">
              DK Jewellers is a premier luxury jewellery brand rooted in the heritage of Soni Bazar, Rajkot, Gujarat. Handcrafting BIS 916 hallmarked gold, certified diamonds, and bespoke bridal masterpieces.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://wa.me/918238301782"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] text-xs font-semibold flex items-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Desk</span>
              </a>

              <a
                href="tel:+918238301782"
                className="px-3 py-1.5 rounded-lg gold-gradient-bg text-black text-xs font-bold flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>+91 82383 01782</span>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif-luxury font-bold text-white text-sm tracking-wider uppercase">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#live-price" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
                  {t.nav.livePrice}
                </a>
              </li>
              <li>
                <a href="#consultant" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
                  {t.nav.consultant}
                </a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
                  {t.nav.calculator}
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
                  {t.nav.collections}
                </a>
              </li>
              <li>
                <a href="#rajkot-story" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
                  {t.nav.rajkotStory}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Collections */}
          <div className="space-y-3">
            <h4 className="font-serif-luxury font-bold text-white text-sm tracking-wider uppercase">
              {t.footer.collections}
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#collections" className="hover:text-[#D4AF37] transition-colors">
                  Bridal &amp; Wedding Sets
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-[#D4AF37] transition-colors">
                  22K (916) Gold Necklaces
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-[#D4AF37] transition-colors">
                  Certified Diamond Solitaires
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-[#D4AF37] transition-colors">
                  925 Pure Silver Utensils
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-[#D4AF37] transition-colors">
                  Rajkot Temple &amp; Antique Art
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-[#D4AF37] transition-colors">
                  Men&apos;s Royal Gold Kadas
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Showroom */}
          <div className="space-y-3">
            <h4 className="font-serif-luxury font-bold text-white text-sm tracking-wider uppercase">
              {t.footer.showroomLocation}
            </h4>
            <div className="space-y-2 text-zinc-300">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>Palace Road, Soni Bazar, Rajkot, Gujarat, India - 360001</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a href="tel:+918238301782" className="hover:text-white font-mono">
                  +91 82383 01782
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a href="tel:+918849846125" className="hover:text-white font-mono">
                  +91 88498 46125
                </a>
              </p>
              <p className="text-[11px] text-zinc-500 pt-1">
                Mon - Sat: 10:30 AM – 8:30 PM
              </p>
            </div>
          </div>
        </div>

        {/* Trust Badges Strip */}
        <div className="py-6 border-b border-zinc-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="flex items-center justify-center gap-2 text-zinc-300">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
            <span>100% BIS 916 Hallmarked</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-zinc-300">
            <Award className="w-4 h-4 text-[#D4AF37]" />
            <span>Certified Natural Diamonds</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-zinc-300">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>Master Kathiawadi Karigari</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-zinc-300">
            <Heart className="w-4 h-4 text-[#D4AF37]" />
            <span>Decades of Rajkot Family Trust</span>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-zinc-500 text-[11px]">
          <div>
            © {new Date().getFullYear()} DK Jewellers, Rajkot. {t.footer.rights}
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenOwnerPortal}
              className="text-zinc-500 hover:text-[#D4AF37] transition-colors"
            >
              Owner Portal
            </button>
            <span>•</span>
            <span>Live bullion rates powered by Google Search Grounding</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
