import React from 'react';
import { cn } from '@/utils/cn';

export function BrandLogo({ className, imgClassName, variant = 'default' }) {
  if (variant === 'default') {
    return (
      <div className={cn('inline-flex items-center select-none', className)}>
        <img
          src="/images/official-logo.png"
          alt="MK Textiles"
          className={cn(
            'h-9 sm:h-11 lg:h-12 w-auto object-contain mix-blend-multiply',
            imgClassName
          )}
        />
      </div>
    );
  }

  // Dark-background vector variant preserving the exact faceted MKT geometry with crisp white wordmark
  return (
    <div className={cn('inline-flex items-center select-none', className)}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 262 112"
        fill="none"
        className={cn('h-11 sm:h-12 w-auto', imgClassName)}
        role="img"
        aria-label="MK Textiles"
      >
        {/* Faceted Origami M */}
        <polygon points="18,68 54,12 72,42 52,68" fill="#C41455" />
        <polygon points="52,68 72,42 83,68" fill="#F36B21" />
        <polygon points="72,42 98,12 98,68 83,68" fill="#E55533" />

        {/* Faceted Origami K */}
        <polygon points="107,12 172,12 126,42 107,27" fill="#E55533" />
        <polygon points="107,27 126,42 107,55" fill="#F36B21" />
        <polygon points="107,55 126,42 176,68 107,68" fill="#C41455" />

        {/* Faceted Origami T */}
        <rect x="180" y="12" width="20" height="15" fill="#E55533" />
        <rect x="200" y="12" width="24" height="15" fill="#F36B21" />
        <rect x="224" y="12" width="20" height="15" fill="#E55533" />
        <rect x="200" y="27" width="24" height="41" fill="#C41455" />

        {/* MK TEXTILES Wordmark */}
        <text
          x="131"
          y="99"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Georgia, 'Times New Roman', 'Outfit', serif"
          fontWeight="700"
          fontSize="24"
          letterSpacing="3.5"
        >
          MK TEXTILES
        </text>
      </svg>
    </div>
  );
}
