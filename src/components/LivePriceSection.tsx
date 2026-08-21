import React, { useState } from 'react';
import { 
  RefreshCw, 
  TrendingUp, 
  TrendingDown, 
  ExternalLink, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Sparkles, 
  AlertCircle,
  Share2,
  Copy,
  Check,
  MessageCircle
} from 'lucide-react';
import { LiveMarketData, Language } from '../types';
import { translations } from '../translations';

interface LivePriceSectionProps {
  marketData: LiveMarketData | null;
  isLoading: boolean;
  isRefreshing: boolean;
  onRefresh: () => void;
  currentLanguage: Language;
}

export const LivePriceSection: React.FC<LivePriceSectionProps> = ({
  marketData,
  isLoading,
  isRefreshing,
  onRefresh,
  currentLanguage,
}) => {
  const [selectedUnit, setSelectedUnit] = useState<'10g' | '1g' | '100g' | '1kg'>('10g');
  const [copySuccess, setCopySuccess] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const t = translations[currentLanguage];

  const formatINR = (val?: number) => {
    if (val === undefined || isNaN(val)) return '₹ --';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const getPriceForUnit = (item: any, unit: string) => {
    if (!item) return 0;
    switch (unit) {
      case '1g':
        return item.pricePer1g;
      case '100g':
        return item.pricePer100g;
      case '1kg':
        return item.pricePerKg || item.pricePer100g * 10;
      case '10g':
      default:
        return item.pricePer10g;
    }
  };

  const generateShareSummaryText = () => {
    if (!marketData) return '';
    const nowStr = marketData.lastUpdated || new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    const p24k = formatINR(marketData.gold24k.pricePer10g);
    const p24k1g = formatINR(marketData.gold24k.pricePer1g);
    const p22k = formatINR(marketData.gold22k.pricePer10g);
    const p22k1g = formatINR(marketData.gold22k.pricePer1g);
    const p18k = formatINR(marketData.gold18k.pricePer10g);
    const p18k1g = formatINR(marketData.gold18k.pricePer1g);
    const pSilverKg = formatINR(marketData.silver.pricePerKg || marketData.silver.pricePer100g * 10);
    const pSilver10g = formatINR(marketData.silver.pricePer10g);
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://dkjewellers.in';

    if (currentLanguage === 'gu') {
      return `👑 *ડીકે જ્વેલર્સ (DK Jewellers) - આજના લાઈવ સોના-ચાંદીના ભાવ* 👑\n` +
        `📍 પેલેસ રોડ, સોની બજાર, રાજકોટ, ગુજરાત\n` +
        `🕒 અપડેટ: ${nowStr}\n\n` +
        `✨ ૨૪ કેરેટ શુદ્ધ સોનું (99.9% Pure): ${p24k} / 10g (${p24k1g}/1g)\n` +
        `✨ ૨૨ કેરેટ ૯૧૬ હોલમાર્ક સોનું: ${p22k} / 10g (${p22k1g}/1g)\n` +
        `✨ ૧૮ કેરેટ ડાયમંડ જ્વેલરી: ${p18k} / 10g (${p18k1g}/1g)\n` +
        `✨ શુદ્ધ ચાંદી (999 Fine Silver): ${pSilverKg} / 1kg (${pSilver10g} / 10g)\n\n` +
        `📞 શોરૂમ હોટલાઇન: +91 8238301782 / +91 8849846125\n` +
        `🌐 લાઈવ રેટ જુઓ: ${origin}`;
    }

    if (currentLanguage === 'hi') {
      return `👑 *डीके ज्वेलर्स (DK Jewellers) - आज के लाइव सोने-चांदी के भाव* 👑\n` +
        `📍 पैलेस रोड, सोनी बाजार, राजकोट, गुजरात\n` +
        `🕒 अपडेट: ${nowStr}\n\n` +
        `✨ 24K शुद्ध सोना (99.9%): ${p24k} / 10g (${p24k1g}/1g)\n` +
        `✨ 22K 916 हॉलमार्क सोना: ${p22k} / 10g (${p22k1g}/1g)\n` +
        `✨ 18K डायमंड आभूषण सोना: ${p18k} / 10g (${p18k1g}/1g)\n` +
        `✨ शुद्ध चांदी (999 Fine Silver): ${pSilverKg} / 1kg (${pSilver10g} / 10g)\n\n` +
        `📞 शोरूम संपर्क: +91 8238301782 / +91 8849846125\n` +
        `🌐 लाइव भाव देखें: ${origin}`;
    }

    return `👑 *DK JEWELLERS — TODAY'S LIVE GOLD & SILVER RATES* 👑\n` +
      `📍 Palace Road, Soni Bazar, Rajkot, Gujarat, India\n` +
      `🕒 Updated: ${nowStr}\n\n` +
      `✨ 24K Pure Gold (99.9%): ${p24k} / 10g (${p24k1g}/1g)\n` +
      `✨ 22K (916 BIS Hallmarked): ${p22k} / 10g (${p22k1g}/1g)\n` +
      `✨ 18K Diamond Standard: ${p18k} / 10g (${p18k1g}/1g)\n` +
      `✨ Fine Silver (999 Purity): ${pSilverKg} / 1kg (${pSilver10g} / 10g)\n\n` +
      `📞 Showroom Hotline: +91 8238301782 / +91 8849846125\n` +
      `🌐 View Live Rates: ${origin}`;
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setCopySuccess(true);
    setTimeout(() => {
      setCopySuccess(false);
      setToastMessage(null);
    }, 3500);
  };

  const copyToClipboard = async (text: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      showToast(t.livePriceSection.copiedToast || "Today's Live Rates Copied to Clipboard!");
    } catch (e) {
      console.error('Clipboard copy error', e);
      showToast("Rate summary ready!");
    }
  };

  const handleShareRates = async () => {
    if (!marketData) return;
    const shareText = generateShareSummaryText();
    const shareTitle = `DK Jewellers Rajkot — Today's Live Gold & Silver Market Rates`;
    const shareUrl = typeof window !== 'undefined' ? window.location.origin : '';

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
        showToast("Shared successfully!");
        return;
      } catch (err: any) {
        if (err.name === 'AbortError') {
          return;
        }
        console.warn('Web Share API error, using clipboard fallback:', err);
      }
    }

    // Fallback: Copy summary to clipboard
    await copyToClipboard(shareText);
  };

  const handleWhatsAppShare = () => {
    if (!marketData) return;
    const shareText = generateShareSummaryText();
    const encoded = encodeURIComponent(shareText);
    window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="live-price" className="relative py-8 md:py-12 bg-gradient-to-b from-[#09090b] via-[#101015] to-[#09090b] border-b border-[#D4AF37]/20 overflow-hidden">
      {/* Background Decorative Gold Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Floating Toast Notification */}
      {copySuccess && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#181820] border border-[#D4AF37] shadow-2xl text-white text-xs sm:text-sm font-medium animate-bounce">
          <Check className="w-4 h-4 text-[#D4AF37]" />
          <span>{toastMessage || t.livePriceSection.copiedToast}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header: Live Market Banner */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-4 pb-6 border-b border-zinc-800">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#F3E5AB] text-xs font-semibold tracking-wider uppercase mb-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{t.livePriceSection.badge}</span>
              <span className="text-zinc-500">•</span>
              <span className="text-zinc-400 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#D4AF37]" />
                Rajkot / Gujarat
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif-luxury font-bold text-white tracking-wide">
              {t.livePriceSection.title}
            </h1>
            <p className="text-zinc-400 text-xs sm:text-sm mt-1 max-w-2xl">
              {t.livePriceSection.subtitle}
            </p>
          </div>

          {/* Action Bar: Unit selector, Share button, WhatsApp & Refresh button */}
          <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto justify-between lg:justify-end">
            {/* Unit Toggle Tabs */}
            <div className="inline-flex p-1 rounded-xl bg-[#181820] border border-zinc-800 text-xs">
              {(['1g', '10g', '100g', '1kg'] as const).map((unit) => (
                <button
                  key={unit}
                  type="button"
                  onClick={() => setSelectedUnit(unit)}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                    selectedUnit === unit
                      ? 'gold-gradient-bg text-black font-bold shadow-sm'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {unit}
                </button>
              ))}
            </div>

            {/* Share Market Rates Button (Web Share API with Clipboard Fallback) */}
            <button
              type="button"
              id="share-market-rates-btn"
              onClick={handleShareRates}
              disabled={!marketData || isLoading}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37]/20 to-[#AA771C]/20 hover:from-[#D4AF37]/35 hover:to-[#AA771C]/35 border border-[#D4AF37]/60 text-xs font-semibold text-[#F3E5AB] hover:text-white transition-all shadow-sm hover:shadow-[#D4AF37]/10 disabled:opacity-50 cursor-pointer active:scale-95"
              title={t.livePriceSection.shareRates || "Share today's live rates"}
            >
              {copySuccess ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{t.livePriceSection.shareRates || 'Share Market Rates'}</span>
                </>
              )}
            </button>

            {/* Direct WhatsApp Share Button */}
            <button
              type="button"
              id="whatsapp-share-rates-btn"
              onClick={handleWhatsAppShare}
              disabled={!marketData || isLoading}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-xs font-medium text-emerald-300 transition-all cursor-pointer"
              title="Share rates directly to WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              <span>WhatsApp</span>
            </button>

            {/* Manual Refresh Button */}
            <button
              type="button"
              onClick={onRefresh}
              disabled={isRefreshing || isLoading}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1c1c24] hover:bg-[#252530] border border-[#D4AF37]/30 text-xs font-semibold text-[#F3E5AB] transition-all disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#D4AF37] ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>{isRefreshing ? t.livePriceSection.updating : t.livePriceSection.refresh}</span>
            </button>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && !marketData && (
          <div className="py-16 text-center">
            <div className="inline-flex items-center justify-center p-4 rounded-full bg-[#181820] border border-[#D4AF37]/40 mb-4 animate-pulse">
              <RefreshCw className="w-8 h-8 text-[#D4AF37] animate-spin" />
            </div>
            <h3 className="text-lg font-serif-luxury font-semibold text-white">
              {t.livePriceSection.fetching}
            </h3>
            <p className="text-zinc-400 text-xs mt-1">
              Grounding with Google Search for latest Indian bullion rates...
            </p>
          </div>
        )}

        {/* Live Market Cards Grid */}
        {marketData && (
          <div className="mt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* 1. 24K GOLD CARD */}
              <div className="glass-card glass-card-hover rounded-2xl p-5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/10 rounded-full blur-2xl group-hover:bg-[#D4AF37]/20 transition-all pointer-events-none" />
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-[#E6CA65] font-semibold">
                      99.9% Pure Fine Gold
                    </span>
                    <h2 className="text-lg font-bold text-white font-serif-luxury mt-0.5">
                      24K GOLD
                    </h2>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#F3E5AB] text-[10px] font-mono font-bold border border-[#D4AF37]/30">
                    INVESTMENT
                  </span>
                </div>

                <div className="mt-4">
                  <div className="text-2xl sm:text-3xl font-serif-luxury font-extrabold text-white tracking-tight">
                    {formatINR(getPriceForUnit(marketData.gold24k, selectedUnit))}
                  </div>
                  <div className="text-[11px] text-zinc-400 mt-0.5">
                    Price per {selectedUnit === '1kg' ? '1 kg' : selectedUnit}
                  </div>
                </div>

                {/* Sub-breakdown and Change */}
                <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs">
                  <div className="text-zinc-400">
                    <span className="text-zinc-500">Per 10g: </span>
                    <span className="text-zinc-200 font-mono font-semibold">
                      {formatINR(marketData.gold24k.pricePer10g)}
                    </span>
                  </div>

                  {marketData.gold24k.changePercentage !== undefined && (
                    <div
                      className={`flex items-center gap-1 font-mono text-xs font-semibold ${
                        marketData.gold24k.isPositive ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {marketData.gold24k.isPositive ? (
                        <TrendingUp className="w-3.5 h-3.5" />
                      ) : (
                        <TrendingDown className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {marketData.gold24k.isPositive ? '+' : ''}
                        {marketData.gold24k.changePercentage}%
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* 2. 22K GOLD CARD (FEATURED / MOST POPULAR) */}
              <div className="glass-card rounded-2xl p-5 relative overflow-hidden border-2 border-[#D4AF37]/60 gold-glow group">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#D4AF37]/25 rounded-full blur-2xl pointer-events-none" />
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-[#FFF2B2] font-bold flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                      91.6% BIS Hallmarked
                    </span>
                    <h2 className="text-lg font-bold text-[#FCEBB6] font-serif-luxury mt-0.5">
                      22K GOLD (916)
                    </h2>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full gold-gradient-bg text-black text-[10px] font-mono font-black shadow-sm">
                    MOST POPULAR
                  </span>
                </div>

                <div className="mt-4">
                  <div className="text-2xl sm:text-3xl font-serif-luxury font-extrabold text-[#FFF5D0] tracking-tight">
                    {formatINR(getPriceForUnit(marketData.gold22k, selectedUnit))}
                  </div>
                  <div className="text-[11px] text-[#D4AF37]/90 mt-0.5 font-medium">
                    Jewellery Standard • Per {selectedUnit === '1kg' ? '1 kg' : selectedUnit}
                  </div>
                </div>

                {/* Sub-breakdown and Change */}
                <div className="mt-4 pt-3 border-t border-[#D4AF37]/25 flex items-center justify-between text-xs">
                  <div className="text-zinc-300">
                    <span className="text-zinc-400">Per 10g: </span>
                    <span className="text-[#FFF2B2] font-mono font-bold">
                      {formatINR(marketData.gold22k.pricePer10g)}
                    </span>
                  </div>

                  {marketData.gold22k.changePercentage !== undefined && (
                    <div
                      className={`flex items-center gap-1 font-mono text-xs font-semibold ${
                        marketData.gold22k.isPositive ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {marketData.gold22k.isPositive ? (
                        <TrendingUp className="w-3.5 h-3.5" />
                      ) : (
                        <TrendingDown className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {marketData.gold22k.isPositive ? '+' : ''}
                        {marketData.gold22k.changePercentage}%
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* 3. 18K GOLD CARD */}
              <div className="glass-card glass-card-hover rounded-2xl p-5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/10 rounded-full blur-2xl group-hover:bg-[#D4AF37]/20 transition-all pointer-events-none" />
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-[#E6CA65] font-semibold">
                      75.0% Diamond Grade
                    </span>
                    <h2 className="text-lg font-bold text-white font-serif-luxury mt-0.5">
                      18K GOLD (750)
                    </h2>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300 text-[10px] font-mono font-semibold border border-zinc-700">
                    DIAMOND SETS
                  </span>
                </div>

                <div className="mt-4">
                  <div className="text-2xl sm:text-3xl font-serif-luxury font-extrabold text-white tracking-tight">
                    {formatINR(getPriceForUnit(marketData.gold18k, selectedUnit))}
                  </div>
                  <div className="text-[11px] text-zinc-400 mt-0.5">
                    Price per {selectedUnit === '1kg' ? '1 kg' : selectedUnit}
                  </div>
                </div>

                {/* Sub-breakdown and Change */}
                <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs">
                  <div className="text-zinc-400">
                    <span className="text-zinc-500">Per 10g: </span>
                    <span className="text-zinc-200 font-mono font-semibold">
                      {formatINR(marketData.gold18k.pricePer10g)}
                    </span>
                  </div>

                  {marketData.gold18k.changePercentage !== undefined && (
                    <div
                      className={`flex items-center gap-1 font-mono text-xs font-semibold ${
                        marketData.gold18k.isPositive ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {marketData.gold18k.isPositive ? (
                        <TrendingUp className="w-3.5 h-3.5" />
                      ) : (
                        <TrendingDown className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {marketData.gold18k.isPositive ? '+' : ''}
                        {marketData.gold18k.changePercentage}%
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* 4. SILVER CARD */}
              <div className="glass-card glass-card-hover rounded-2xl p-5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-zinc-400/10 rounded-full blur-2xl group-hover:bg-zinc-400/20 transition-all pointer-events-none" />
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-zinc-300 font-semibold">
                      99.9% Fine Silver
                    </span>
                    <h2 className="text-lg font-bold text-white font-serif-luxury mt-0.5">
                      SILVER (999)
                    </h2>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300 text-[10px] font-mono font-semibold border border-zinc-700">
                    BULLION
                  </span>
                </div>

                <div className="mt-4">
                  <div className="text-2xl sm:text-3xl font-serif-luxury font-extrabold text-white tracking-tight">
                    {formatINR(
                      selectedUnit === '1kg'
                        ? marketData.silver.pricePerKg || marketData.silver.pricePer100g * 10
                        : getPriceForUnit(marketData.silver, selectedUnit)
                    )}
                  </div>
                  <div className="text-[11px] text-zinc-400 mt-0.5">
                    Price per {selectedUnit === '1kg' ? '1 kg' : selectedUnit}
                  </div>
                </div>

                {/* Sub-breakdown and Change */}
                <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs">
                  <div className="text-zinc-400">
                    <span className="text-zinc-500">Per 1 kg: </span>
                    <span className="text-zinc-200 font-mono font-semibold">
                      {formatINR(marketData.silver.pricePerKg || marketData.silver.pricePer100g * 10)}
                    </span>
                  </div>

                  {marketData.silver.changePercentage !== undefined && (
                    <div
                      className={`flex items-center gap-1 font-mono text-xs font-semibold ${
                        marketData.silver.isPositive ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {marketData.silver.isPositive ? (
                        <TrendingUp className="w-3.5 h-3.5" />
                      ) : (
                        <TrendingDown className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {marketData.silver.isPositive ? '+' : ''}
                        {marketData.silver.changePercentage}%
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Transparency, Sources & Timestamps Strip */}
            <div className="mt-5 p-4 rounded-xl bg-[#111116] border border-zinc-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-3 text-zinc-400">
                <div className="flex items-center gap-1.5 text-zinc-300 font-medium">
                  <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{t.livePriceSection.lastUpdated}:</span>
                  <span className="font-mono text-[#F3E5AB]">{marketData.lastUpdated}</span>
                </div>

                <span className="hidden sm:inline text-zinc-700">•</span>

                <div className="flex items-center gap-1.5 text-zinc-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{marketData.statusMessage || t.livePriceSection.verifiedSources}</span>
                </div>
              </div>

              {/* Verified Sources Citations & Copy shortcut */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => copyToClipboard(generateShareSummaryText())}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#181822] hover:bg-[#222230] border border-zinc-700/80 text-zinc-300 hover:text-[#D4AF37] transition-all text-[11px] cursor-pointer"
                  title="Copy market rates summary to clipboard"
                >
                  <Copy className="w-3 h-3 text-[#D4AF37]" />
                  <span>Copy Rates</span>
                </button>

                {marketData.sources && marketData.sources.length > 0 && (
                  <>
                    <span className="text-zinc-700 hidden sm:inline">•</span>
                    <span className="text-zinc-500">{t.livePriceSection.sourcePrefix}:</span>
                    {marketData.sources.slice(0, 2).map((s, idx) => (
                      <a
                        key={idx}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#181822] hover:bg-[#222230] border border-zinc-700/70 text-zinc-300 hover:text-[#D4AF37] transition-all text-[11px]"
                        title={s.title}
                      >
                        <span className="max-w-[140px] truncate">{s.title}</span>
                        <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                      </a>
                    ))}
                  </>
                )}
              </div>
            </div>

            {/* Rajkot / Showroom Price Disclaimer */}
            <div className="mt-3.5 px-4 py-3 rounded-lg bg-[#141419] border border-[#D4AF37]/20 flex items-start gap-2.5 text-[11px] text-zinc-400 leading-relaxed">
              <AlertCircle className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#F3E5AB] font-semibold">{t.livePriceSection.disclaimerTitle}: </strong>
                {t.livePriceSection.disclaimerText}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
