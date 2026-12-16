import React from 'react';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/utils/cn';

const VARIANT_HIDDEN = {
  'fade-up': 'opacity-0 translate-y-5',
  'fade-down': 'opacity-0 -translate-y-4',
  'fade-in': 'opacity-0',
  'slide-left': 'opacity-0 -translate-x-5',
  'slide-right': 'opacity-0 translate-x-5',
  'scale-in': 'opacity-0 scale-[0.97]',
};

const VARIANT_VISIBLE = {
  'fade-up': 'opacity-100 translate-y-0',
  'fade-down': 'opacity-100 translate-y-0',
  'fade-in': 'opacity-100',
  'slide-left': 'opacity-100 translate-x-0',
  'slide-right': 'opacity-100 translate-x-0',
  'scale-in': 'opacity-100 scale-100',
};

export function Reveal({
  as: Component = 'div',
  variant = 'fade-up',
  delay = 0,
  duration = 650,
  threshold = 0.12,
  once = true,
  className,
  style,
  children,
  ...props
}) {
  const [ref, isInView] = useInView({ threshold, once });

  return (
    <Component
      ref={ref}
      className={cn(
        'will-change-[opacity,transform] transition-[opacity,transform] ease-luxury motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100',
        isInView ? VARIANT_VISIBLE[variant] || VARIANT_VISIBLE['fade-up'] : VARIANT_HIDDEN[variant] || VARIANT_HIDDEN['fade-up'],
        className
      )}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        ...style,
      }}
      {...props}
    >
      {children}
    </Component>
  );
}
