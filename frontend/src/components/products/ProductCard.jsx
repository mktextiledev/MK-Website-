import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getProductWhatsAppUrl } from '@/utils/whatsapp';

export function ProductCard({ product, index = 0 }) {
  const primaryImage = product.images?.[0]?.url || '/images/cat-polo.jpg';
  const categoryName = product.category?.name || 'Apparel';
  const staggerDelay = Math.min(index, 11) * 45;
  const isWarmFlatLay =
    product.slug === 'custom-school-uniform' ||
    primaryImage.includes('Gemini_Generated_Image_df9cb8b5bf47a26b') ||
    primaryImage.includes('jersey 1.png') ||
    primaryImage.includes('jersey 2 edited.png') ||
    primaryImage.includes('event tshirt.png') ||
    primaryImage.includes('event tshirt 2.png') ||
    primaryImage.includes('marathon1.png') ||
    primaryImage.includes('marathon2.png');
  const isLightGreyFlatLay =
    /\/images\/(polo[1-4]|sports polo [1-3]|premium tshirt|printed tshirt|mutiple printed tshirt|team cricket jersey|team track suit|custom track suit|team sportswear|office tshirt|staff uniform|custom staff uniform|custom logo tshirt|custom logo tshirt 2|towels and cleaner|duvet|apron)\.png$/i.test(
      primaryImage
    );
  const isSchoolSportsImg =
    product.slug === 'school-sports-uniform' ||
    primaryImage.includes('Four Children in Colourful Sports Uniforms') ||
    primaryImage.includes('sublimation jersey.png') ||
    primaryImage.includes('printed promotional tshirt.png') ||
    primaryImage.includes('Chef coat.png') ||
    primaryImage.includes('holi event.png') ||
    primaryImage.includes('caps 1.png') ||
    primaryImage.includes('caps 2.png');
  const isContainImage = isWarmFlatLay || isLightGreyFlatLay || isSchoolSportsImg;
  const containBgStyle = isWarmFlatLay
    ? { background: 'linear-gradient(135deg, #ece9e2 0%, #dcd7cb 55%, #cbc3b8 100%)' }
    : isLightGreyFlatLay
      ? { background: 'linear-gradient(180deg, #f3f3f4 0%, #e9e9e9 100%)' }
      : isSchoolSportsImg
        ? { backgroundColor: '#fefefe' }
        : undefined;

  return (
    <article
      style={{ animationDelay: `${staggerDelay}ms` }}
      className="animate-hero-up group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-soft transition-all duration-300 ease-luxury hover:-translate-y-1.5 hover:shadow-elevated hover:border-brand-magenta/30"
    >
      {/* Large Product Photograph with Restrained Hover Zoom */}
      <Link
        to={`/products/${product.slug}`}
        style={containBgStyle}
        className="relative aspect-[4/4.3] w-full overflow-hidden bg-brand-surface"
      >
        <img
          src={primaryImage}
          alt={product.name}
          loading="lazy"
          className={
            isContainImage
              ? 'h-full w-full object-contain object-center transition-transform duration-500 ease-luxury group-hover:scale-[1.04]'
              : 'h-full w-full object-cover object-top transition-transform duration-500 ease-luxury group-hover:scale-[1.04]'
          }
        />
        {/* Category Label with Brand Orange Highlight Dot */}
        <div className="absolute left-3 top-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-magenta/90 backdrop-blur-xs px-3 py-1 text-[11px] font-bold text-white shadow-xs transition-transform duration-300 group-hover:scale-[1.02]">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
            <span>{categoryName}</span>
          </span>
        </div>
      </Link>

      {/* Product Body */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <Link to={`/products/${product.slug}`}>
            <h3 className="text-base sm:text-lg font-bold text-brand-navy group-hover:text-brand-magenta transition-colors duration-200 line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1.5 sm:mt-2 text-[13px] sm:text-sm text-brand-navy/70 line-clamp-2 leading-relaxed">
            {product.shortDescription || product.description}
          </p>

          {/* Available Sizes Preview */}
          {product.sizes?.length > 0 && (
            <div className="mt-3 sm:mt-3.5 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-navy/50">
                Sizes:
              </span>
              {product.sizes.slice(0, 5).map((size) => (
                <span
                  key={size}
                  className="rounded-md bg-brand-surface px-2 py-0.5 text-[11px] font-semibold text-brand-navy transition-colors duration-200 group-hover:bg-brand-magenta-light/60"
                >
                  {size}
                </span>
              ))}
              {product.sizes.length > 5 && (
                <span className="text-[11px] text-brand-navy/50">+{product.sizes.length - 5}</span>
              )}
            </div>
          )}
        </div>

        {/* Action Buttons: View Details full-width, then WhatsApp Enquiry full-width */}
        <div className="mt-4 sm:mt-5 pt-3.5 sm:pt-4 border-t border-slate-100 flex flex-col gap-2">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="w-full text-xs"
          >
            <Link to={`/products/${product.slug}`}>
              <span>View Details</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </Link>
          </Button>

          <Button
            asChild
            variant="whatsapp"
            size="sm"
            className="w-full text-xs"
          >
            <a
              href={getProductWhatsAppUrl(product.name)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/btn:scale-110" />
              <span>WhatsApp Enquiry</span>
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
}
