import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ChevronRight,
  MessageCircle,
  Phone,
  Sparkles,
  Ruler,
  Palette,
  ClipboardList,
  ArrowLeft,
  PackageOpen,
} from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { publicService } from '@/services/publicService';
import { getProductWhatsAppUrl } from '@/utils/whatsapp';
import { BUSINESS_INFO } from '@/utils/constants';
import { cn } from '@/utils/cn';

export function ProductDetailPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchProduct() {
      setLoading(true);
      setNotFound(false);
      setSelectedImageIdx(0);

      try {
        const res = await publicService.getProductBySlug(slug);
        if (!cancelled) {
          if (res?.product) {
            setProduct(res.product);
          } else {
            setNotFound(true);
          }
        }
      } catch {
        if (!cancelled) {
          setNotFound(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchProduct();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="container py-12">
        <Skeleton className="h-5 w-64 mb-8" />
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-4">
            <Skeleton className="aspect-square w-full rounded-2xl" />
            <div className="grid grid-cols-4 gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="aspect-square rounded-xl" />
              ))}
            </div>
          </div>
          <div className="lg:col-span-6 space-y-5">
            <Skeleton className="h-7 w-32" />
            <Skeleton className="h-10 w-4/5" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-14 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (notFound || !product) {
    return (
      <>
        <SEO title="Product Not Found" noindex />
        <div className="container py-20 text-center max-w-lg">
          <PackageOpen className="mx-auto h-14 w-14 text-slate-300" />
          <h1 className="mt-4 text-2xl font-extrabold text-brand-navy">Product Unavailable</h1>
          <p className="mt-2 text-sm text-slate-600">
            This apparel item may have been moved or is no longer listed in our active catalog.
          </p>
          <Button asChild className="mt-6">
            <Link to="/products">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Products</span>
            </Link>
          </Button>
        </div>
      </>
    );
  }

  const images =
    product.images?.length > 0
      ? product.images
      : [{ url: '/images/cat-polo.jpg', publicId: 'default' }];

  const activeImage = images[selectedImageIdx] || images[0];
  const origin =
    import.meta.env.VITE_SITE_URL ||
    (typeof window !== 'undefined' ? window.location.origin : 'https://mktextiles.in');

  const productSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.shortDescription || product.description,
      image: images.map((img) =>
        img.url.startsWith('http') ? img.url : `${origin}${img.url}`
      ),
      brand: {
        '@type': 'Brand',
        name: 'MK Textiles',
      },
      manufacturer: {
        '@type': 'Organization',
        name: 'MK Textiles',
      },
      category: product.category?.name || 'Apparel',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
        { '@type': 'ListItem', position: 2, name: 'Products', item: `${origin}/products` },
        ...(product.category
          ? [
              {
                '@type': 'ListItem',
                position: 3,
                name: product.category.name,
                item: `${origin}/products/category/${product.category.slug}`,
              },
              {
                '@type': 'ListItem',
                position: 4,
                name: product.name,
                item: `${origin}/products/${product.slug}`,
              },
            ]
          : [
              {
                '@type': 'ListItem',
                position: 3,
                name: product.name,
                item: `${origin}/products/${product.slug}`,
              },
            ]),
      ],
    },
  ];

  // Normalize specifications (supports [{label, value}] or string array)
  const specsList = Array.isArray(product.specifications)
    ? product.specifications.filter(Boolean)
    : [];

  return (
    <>
      <SEO
        title={`${product.name}${product.category?.name ? ` – ${product.category.name}` : ''}`}
        description={
          product.shortDescription ||
          `Wholesale ${product.name} manufactured by MK Textiles in Nagpur. Custom sizes, colours and logo branding available for bulk orders.`
        }
        canonicalPath={`/products/${product.slug}`}
        ogImage={activeImage.url}
        ogType="product"
        structuredData={productSchema}
      />

      {/* Breadcrumb Bar */}
      <div className="border-b border-slate-100 bg-brand-surface">
        <div className="container py-3.5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500"
          >
            <Link to="/" className="hover:text-brand-magenta">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/products" className="hover:text-brand-magenta">
              Products
            </Link>
            {product.category && (
              <>
                <ChevronRight className="h-3.5 w-3.5" />
                <Link
                  to={`/products/category/${product.category.slug}`}
                  className="hover:text-brand-magenta"
                >
                  {product.category.name}
                </Link>
              </>
            )}
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-brand-navy line-clamp-1">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Main Section */}
      <section className="py-7 sm:py-14 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 gap-7 sm:gap-10 lg:grid-cols-12 items-start">
            {/* Left: Multiple Product Images Gallery with Smooth Crossfade */}
            <div className="animate-hero-up lg:col-span-6 space-y-4" style={{ animationDelay: '40ms' }}>
              {(() => {
                const isWarmFlatLay =
                  activeImage.url?.includes('Gemini_Generated_Image_df9cb8b5bf47a26b') ||
                  activeImage.url?.includes('jersey 1.png') ||
                  activeImage.url?.includes('jersey 2 edited.png') ||
                  activeImage.url?.includes('event tshirt.png') ||
                  activeImage.url?.includes('event tshirt 2.png') ||
                  activeImage.url?.includes('marathon1.png') ||
                  activeImage.url?.includes('marathon2.png');
                const isLightGreyFlatLay =
                  /\/images\/(polo[1-4]|sports polo [1-3]|premium tshirt|printed tshirt|mutiple printed tshirt|team cricket jersey|team track suit|custom track suit|team sportswear|office tshirt|staff uniform|custom staff uniform|custom logo tshirt|custom logo tshirt 2|towels and cleaner|duvet|apron)\.png$/i.test(
                    activeImage.url || ''
                  );
                const isSchoolSportsImg =
                  activeImage.url?.includes('Four Children in Colourful Sports Uniforms') ||
                  activeImage.url?.includes('sublimation jersey.png') ||
                  activeImage.url?.includes('printed promotional tshirt.png') ||
                  activeImage.url?.includes('Chef coat.png') ||
                  activeImage.url?.includes('holi event.png') ||
                  activeImage.url?.includes('caps 1.png') ||
                  activeImage.url?.includes('caps 2.png');
                const isContainImage = isWarmFlatLay || isLightGreyFlatLay || isSchoolSportsImg;
                const containBgStyle = isWarmFlatLay
                  ? { background: 'linear-gradient(135deg, #ece9e2 0%, #dcd7cb 55%, #cbc3b8 100%)' }
                  : isLightGreyFlatLay
                    ? { background: 'linear-gradient(180deg, #f3f3f4 0%, #e9e9e9 100%)' }
                    : isSchoolSportsImg
                      ? { backgroundColor: '#fefefe' }
                      : undefined;

                return (
                  <div
                    style={containBgStyle}
                    className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-brand-surface shadow-soft"
                  >
                    <img
                      key={`${activeImage.url}-${selectedImageIdx}`}
                      src={activeImage.url}
                      alt={`${product.name} - Image ${selectedImageIdx + 1}`}
                      className={cn(
                        'animate-image-crossfade aspect-square w-full transition-transform duration-700 ease-luxury group-hover:scale-[1.03]',
                        isContainImage ? 'object-contain object-center' : 'object-cover'
                      )}
                    />
                  </div>
                );
              })()}

              {images.length > 1 && (
                <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                  {images.map((img, idx) => (
                    <button
                      key={`${img.url}-${idx}`}
                      type="button"
                      onClick={() => setSelectedImageIdx(idx)}
                      className={cn(
                        'overflow-hidden rounded-xl border-2 bg-brand-surface transition-all duration-200 ease-luxury active:scale-95 focus:outline-none',
                        selectedImageIdx === idx
                          ? 'border-brand-magenta ring-2 ring-brand-magenta/25 scale-[1.03] shadow-sm'
                          : 'border-slate-200/80 opacity-75 hover:opacity-100 hover:-translate-y-0.5 hover:border-brand-navy/30'
                      )}
                      aria-label={`View image ${idx + 1} of ${product.name}`}
                    >
                      <img
                        src={img.url}
                        alt={`${product.name} thumbnail ${idx + 1}`}
                        className="aspect-square w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Product Information & Wholesale Enquiry with Staggered Entrance */}
            <div className="animate-hero-up lg:col-span-6" style={{ animationDelay: '130ms' }}>
              {product.category && (
                <Link to={`/products/category/${product.category.slug}`}>
                  <Badge variant="orange" className="mb-3">
                    {product.category.name}
                  </Badge>
                </Link>
              )}

              <h1 className="text-2xl sm:text-4xl font-extrabold text-brand-navy leading-tight">
                {product.name}
              </h1>

              {product.shortDescription && (
                <p className="mt-3 text-base font-medium text-slate-700 leading-relaxed">
                  {product.shortDescription}
                </p>
              )}

              {product.description && (
                <div className="mt-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed whitespace-pre-line">
                  {product.description}
                </div>
              )}

              {/* Available Sizes */}
              {product.sizes?.length > 0 && (
                <div className="mt-6 pt-6 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-navy">
                    <Ruler className="h-4 w-4 text-brand-magenta" />
                    <span>Available Sizes</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <span
                        key={size}
                        className="inline-flex min-w-[2.75rem] items-center justify-center rounded-lg border border-slate-200 bg-brand-surface px-3 py-1.5 text-xs font-bold text-brand-navy"
                      >
                        {size}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Available Colours */}
              {product.colours?.length > 0 && (
                <div className="mt-6 pt-6 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-navy">
                    <Palette className="h-4 w-4 text-brand-magenta" />
                    <span>Available Colours</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.colours.map((colour) => (
                      <span
                        key={colour}
                        className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs"
                      >
                        {colour}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Specifications */}
              {specsList.length > 0 && (
                <div className="mt-6 pt-6 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-navy mb-3">
                    <ClipboardList className="h-4 w-4 text-brand-magenta" />
                    <span>Specifications</span>
                  </div>
                  <div className="overflow-hidden rounded-xl border border-slate-200/80 divide-y divide-slate-100">
                    {specsList.map((spec, idx) => {
                      if (typeof spec === 'string') {
                        return (
                          <div key={idx} className="px-4 py-2.5 text-sm text-slate-700 bg-white">
                            {spec}
                          </div>
                        );
                      }
                      return (
                        <div
                          key={`${spec.label}-${idx}`}
                          className="grid grid-cols-12 px-4 py-2.5 text-sm bg-white even:bg-brand-surface/50"
                        >
                          <span className="col-span-5 font-semibold text-brand-navy">
                            {spec.label}
                          </span>
                          <span className="col-span-7 text-slate-600">{spec.value}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Customisation Details */}
              {product.customisationDetails && (
                <div className="mt-6 rounded-2xl border border-brand-magenta/15 bg-brand-magenta-light/70 p-5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-magenta">
                    <Sparkles className="h-4 w-4" />
                    <span>Customisation Available</span>
                  </div>
                  <p className="mt-2 text-sm text-brand-navy/90 leading-relaxed whitespace-pre-line">
                    {product.customisationDetails}
                  </p>
                </div>
              )}

              {/* Primary Enquire Now CTA */}
              <div className="mt-8 rounded-2xl border border-slate-200 bg-brand-surface p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Wholesale &amp; Bulk Order Enquiry
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Share your required quantity, size breakup and logo customisation details for a
                  factory-direct wholesale quotation.
                </p>
                <div className="mt-4 flex flex-col sm:flex-row gap-3">
                  <Button asChild variant="whatsapp" size="lg" className="flex-1">
                    <a
                      href={getProductWhatsAppUrl(product.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-5 w-5" />
                      <span>Enquire Now on WhatsApp</span>
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <a href={BUSINESS_INFO.phoneTel}>
                      <Phone className="h-4 w-4 text-brand-magenta" />
                      <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
