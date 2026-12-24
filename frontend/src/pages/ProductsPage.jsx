import React, { useEffect, useState, useMemo } from 'react';
import { Link, useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal, PackageOpen, MessageCircle, X } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { ProductCard } from '@/components/products/ProductCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useCatalog } from '@/hooks/useCatalog';
import { useDebounce } from '@/hooks/useDebounce';
import { publicService } from '@/services/publicService';
import { getGeneralQuoteWhatsAppUrl } from '@/utils/whatsapp';
import { cn } from '@/utils/cn';

export function ProductsPage() {
  const { categorySlug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const { categories, categoriesLoading } = useCatalog();

  const activeCategorySlug = categorySlug || searchParams.get('category') || '';
  const initialSearch = searchParams.get('search') || '';
  const currentPage = Math.max(1, parseInt(searchParams.get('page') || '1', 10));

  const [searchInput, setSearchInput] = useState(initialSearch);
  const debouncedSearch = useDebounce(searchInput, 350);

  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [categoryNotFound, setCategoryNotFound] = useState(false);

  const selectedCategory = useMemo(
    () => categories.find((cat) => cat.slug === activeCategorySlug) || null,
    [categories, activeCategorySlug]
  );

  // Sync debounced search into query params
  useEffect(() => {
    const next = new URLSearchParams(searchParams);
    if (debouncedSearch.trim()) {
      next.set('search', debouncedSearch.trim());
    } else {
      next.delete('search');
    }
    next.delete('page');
    if (next.toString() !== searchParams.toString()) {
      setSearchParams(next, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  // Fetch active products
  useEffect(() => {
    let cancelled = false;

    async function loadProducts() {
      setLoading(true);
      setCategoryNotFound(false);

      try {
        // If filtering by a category slug in route, verify category is active when categories loaded
        if (activeCategorySlug && !categoriesLoading) {
          const matched = categories.find((c) => c.slug === activeCategorySlug);
          if (!matched) {
            // Double check backend directly in case categories changed
            try {
              await publicService.getCategoryBySlug(activeCategorySlug);
            } catch {
              if (!cancelled) {
                setCategoryNotFound(true);
                setProducts([]);
                setPagination({ total: 0, page: 1, pages: 1 });
                setLoading(false);
              }
              return;
            }
          }
        }

        const res = await publicService.getProducts({
          category: activeCategorySlug || undefined,
          search: debouncedSearch.trim() || undefined,
          page: currentPage,
          limit: 12,
        });

        if (!cancelled) {
          setProducts(Array.isArray(res.products) ? res.products : []);
          setPagination(
            res.pagination || {
              total: res.products?.length || 0,
              page: 1,
              pages: 1,
            }
          );
        }
      } catch {
        if (!cancelled) {
          setProducts([]);
          setPagination({ total: 0, page: 1, pages: 1 });
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadProducts();
    return () => {
      cancelled = true;
    };
  }, [activeCategorySlug, debouncedSearch, currentPage, categories, categoriesLoading]);

  const handleCategorySelect = (slug) => {
    const query = debouncedSearch.trim()
      ? `?search=${encodeURIComponent(debouncedSearch.trim())}`
      : '';
    if (!slug) {
      navigate(`/products${query}`);
    } else {
      navigate(`/products/category/${slug}${query}`);
    }
  };

  const handlePageChange = (nextPage) => {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(nextPage));
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const seoTitle = selectedCategory
    ? `${selectedCategory.name} Manufacturer & Wholesale Supplier`
    : 'Wholesale Apparel Catalog – Polo T-shirts, Jerseys, Uniforms & Tracksuits';

  const seoDescription = selectedCategory
    ? selectedCategory.description ||
    `Explore wholesale ${selectedCategory.name.toLowerCase()} manufactured by MK Textiles in Nagpur. Bulk orders and custom logo branding available.`
    : 'Browse MK Textiles wholesale apparel products including polo t-shirts, round neck t-shirts, cricket jerseys, school uniforms and tracksuits manufactured in Nagpur.';

  const canonicalPath = selectedCategory
    ? `/products/category/${selectedCategory.slug}`
    : '/products';

  return (
    <>
      <SEO
        title={seoTitle}
        description={seoDescription}
        canonicalPath={canonicalPath}
        ogImage={selectedCategory?.image?.url || '/images/hero-banner.jpg'}
      />

      {/* Catalog Header */}
      <section className="bg-white border-b border-slate-200 py-8 sm:py-12">
        <div className="container">
          <div
            className="animate-hero-up inline-flex items-center gap-2.5 sm:gap-3 mb-2 sm:mb-2.5"
            style={{ animationDelay: '30ms' }}
          >
            <span className="h-[2px] w-6 sm:w-8 bg-brand-magenta rounded-full" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-brand-magenta">
              Wholesale Product Catalog
            </span>
          </div>
          <h1
            key={`cat-title-${activeCategorySlug || 'all'}`}
            className="animate-hero-up text-2xl min-[390px]:text-[1.7rem] sm:text-4xl font-extrabold text-brand-navy"
            style={{ animationDelay: '90ms' }}
          >
            {selectedCategory ? selectedCategory.name : 'All Apparel Products'}
          </h1>
          <p
            key={`cat-desc-${activeCategorySlug || 'all'}`}
            className="animate-hero-up mt-2 sm:mt-3 max-w-2xl text-[13.5px] sm:text-base text-slate-500 leading-relaxed"
            style={{ animationDelay: '160ms' }}
          >
            {selectedCategory?.description ||
              'Factory-direct wholesale garments engineered for durability, comfort and custom institutional or corporate branding.'}
          </p>
        </div>
      </section>

      {/* Filters & Products Grid */}
      <section className="py-7 sm:py-14 bg-brand-surface min-h-[60vh]">
        <div className="container">
          {/* Filter Bar */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 sm:p-5 shadow-soft">
            <div className="flex flex-col gap-3 sm:gap-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Category Filter Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <SlidersHorizontal className="h-4 w-4 text-slate-400 shrink-0 mr-1 hidden sm:block" />
                <button
                  type="button"
                  onClick={() => handleCategorySelect('')}
                  className={cn(
                    'shrink-0 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-all duration-200 ease-luxury active:scale-[0.97]',
                    !activeCategorySlug
                      ? 'bg-brand-magenta text-white shadow-[0_6px_16px_-4px_rgba(184,13,80,0.4)]'
                      : 'bg-brand-surface text-brand-navy hover:-translate-y-0.5 hover:bg-slate-200/70'
                  )}
                >
                  All Products
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat._id || cat.slug}
                    type="button"
                    onClick={() => handleCategorySelect(cat.slug)}
                    className={cn(
                      'shrink-0 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-all duration-200 ease-luxury active:scale-[0.97]',
                      activeCategorySlug === cat.slug
                        ? 'bg-brand-magenta text-white shadow-[0_6px_16px_-4px_rgba(184,13,80,0.4)]'
                        : 'bg-brand-surface text-brand-navy hover:-translate-y-0.5 hover:bg-slate-200/70'
                    )}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              {/* Search Input */}
              <div className="relative w-full lg:w-72 shrink-0">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  type="search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search apparel products..."
                  className="pl-10 pr-9 h-10 bg-brand-surface/60"
                  aria-label="Search apparel products"
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={() => setSearchInput('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-brand-navy"
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Product Results */}
          {loading ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200/70 bg-white p-4 space-y-3"
                >
                  <Skeleton className="aspect-[4/4.2] w-full rounded-xl" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-9 w-full" />
                </div>
              ))}
            </div>
          ) : categoryNotFound ? (
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-soft max-w-xl mx-auto">
              <PackageOpen className="mx-auto h-12 w-12 text-slate-300" />
              <h2 className="mt-4 text-xl font-bold text-brand-navy">Category Not Available</h2>
              <p className="mt-2 text-sm text-slate-600">
                The product category you are looking for is unavailable or currently inactive.
              </p>
              <Button asChild className="mt-6">
                <Link to="/products">View All Active Products</Link>
              </Button>
            </div>
          ) : products.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-soft max-w-xl mx-auto">
              <PackageOpen className="mx-auto h-12 w-12 text-slate-300" />
              <h2 className="mt-4 text-xl font-bold text-brand-navy">No Products Found</h2>
              <p className="mt-2 text-sm text-slate-600">
                {searchInput
                  ? `No active products matched "${searchInput}". Try clearing your search or exploring all categories.`
                  : 'We manufacture custom orders across this category. Reach out on WhatsApp for wholesale samples and catalog sheets.'}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {(searchInput || activeCategorySlug) && (
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchInput('');
                      navigate('/products');
                    }}
                  >
                    Reset Filters
                  </Button>
                )}
                <Button asChild variant="whatsapp">
                  <a
                    href={getGeneralQuoteWhatsAppUrl(selectedCategory?.name || '')}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="mt-6 flex items-center justify-between text-xs font-semibold text-slate-500">
                <p>
                  Showing <span className="text-brand-navy">{products.length}</span> of{' '}
                  <span className="text-brand-navy">{pagination.total}</span> products
                </p>
              </div>

              <div
                key={`${activeCategorySlug || 'all'}-${debouncedSearch}-${pagination.page}`}
                className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              >
                {products.map((product, idx) => (
                  <ProductCard key={product._id || product.slug} product={product} index={idx} />
                ))}
              </div>

              {/* Pagination */}
              {pagination.pages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={pagination.page <= 1}
                    onClick={() => handlePageChange(pagination.page - 1)}
                  >
                    Previous
                  </Button>
                  {Array.from({ length: pagination.pages }).map((_, idx) => {
                    const pageNum = idx + 1;
                    return (
                      <Button
                        key={pageNum}
                        variant={pagination.page === pageNum ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => handlePageChange(pageNum)}
                      >
                        {pageNum}
                      </Button>
                    );
                  })}
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={pagination.page >= pagination.pages}
                    onClick={() => handlePageChange(pagination.page + 1)}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
