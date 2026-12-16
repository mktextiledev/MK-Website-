import React from 'react';
import { cn } from '@/utils/cn';

export function SectionHeading({
  eyebrow,
  titlePrefix,
  titleHighlight,
  subtitle,
  align = 'center',
  className,
}) {
  const isCenter = align === 'center';

  return (
    <div className={cn(isCenter ? 'text-center mx-auto max-w-3xl' : 'text-left', className)}>
      {eyebrow && (
        <div
          className={cn(
            'inline-flex items-center gap-2.5 sm:gap-3 mb-2 sm:mb-2.5',
            isCenter ? 'justify-center' : 'justify-start'
          )}
        >
          <span className="h-[2px] w-6 sm:w-8 bg-brand-orange rounded-full" />
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-brand-magenta">
            {eyebrow}
          </span>
          {isCenter && <span className="h-[2px] w-6 sm:w-8 bg-brand-orange rounded-full" />}
        </div>
      )}
      <h2 className="text-[1.4rem] min-[390px]:text-2xl sm:text-3xl lg:text-[2.2rem] font-extrabold leading-tight text-brand-navy">
        {titlePrefix}{' '}
        {titleHighlight && <span className="text-brand-magenta">{titleHighlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-2.5 sm:mt-3 text-[13.5px] sm:text-base text-slate-600 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
