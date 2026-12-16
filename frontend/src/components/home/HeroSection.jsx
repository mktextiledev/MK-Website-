import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutGrid, FileText, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCatalog } from '@/hooks/useCatalog';
import { DEFAULT_HERO_BANNER } from '@/utils/constants';
import { getGeneralQuoteWhatsAppUrl } from '@/utils/whatsapp';

export function HeroSection() {
  const { heroBannerUrl } = useCatalog();
  const activeBanner = heroBannerUrl || DEFAULT_HERO_BANNER;

  return (
    <section className="relative overflow-hidden bg-[#F7F7F9] border-b border-slate-200/60">
      {/* Desktop Split-Layout Right Apparel Showcase Image (Desktop UNCHANGED) */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[64%] z-0 overflow-hidden">
        <img
          src={activeBanner}
          alt="MK Textiles folded polo t-shirts in navy, white, magenta and orange alongside athletic sports tracksuit"
          className="animate-hero-image h-full w-full object-cover object-right"
          onError={(e) => {
            if (e.currentTarget.src !== window.location.origin + DEFAULT_HERO_BANNER) {
              e.currentTarget.src = DEFAULT_HERO_BANNER;
            }
          }}
        />
        {/* Soft left transition blending seamlessly into the clean light text area */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-56 bg-gradient-to-r from-[#F7F7F9] via-[#F7F7F9]/80 to-transparent"
        />
      </div>

      {/* Hero Staggered Text & CTAs (compact mobile rhythm, desktop lg:* UNCHANGED) */}
      <div className="container relative z-10 pt-6 pb-4 sm:pt-12 sm:pb-8 lg:pt-20 lg:pb-28">
        <div className="max-w-xl">
          {/* Eyebrow */}
          <div
            className="animate-hero-up inline-flex items-center gap-2 sm:gap-3 mb-2.5 sm:mb-4"
            style={{ animationDelay: '40ms' }}
          >
            <span className="text-[10px] min-[390px]:text-[11px] sm:text-xs font-bold uppercase tracking-[0.13em] sm:tracking-[0.2em] text-brand-navy">
              Textile Manufacturer &amp; Wholesale Supplier
            </span>
            <span className="h-[2px] w-6 sm:w-10 shrink-0 bg-brand-orange rounded-full" />
          </div>

          {/* Main Heading: Two-line wrap preserved cleanly at 360px–430px, desktop lg:text-[3.35rem] UNCHANGED */}
          <h1 className="text-[1.62rem] min-[375px]:text-[1.72rem] min-[390px]:text-[1.82rem] min-[430px]:text-[1.98rem] sm:text-5xl lg:text-[3.35rem] font-extrabold leading-[1.15] lg:leading-[1.12] tracking-tight text-brand-navy">
            <span className="animate-hero-up block" style={{ animationDelay: '110ms' }}>
              Quality Apparel.
            </span>
            <span
              className="animate-hero-up mt-0.5 sm:mt-1 block text-brand-magenta"
              style={{ animationDelay: '210ms' }}
            >
              Crafted for Every Need.
            </span>
          </h1>

          {/* Supporting Copy */}
          <p
            className="animate-hero-up mt-3 sm:mt-5 max-w-md sm:max-w-lg text-[13.5px] min-[390px]:text-sm sm:text-[17px] text-brand-navy/80 leading-[1.6] sm:leading-relaxed"
            style={{ animationDelay: '320ms' }}
          >
            Manufacturing and supplying polo t-shirts, round neck t-shirts, sportswear, school
            uniforms and tracksuits for schools, teams, businesses and institutions.
          </p>

          {/* CTA Buttons: Balanced side-by-side 2-col row on mobile, desktop sm:/lg: flex UNCHANGED */}
          <div
            className="animate-hero-up mt-5 sm:mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-4"
            style={{ animationDelay: '420ms' }}
          >
            <Button
              asChild
              size="lg"
              className="h-10 px-3 text-xs min-[390px]:text-[13px] sm:h-12 sm:px-6 sm:text-base w-full sm:w-auto"
            >
              <Link to="/products">
                <LayoutGrid className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                <span>Explore Products</span>
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="bg-white border-brand-navy/25 h-10 px-3 text-xs min-[390px]:text-[13px] sm:h-12 sm:px-6 sm:text-base w-full sm:w-auto"
            >
              <a
                href={getGeneralQuoteWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-brand-navy transition-colors duration-200 group-hover/btn:text-brand-magenta" />
                <span>Request a Quote</span>
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Crisp Hero Apparel Showcase (centered framing on the 5 folded garments) */}
      <div className="lg:hidden pt-1 pb-12 sm:pb-16 px-5">
        <div className="animate-hero-image mx-auto max-w-2xl overflow-hidden rounded-2xl border border-slate-200/85 bg-white shadow-soft">
          <img
            src={activeBanner}
            alt="MK Textiles folded polo t-shirts and sports tracksuit showcase"
            className="aspect-[16/10] w-full object-cover object-[88%_center] sm:object-right"
            onError={(e) => {
              if (e.currentTarget.src !== window.location.origin + DEFAULT_HERO_BANNER) {
                e.currentTarget.src = DEFAULT_HERO_BANNER;
              }
            }}
          />
        </div>
      </div>
    </section>
  );
}
