import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * Thrift Kicks SVG high-top sneaker mark + stacked bold italic wordmark.
 * Matches the monochrome sneaker emblem in both the light header and dark footer.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  className = '',
}) => {
  const isLight = variant === 'light';
  const primaryColor = isLight ? '#FFFFFF' : '#111111';
  const accentColor = isLight ? '#111111' : '#FFFFFF';

  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      {/* Tilted High-Top Sneaker Emblem */}
      <svg
        width="54"
        height="38"
        viewBox="0 0 64 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <g transform="rotate(-14 32 24)">
          {/* Main High-Top Silhouette */}
          <path
            d="M11 33.5L7.5 31.5C6.2 30.8 6 29.2 7.2 28.2L15.5 23.2L22.5 11.5C23.1 10.5 24.4 10.1 25.4 10.6L32.8 14.3L35.2 11.2C36 10.2 37.4 10.2 38.2 11.1L47.5 20.5C49.5 22.5 52.8 23.2 55.6 24.1C57.6 24.7 58.6 26.8 58 28.9L57.2 31.5C56.8 32.8 55.6 33.6 54.2 33.6H12.4C11.9 33.6 11.4 33.6 11 33.5Z"
            fill={primaryColor}
            stroke={primaryColor}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Mid-panel Contrast Cutout */}
          <path
            d="M25 19.5L36.5 16.5L43.5 23.5L26 27.5L21.5 23.5L25 19.5Z"
            fill={accentColor}
          />
          {/* Iconic Side Swoosh Accent */}
          <path
            d="M24 25.5C28.5 25.8 34.5 23.2 40.5 19.2C36.5 23.8 30.8 27.4 24.8 27.2C23.5 27.1 22.9 25.4 24 25.5Z"
            fill={primaryColor}
          />
          {/* Toe Box & Collar White Highlights */}
          <path
            d="M9.5 29.2C12 27.2 16 26.2 20.5 26.5L21.5 29.5H9.5Z"
            fill={accentColor}
          />
          {/* Crisp Midsole Stripe */}
          <path
            d="M8.5 31.8H56.5V34.2H8.5V31.8Z"
            fill={accentColor}
            stroke={primaryColor}
            strokeWidth="1.2"
          />
          {/* Laces Detail */}
          <path
            d="M17.5 22L20.5 23.2M19.5 19.2L22.5 20.4M21.5 16.4L24.5 17.6"
            stroke={accentColor}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      </svg>

      {/* Stacked Bold Italic Wordmark */}
      <span
        className="flex flex-col leading-[0.86] font-extrabold italic tracking-[-0.04em] uppercase"
        style={{ color: primaryColor }}
      >
        <span className="text-[17px] sm:text-[19px]">THRIFT</span>
        <span className="text-[17px] sm:text-[19px]">KICKS</span>
      </span>
    </span>
  );
};
