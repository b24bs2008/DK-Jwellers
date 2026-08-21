import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Globe, Shield, Menu, X, Sparkles, ChevronDown } from 'lucide-react';
import { DKLogo } from './Logo';
import { Language } from '../types';
import { translations } from '../translations';

interface TopNavProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenOwnerModal: () => void;
  onOpenEnquiryModal: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  currentLanguage,
  onLanguageChange,
  onOpenOwnerModal,
  onOpenEnquiryModal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const t = translations[currentLanguage];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languages = [
    { code: 'en' as Language, label: 'English', flag: '🇬🇧' },
    { code: 'hi' as Language, label: 'हिन्दी', flag: '🇮🇳' },
    { code: 'gu' as Language, label: 'ગુજરાતી', flag: '🇮🇳' },
  ];

  const currentLangObj = languages.find((l) => l.code === currentLanguage) || languages[0];

  const navLinks = [
    { href: '#live-price', label: t.nav.livePrice, highlight: true },
    { href: '#consultant', label: t.nav.consultant },
    { href: '#calculator', label: t.nav.calculator },
    { href: '#collections', label: t.nav.collections },
    { href: '#rajkot-story', label: t.nav.rajkotStory },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <>
      {/* Top Notification / Trust Bar */}
      <div className="bg-[#121217] border-b border-[#D4AF37]/20 py-1.5 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 text-zinc-400">
            <span className="inline-flex items-center gap-1 text-[#E6CA65] font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              BIS 916 Hallmarked Gold • Certified Natural Diamonds
            </span>
            <span className="hidden sm:inline text-zinc-600">|</span>
            <span className="hidden sm:inline text-zinc-400">Palace Road, Soni Bazar, Rajkot</span>
          </div>

          <div className="flex items-center gap-4">
            {/* Clickable Quick Numbers */}
            <div className="flex items-center gap-3 text-xs">
              <a
                href="tel:+918238301782"
                className="text-zinc-300 hover:text-[#D4AF37] transition-colors flex items-center gap-1"
                title="Call DK Jewellers"
              >
                <Phone className="w-3 h-3 text-[#D4AF37]" />
                <span className="font-mono">+91 82383 01782</span>
              </a>
              <span className="text-zinc-600">/</span>
              <a
                href="tel:+918849846125"
                className="text-zinc-300 hover:text-[#D4AF37] transition-colors flex items-center gap-1 hidden md:flex"
                title="Call DK Jewellers"
              >
                <span className="font-mono">+91 88498 46125</span>
              </a>
            </div>

            {/* Language Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 px-2 py-1 rounded bg-[#1c1c22] border border-[#D4AF37]/30 text-zinc-200 text-xs hover:border-[#D4AF37] transition-all"
                aria-label="Select Language"
              >
                <Globe className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{currentLangObj.flag}</span>
                <span className="font-medium">{currentLangObj.label}</span>
                <ChevronDown className="w-3 h-3 text-zinc-400" />
              </button>

              {langDropdownOpen && (
                <div
                  className="absolute right-0 mt-1 w-36 bg-[#18181f] border border-[#D4AF37]/30 rounded-lg shadow-xl shadow-black/70 py-1 z-50 animate-in fade-in zoom-in-95"
                  onMouseLeave={() => setLangDropdownOpen(false)}
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        onLanguageChange(lang.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs flex items-center gap-2 transition-colors ${
                        currentLanguage === lang.code
                          ? 'bg-[#D4AF37]/20 text-[#F3E5AB] font-semibold'
                          : 'text-zinc-300 hover:bg-[#272733] hover:text-white'
                      }`}
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Luxury Navigation Bar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0b0b0e]/95 backdrop-blur-md border-b border-[#D4AF37]/30 shadow-lg shadow-black/60 py-2.5'
            : 'bg-[#09090b]/80 backdrop-blur-sm border-b border-white/5 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center" title="DK Jewellers Rajkot">
            <DKLogo size="md" />
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm tracking-wide">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`transition-colors relative py-1 ${
                  link.highlight
                    ? 'text-[#F3E5AB] font-semibold hover:text-white'
                    : 'text-zinc-300 hover:text-[#D4AF37]'
                }`}
              >
                {link.highlight && (
                  <span className="absolute -top-2 right-0 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4AF37]"></span>
                  </span>
                )}
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            {/* WhatsApp Direct Contact */}
            <a
              href="https://wa.me/918238301782?text=Namaste%20DK%20Jewellers,%20I%20would%20like%20to%20enquire%20about%20your%20jewellery%20collection%20and%20today's%20gold%20rate."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-[#25D366] text-xs font-semibold tracking-wider transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.nav.whatsappUs}</span>
            </a>

            {/* Direct Call Button */}
            <a
              href="tel:+918238301782"
              className="flex items-center gap-1.5 px-4 py-2 rounded-full gold-gradient-bg text-[#0B0B0E] text-xs font-bold uppercase tracking-wider shadow-md hover:brightness-110 transition-all"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{t.nav.callNow}</span>
            </a>

            {/* Owner Portal Modal Trigger */}
            <button
              type="button"
              onClick={onOpenOwnerModal}
              className="p-2 rounded-full bg-[#18181f] border border-zinc-800 hover:border-[#D4AF37]/50 text-zinc-400 hover:text-[#D4AF37] transition-all"
              title="Owner / Admin Portal"
              aria-label="Owner Dashboard"
            >
              <Shield className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href="https://wa.me/918238301782?text=Namaste%20DK%20Jewellers"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-[#25D366]/20 text-[#25D366]"
              aria-label="WhatsApp DK Jewellers"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-[#18181f] border border-zinc-800 text-zinc-200 hover:text-[#D4AF37]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#111116] border-b border-[#D4AF37]/30 px-4 pt-3 pb-6 space-y-4 shadow-2xl animate-in slide-in-from-top-4">
            <div className="grid grid-cols-1 gap-2 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                    link.highlight
                      ? 'bg-[#D4AF37]/15 text-[#F3E5AB] border border-[#D4AF37]/30'
                      : 'text-zinc-200 hover:bg-zinc-800/60 hover:text-[#D4AF37]'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.highlight && (
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-[#D4AF37] text-black">
                      Live
                    </span>
                  )}
                </a>
              ))}
            </div>

            {/* Mobile Actions */}
            <div className="pt-3 border-t border-zinc-800 space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="tel:+918238301782"
                  className="flex items-center justify-center gap-2 py-3 rounded-lg gold-gradient-bg text-black font-bold text-xs uppercase tracking-wider"
                >
                  <Phone className="w-4 h-4" />
                  +91 82383 01782
                </a>
                <a
                  href="tel:+918849846125"
                  className="flex items-center justify-center gap-2 py-3 rounded-lg bg-[#1c1c24] border border-[#D4AF37]/40 text-[#F3E5AB] font-bold text-xs uppercase tracking-wider"
                >
                  <Phone className="w-4 h-4" />
                  +91 88498 46125
                </a>
              </div>

              <a
                href="https://wa.me/918238301782?text=Namaste%20DK%20Jewellers,%20I%20would%20like%20to%20enquire%20about%20today's%20gold%20rate%20and%20designs."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-[#25D366] text-black font-bold text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp (+91 82383 01782)
              </a>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenOwnerModal();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#18181f] border border-zinc-700 text-zinc-300 text-xs hover:text-white"
              >
                <Shield className="w-4 h-4 text-[#D4AF37]" />
                {t.nav.ownerPortal}
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
