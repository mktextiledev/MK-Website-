import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { Skeleton } from '@/components/ui/skeleton';
import { useCatalog } from '@/hooks/useCatalog';

export function CategoryShowcase() {
  const { categories, categoriesLoading } = useCatalog();
  const featuredCategories = categories.slice(0, 5);

  return (
    <section className="py-10 sm:py-18 bg-white">
      <div className="container">
        <Reveal variant="fade-up">
          <SectionHeading
            eyebrow="Our Product Range"
            titlePrefix="Explore Our"
            titleHighlight="Product Categories"
          />
        </Reveal>

        {categoriesLoading ? (
          <div className="mt-7 sm:mt-10 grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-100 p-2">
                <Skeleton className="aspect-[4/4.3] sm:aspect-[4/4.6] w-full rounded-xl" />
                <Skeleton className="mt-3 mb-1 h-5 w-3/4 mx-2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-7 sm:mt-10 grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {featuredCategories.map((category, idx) => (
              <Reveal
                key={category._id || category.slug}
                variant="fade-up"
                delay={idx * 75}
                duration={620}
                className="h-full"
              >
                <Link
                  to={`/products/category/${category.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/75 bg-white shadow-soft transition-all duration-300 ease-luxury hover:-translate-y-1.5 hover:shadow-elevated hover:border-brand-magenta/30"
                >
                  <div className="relative aspect-[4/4.3] sm:aspect-[4/4.6] w-full overflow-hidden bg-brand-surface">
                    <img
                      src={category.image?.url || '/images/cat-polo.jpg'}
                      alt={category.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-luxury group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 items-center justify-between gap-1.5 px-3 py-3 sm:px-4 sm:py-3.5 bg-white">
                    <h3 className="text-[13px] sm:text-sm font-bold text-brand-navy group-hover:text-brand-magenta transition-colors duration-200 line-clamp-1">
                      {category.name}
                    </h3>
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-brand-magenta transition-transform duration-200 ease-luxury group-hover:translate-x-1" />
                  </div>
                </Link>
              </Reveal>
            ))}

            {/* 6th Card: View All Catalogue Card */}
            <Reveal
              variant="fade-up"
              delay={featuredCategories.length * 75}
              duration={620}
              className="h-full"
            >
              <Link
                to="/products"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/75 bg-white shadow-soft transition-all duration-300 ease-luxury hover:-translate-y-1.5 hover:shadow-elevated hover:border-brand-magenta/30"
              >
                <div className="relative aspect-[4/4.3] sm:aspect-[4/4.6] w-full overflow-hidden bg-brand-surface">
                  <img
                    src="/images/cat-view-all.jpg"
                    alt="View All MK Textiles Apparel Categories and Products"
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-luxury group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 items-center justify-between gap-1.5 px-3 py-3 sm:px-4 sm:py-3.5 bg-white">
                  <h3 className="text-[13px] sm:text-sm font-bold text-brand-navy group-hover:text-brand-magenta transition-colors duration-200">
                    View All
                  </h3>
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-brand-magenta transition-transform duration-200 ease-luxury group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>
          </div>
        )}

        {/* Extra Category Quick-Pills if more than 5 active categories exist */}
        {!categoriesLoading && categories.length > 5 && (
          <Reveal
            variant="fade-up"
            delay={180}
            className="mt-7 flex flex-wrap items-center justify-center gap-2.5"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-brand-navy/60 mr-1">
              More Categories:
            </span>
            {categories.slice(5).map((cat) => (
              <Link
                key={cat._id || cat.slug}
                to={`/products/category/${cat.slug}`}
                className="group inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-brand-surface px-4 py-1.5 text-xs font-bold text-brand-navy transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-magenta hover:bg-white hover:text-brand-magenta hover:shadow-xs"
              >
                <span>{cat.name}</span>
                <ArrowRight className="h-3 w-3 text-brand-magenta transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            ))}
          </Reveal>
        )}
      </div>
    </section>
  );
}
