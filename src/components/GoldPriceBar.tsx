import React from 'react';
import { LiveMarketData } from '../types';

interface GoldPriceBarProps {
  marketData: LiveMarketData | null;
  isLoading: boolean;
}

export const GoldPriceBar: React.FC<GoldPriceBarProps> = ({ marketData, isLoading }) => {
  const formatINR = (val?: number) => {
    if (val === undefined || val === null) return 'Loading...';
    return `₹${val.toLocaleString('en-IN')}`;
  };

  const gold24kText = isLoading || !marketData
    ? 'Loading...'
    : `${formatINR(marketData.gold24k.pricePer10g)} / 10g`;

  const gold22kText = isLoading || !marketData
    ? 'Loading...'
    : `${formatINR(marketData.gold22k.pricePer10g)} / 10g`;

  const silverText = isLoading || !marketData
    ? 'Loading...'
    : `${formatINR(marketData.silver.pricePerKg || (marketData.silver.pricePer100g * 10))} / kg`;

  const scrollToRates = () => {
    const el = document.getElementById('live-price');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      id="gold-price-bar"
      onClick={scrollToRates}
      title="Click to view detailed live market analysis"
      className="cursor-pointer transition-colors hover:bg-[#222222] select-none"
      style={{
        background: '#1a1a1a',
        color: '#f1c40f',
        padding: '12px',
        textAlign: 'center',
        fontWeight: 'bold',
        fontFamily: 'sans-serif',
        borderBottom: '2px solid #f1c40f',
      }}
    >
      <span style={{ marginRight: '15px' }}>
        Gold 24K: <span id="gold-24k" style={{ color: '#fff' }}>{gold24kText}</span>
      </span>
      <span style={{ marginRight: '15px' }}>
        Gold 22K: <span id="gold-22k" style={{ color: '#fff' }}>{gold22kText}</span>
      </span>
      <span>
        Silver: <span id="silver-rate" style={{ color: '#fff' }}>{silverText}</span>
      </span>
    </div>
  );
};
