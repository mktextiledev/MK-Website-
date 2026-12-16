import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import { PageTransition } from '@/components/common/PageTransition';
import { CatalogProvider } from '@/hooks/useCatalog';

export function PublicLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <CatalogProvider>
      <div className="flex min-h-screen flex-col bg-white text-brand-navy">
        <Header />
        <main className="flex-1">
          <PageTransition mode="public">
            <Outlet />
          </PageTransition>
        </main>
        <Footer />
      </div>
    </CatalogProvider>
  );
}
