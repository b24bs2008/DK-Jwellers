import React from 'react';

interface LogoProps {
  variant?: 'gold' | 'white' | 'monochrome' | 'icon-only';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  className?: string;
}

export const DKLogo: React.FC<LogoProps> = ({
  variant = 'gold',
  size = 'md',
  showSubtitle = true,
  className = '',
}) => {
  const sizeMap = {
    sm: { icon: 32, title: 'text-lg', sub: 'text-[9px]' },
    md: { icon: 42, title: 'text-2xl', sub: 'text-[10px]' },
    lg: { icon: 56, title: 'text-3xl', sub: 'text-xs' },
    xl: { icon: 72, title: 'text-4xl', sub: 'text-sm' },
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* SVG Royal Emblem */}
      <svg
        width={currentSize.icon}
        height={currentSize.icon}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 hover:scale-105"
      >
        <defs>
          {/* Gold Gradient */}
          <linearGradient id="dkGoldFoil" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF2B2" />
            <stop offset="30%" stopColor="#DFB758" />
            <stop offset="60%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#8C6514" />
          </linearGradient>

          {/* Platinum / White Gradient */}
          <linearGradient id="dkPlatinum" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="60%" stopColor="#E4E4E7" />
            <stop offset="100%" stopColor="#A1A1AA" />
          </linearGradient>

          {/* Glow filter */}
          <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Faceted Diamond / Hexagon Shield */}
        <polygon
          points="50,4 86,22 86,78 50,96 14,78 14,22"
          stroke={variant === 'white' ? 'url(#dkPlatinum)' : 'url(#dkGoldFoil)'}
          strokeWidth="2.5"
          fill="#0B0B0E"
          strokeLinejoin="round"
        />

        {/* Inner Diamond Geometry */}
        <polygon
          points="50,14 78,28 78,72 50,86 22,72 22,28"
          stroke={variant === 'white' ? '#52525B' : 'rgba(212, 175, 55, 0.4)'}
          strokeWidth="1"
          strokeDasharray="2 2"
        />

        {/* Royal Crown Accent at Top */}
        <path
          d="M40 22 L45 28 L50 20 L55 28 L60 22 L58 32 L42 32 Z"
          fill={variant === 'white' ? '#E4E4E7' : 'url(#dkGoldFoil)'}
        />
        {/* Crown Jewel Pearls */}
        <circle cx="40" cy="21" r="1.5" fill="#FFF" />
        <circle cx="50" cy="19" r="1.8" fill="#FFF" />
        <circle cx="60" cy="21" r="1.5" fill="#FFF" />

        {/* Monogram "D K" Handcrafted Typography */}
        {/* 'D' */}
        <path
          d="M32 40 L45 40 C52 40 56 44 56 50 C56 56 52 60 45 60 L32 60 Z M38 46 L38 54 L44 54 C47.5 54 49.5 52.5 49.5 50 C49.5 47.5 47.5 46 44 46 Z"
          fill={variant === 'white' ? 'url(#dkPlatinum)' : 'url(#dkGoldFoil)'}
        />

        {/* 'K' Interlocking */}
        <path
          d="M54 40 L60 40 L60 48 L68 40 L76 40 L66 50 L77 60 L69 60 L60 52 L60 60 L54 60 Z"
          fill={variant === 'white' ? 'url(#dkPlatinum)' : 'url(#dkGoldFoil)'}
        />

        {/* Diamond Solitaire Brilliant Sparkle at Bottom */}
        <polygon
          points="50,70 54,76 50,82 46,76"
          fill={variant === 'white' ? '#FFFFFF' : '#FCEBB6'}
        />
      </svg>

      {/* Typography Label */}
      {variant !== 'icon-only' && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span
              className={`font-serif-luxury font-bold tracking-[0.18em] leading-tight ${currentSize.title} ${
                variant === 'white'
                  ? 'text-white'
                  : 'bg-gradient-to-r from-[#FFF5D0] via-[#D4AF37] to-[#A37818] bg-clip-text text-transparent'
              }`}
            >
              DK JEWELLERS
            </span>
          </div>

          {showSubtitle && (
            <div className="flex items-center gap-2">
              <span className="h-[1px] w-3 bg-[#D4AF37]/50" />
              <span
                className={`font-sans uppercase tracking-[0.35em] text-[#C5A059] font-medium ${currentSize.sub}`}
              >
                RAJKOT • GUJARAT
              </span>
              <span className="h-[1px] w-3 bg-[#D4AF37]/50" />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
