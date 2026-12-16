import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, LayoutGrid } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { Button } from '@/components/ui/button';

export function NotFoundPage() {
  return (
    <>
      <SEO title="Page Not Found" noindex />
      <section className="py-24 bg-brand-surface">
        <div className="container text-center max-w-lg">
          <p className="font-heading text-6xl font-extrabold text-brand-magenta">404</p>
          <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold text-brand-navy">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            The page you requested does not exist or has moved. Return to our homepage or browse
            our wholesale apparel catalog.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link to="/">
                <ArrowLeft className="h-4 w-4" />
                <span>Go to Homepage</span>
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/products">
                <LayoutGrid className="h-4 w-4" />
                <span>View Products</span>
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
