import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const buttonVariants = cva(
  'group/btn inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 ease-luxury focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-magenta focus-visible:ring-offset-2 active:scale-[0.98] active:translate-y-0 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'bg-brand-magenta text-white shadow-sm hover:-translate-y-[1px] hover:bg-brand-magenta-dark hover:shadow-[0_8px_20px_-6px_rgba(184,13,80,0.45)]',
        navy:
          'bg-brand-navy text-white shadow-sm hover:-translate-y-[1px] hover:bg-brand-navy-light hover:shadow-[0_8px_20px_-6px_rgba(16,31,60,0.35)]',
        orange:
          'bg-brand-orange text-white shadow-sm hover:-translate-y-[1px] hover:bg-brand-orange-dark hover:shadow-[0_8px_20px_-6px_rgba(243,107,33,0.42)]',
        pillGradient:
          'rounded-full bg-gradient-to-r from-brand-magenta to-brand-orange text-white shadow-sm hover:-translate-y-[1px] hover:shadow-[0_10px_24px_-6px_rgba(184,13,80,0.42)]',
        destructive:
          'bg-red-600 text-white shadow-sm hover:-translate-y-[1px] hover:bg-red-700 hover:shadow-md',
        outline:
          'border border-brand-navy/25 bg-white text-brand-navy hover:-translate-y-[1px] hover:bg-brand-surface hover:border-brand-navy/45 hover:shadow-xs',
        secondary:
          'bg-brand-surface text-brand-navy hover:-translate-y-[1px] hover:bg-slate-200/80',
        ghost: 'text-brand-navy hover:bg-brand-surface',
        whatsapp:
          'bg-brand-magenta text-white shadow-sm hover:-translate-y-[1px] hover:bg-brand-magenta-dark hover:shadow-[0_8px_20px_-6px_rgba(184,13,80,0.45)]',
        link: 'text-brand-magenta underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-11 px-5 py-2.5',
        sm: 'h-9 rounded-lg px-3.5 text-xs',
        lg: 'h-12 rounded-xl px-6 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

const Button = React.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
