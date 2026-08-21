import React, { useState } from 'react';
import { Calculator, Sparkles, MessageCircle, HelpCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { LiveMarketData, Language } from '../types';
import { translations } from '../translations';

interface PriceCalculatorProps {
  marketData: LiveMarketData | null;
  currentLanguage: Language;
  onAskConsultant: (query: string) => void;
}

export const PriceCalculator: React.FC<PriceCalculatorProps> = ({
  marketData,
  currentLanguage,
  onAskConsultant,
}) => {
  const t = translations[currentLanguage];

  const [metal, setMetal] = useState<'gold' | 'silver'>('gold');
  const [purity, setPurity] = useState<'24K' | '22K' | '18K'>('22K');
  const [weightGrams, setWeightGrams] = useState<number>(10);
  const [includeMakingCharges, setIncludeMakingCharges] = useState<boolean>(false);
  const [makingRatePct, setMakingRatePct] = useState<number>(12); // standard 12% average

  // Determine rate per gram from marketData
  const getRatePerGram = () => {
    if (!marketData) {
      // Fallback base
      if (metal === 'silver') return 91;
      if (purity === '24K') return 7485;
      if (purity === '22K') return 6861;
      return 5614;
    }

    if (metal === 'silver') {
      return marketData.silver.pricePer1g;
    }

    if (purity === '24K') return marketData.gold24k.pricePer1g;
    if (purity === '22K') return marketData.gold22k.pricePer1g;
    return marketData.gold18k.pricePer1g;
  };

  const ratePerGram = getRatePerGram();
  const baseMetalValue = Math.round(ratePerGram * (weightGrams || 0));
  const makingChargesValue = includeMakingCharges
    ? Math.round(baseMetalValue * (makingRatePct / 100))
    : 0;
  const gstValue = includeMakingCharges
    ? Math.round((baseMetalValue + makingChargesValue) * 0.03)
    : 0;
  const totalEstimatedValue = baseMetalValue + makingChargesValue + gstValue;

  const formatINR = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleConsultantTrigger = () => {
    const query = `Calculate estimated value for ${weightGrams}g of ${metal === 'gold' ? `${purity} Gold` : '999 Fine Silver'} at current Rajkot market rate`;
    onAskConsultant(query);
  };

  const whatsappMessage = encodeURIComponent(
    `Namaste DK Jewellers! I am interested in getting a showroom quotation for:\n• Metal: ${metal === 'gold' ? `${purity} Gold` : 'Fine Silver'}\n• Weight: ${weightGrams} grams\n• Estimated Base Value: ${formatINR(baseMetalValue)}\n\nPlease share design options and today's final making charge breakdown.`
  );

  return (
    <section id="calculator" className="py-12 md:py-16 bg-[#0c0c10] relative border-b border-zinc-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#F3E5AB] text-xs font-semibold uppercase tracking-wider mb-2.5">
            <Calculator className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{t.calculatorSection.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif-luxury font-bold text-white tracking-wide">
            {t.calculatorSection.title}
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm mt-1.5">
            {t.calculatorSection.subtitle}
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="glass-card rounded-2xl p-6 sm:p-8 border border-[#D4AF37]/30 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Controls Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Metal Selection */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                1. {t.calculatorSection.selectMetal}
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setMetal('gold')}
                  className={`py-3 px-4 rounded-xl border text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                    metal === 'gold'
                      ? 'gold-gradient-bg text-black font-bold shadow-md border-transparent'
                      : 'bg-[#181822] text-zinc-300 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{t.calculatorSection.gold}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMetal('silver')}
                  className={`py-3 px-4 rounded-xl border text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                    metal === 'silver'
                      ? 'bg-gradient-to-r from-zinc-200 to-zinc-400 text-black font-bold shadow-md border-transparent'
                      : 'bg-[#181822] text-zinc-300 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{t.calculatorSection.silver}</span>
                </button>
              </div>
            </div>

            {/* 2. Purity Selection (if Gold) */}
            {metal === 'gold' && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                  2. {t.calculatorSection.selectPurity}
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {(['24K', '22K', '18K'] as const).map((pur) => (
                    <button
                      key={pur}
                      type="button"
                      onClick={() => setPurity(pur)}
                      className={`py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-semibold flex flex-col items-center transition-all ${
                        purity === pur
                          ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#FCEBB6] shadow-sm'
                          : 'bg-[#181822] text-zinc-400 border-zinc-800 hover:text-zinc-200'
                      }`}
                    >
                      <span>{pur}</span>
                      <span className="text-[10px] text-zinc-400 font-normal">
                        {pur === '24K' ? '99.9%' : pur === '22K' ? '91.6% BIS' : '75.0%'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 3. Weight Input */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  {metal === 'gold' ? '3.' : '2.'} {t.calculatorSection.enterWeight}
                </label>
                <span className="text-xs font-mono font-bold text-[#F3E5AB]">
                  {weightGrams} {t.calculatorSection.grams}
                </span>
              </div>

              {/* Quick Weight Chips */}
              <div className="flex items-center gap-2 mb-3 overflow-x-auto pb-1">
                {[1, 5, 8, 10, 20, 50, 100].map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setWeightGrams(w)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-medium transition-all ${
                      weightGrams === w
                        ? 'bg-[#D4AF37] text-black font-bold'
                        : 'bg-[#1a1a24] text-zinc-400 hover:text-white border border-zinc-800'
                    }`}
                  >
                    {w}g
                  </button>
                ))}
              </div>

              <div className="relative">
                <input
                  type="number"
                  min="0.1"
                  step="0.1"
                  value={weightGrams || ''}
                  onChange={(e) => setWeightGrams(parseFloat(e.target.value) || 0)}
                  className="w-full px-4 py-3 rounded-xl bg-[#181822] border border-zinc-700 text-white font-mono text-base focus:outline-none focus:border-[#D4AF37] transition-all"
                  placeholder="Enter weight in grams"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-zinc-400 uppercase">
                  Grams (g)
                </span>
              </div>
            </div>

            {/* 4. Optional Making Charges Toggle */}
            <div className="p-3.5 rounded-xl bg-[#14141c] border border-zinc-800/80 space-y-3">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-xs font-medium text-zinc-300">
                  {t.calculatorSection.includeMakingCharges}
                </span>
                <input
                  type="checkbox"
                  checked={includeMakingCharges}
                  onChange={(e) => setIncludeMakingCharges(e.target.checked)}
                  className="w-4 h-4 rounded text-[#D4AF37] focus:ring-[#D4AF37] accent-[#D4AF37]"
                />
              </label>

              {includeMakingCharges && (
                <div className="pt-2 border-t border-zinc-800 space-y-1.5 animate-in fade-in">
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span>{t.calculatorSection.makingChargesRate}</span>
                    <span className="font-mono text-[#F3E5AB] font-bold">{makingRatePct}%</span>
                  </div>
                  <input
                    type="range"
                    min="6"
                    max="22"
                    value={makingRatePct}
                    onChange={(e) => setMakingRatePct(parseInt(e.target.value))}
                    className="w-full accent-[#D4AF37]"
                  />
                  <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
                    <span>Simple (6%)</span>
                    <span>Intricate Bridal (18%+)</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Results Summary Card (5 cols) */}
          <div className="lg:col-span-5 bg-[#121218] rounded-2xl p-6 border border-[#D4AF37]/40 shadow-xl flex flex-col justify-between h-full space-y-5">
            <div>
              <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-semibold">
                Valuation Summary
              </span>
              <h3 className="text-xl font-serif-luxury font-bold text-white mt-1">
                {weightGrams}g {metal === 'gold' ? `${purity} Gold` : '999 Silver'}
              </h3>
              <p className="text-[11px] text-zinc-400 font-mono mt-0.5">
                Current Benchmark: {formatINR(ratePerGram)} / gram
              </p>
            </div>

            {/* Price Breakdown */}
            <div className="space-y-2.5 py-4 border-y border-zinc-800 text-xs">
              <div className="flex justify-between text-zinc-300">
                <span>{t.calculatorSection.estimatedBaseValue}</span>
                <span className="font-mono font-semibold text-white">{formatINR(baseMetalValue)}</span>
              </div>

              {includeMakingCharges && (
                <>
                  <div className="flex justify-between text-zinc-400">
                    <span>Making Charges ({makingRatePct}%)</span>
                    <span className="font-mono text-zinc-300">{formatINR(makingChargesValue)}</span>
                  </div>
                  <div className="flex justify-between text-zinc-400">
                    <span>GST (3% on Gold + Making)</span>
                    <span className="font-mono text-zinc-300">{formatINR(gstValue)}</span>
                  </div>
                </>
              )}

              <div className="pt-2 border-t border-zinc-700/60 flex justify-between items-baseline">
                <span className="font-serif-luxury text-sm font-bold text-[#F3E5AB]">
                  {includeMakingCharges ? 'Estimated Showroom Total' : 'Estimated Base Value'}
                </span>
                <span className="text-2xl font-serif-luxury font-extrabold text-[#FFF5D0]">
                  {formatINR(totalEstimatedValue)}
                </span>
              </div>
            </div>

            {/* Disclaimer */}
            <p className="text-[10px] text-zinc-500 italic leading-relaxed">
              * {t.calculatorSection.disclaimer}
            </p>

            {/* Action Buttons */}
            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={handleConsultantTrigger}
                className="w-full py-2.5 px-4 rounded-xl bg-[#1c1c28] hover:bg-[#252535] border border-[#D4AF37]/40 text-[#F3E5AB] text-xs font-semibold flex items-center justify-center gap-2 transition-all"
              >
                <span>{t.calculatorSection.askConsultant}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
              </button>

              <a
                href={`https://wa.me/918238301782?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{t.calculatorSection.enquireWhatsapp}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
