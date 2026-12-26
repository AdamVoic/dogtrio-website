interface DogTrioLogoProps {
  variant?: 'horizontal' | 'compact' | 'symbol';
  theme?: 'light' | 'dark';
  className?: string;
}

/**
 * Originalus Dog Trio ženklas:
 * - Raidžių D ir T monograma
 * - Subtilus šuns profilio siluetas
 * - Trys plonos aukso linijos, simbolizuojančios „Trio“
 */
export function DogTrioLogo({
  variant = 'horizontal',
  theme = 'dark',
  className = '',
}: DogTrioLogoProps) {
  const isLightText = theme === 'light';
  const primaryStroke = isLightText ? '#F8F5EF' : '#182631';
  const accentStroke = '#B99B69';
  const profileStroke = isLightText ? '#E7DCCB' : '#5A534A';
  const wordmarkColor = isLightText ? 'text-[#F8F5EF]' : 'text-[#182631]';

  const symbol = (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={variant === 'symbol' ? className || 'h-12 w-12' : 'h-9 w-9 shrink-0'}
      aria-hidden="true"
    >
      {/* D outer form */}
      <path
        d="M15 13H27.5C38.5 13 45 19.8 45 30C45 40.2 38.5 47 27.5 47H15V13Z"
        stroke={primaryStroke}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {/* T monogram intersecting with graceful proportions */}
      <path
        d="M27 20H49M38 20V47"
        stroke={accentStroke}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      {/* Subtle dog profile silhouette contour */}
      <path
        d="M21 24C23.2 22.3 26.5 22.6 28 24.8C29.2 26.5 31.4 27 33.4 27.2C34.4 27.3 34.7 28.6 33.9 29.6C32.7 31 30.8 31.7 29.3 31.9C27.5 32.1 26.5 33.7 26.4 35.7C26.3 37.8 25.1 39.6 23.2 40.1"
        stroke={profileStroke}
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Trio: three fine horizontal strokes */}
      <path d="M14 54H27" stroke={accentStroke} strokeWidth="1.3" strokeLinecap="round" />
      <path d="M30 54H37" stroke={accentStroke} strokeWidth="1.3" strokeLinecap="round" />
      <path d="M40 54H50" stroke={accentStroke} strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );

  if (variant === 'symbol') {
    return symbol;
  }

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      {symbol}
      <span
        className={`font-serif text-[1.45rem] font-medium tracking-[0.04em] leading-none ${wordmarkColor} ${
          variant === 'compact' ? 'text-[1.28rem]' : ''
        }`}
      >
        Dog Trio
      </span>
    </span>
  );
}
