import React from 'react';
import { cn } from '@/utils/cn';

// Both variants render the new vector logo (public/logo.svg).
// The SVG ships its own dark background, so it works on light and dark surfaces.
export function BrandLogo({ className, imgClassName, variant = 'default' }) {
  const isDark = variant === 'dark';

  return (
    <div className={cn('inline-flex items-center select-none', className)}>
      <img
        src="/logo.svg"
        alt="MK Textiles"
        className={cn(
          'h-9 sm:h-11 lg:h-12 w-auto object-contain',
          isDark && 'rounded-lg',
          imgClassName
        )}
      />
    </div>
  );
}
