import React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-brand-magenta text-white',
        secondary: 'border-transparent bg-brand-surface text-brand-navy',
        navy: 'border-transparent bg-brand-navy text-white',
        orange: 'border-transparent bg-brand-orange-light text-brand-orange border-brand-orange/20',
        success: 'border-emerald-200 bg-emerald-50 text-emerald-700',
        inactive: 'border-slate-200 bg-slate-100 text-slate-600',
        outline: 'border-slate-200 text-brand-navy bg-white',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

function Badge({ className, variant, ...props }) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
