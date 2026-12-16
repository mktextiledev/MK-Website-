import React from 'react';
import { useLocation } from 'react-router-dom';
import { cn } from '@/utils/cn';

export function PageTransition({ children, className, mode = 'public' }) {
  const { pathname } = useLocation();

  return (
    <div
      key={pathname}
      className={cn(
        mode === 'admin' ? 'animate-admin-page-enter' : 'animate-page-enter',
        className
      )}
    >
      {children}
    </div>
  );
}
