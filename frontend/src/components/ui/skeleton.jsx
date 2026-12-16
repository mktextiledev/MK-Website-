import React from 'react';
import { cn } from '@/utils/cn';

function Skeleton({ className, ...props }) {
  return (
    <div
      className={cn('skeleton-shimmer rounded-xl bg-slate-200/65', className)}
      {...props}
    />
  );
}

export { Skeleton };
