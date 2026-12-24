import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, Clock, MapPin, MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Reveal } from './Reveal';
import { useCatalog } from '@/hooks/useCatalog';
import { BUSINESS_INFO } from '@/utils/constants';
import { getGeneralQuoteWhatsAppUrl } from '@/utils/whatsapp';

export function Footer() {
  const { categories } = useCatalog();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white">
      {/* Signature Dark Navy Get in Touch Band */}
      <div className="bg-brand-magenta text-white">
        <div className="container py-8 sm:py-10">
          <Reveal
            variant="fade-up"
            duration={650}
            className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-6 items-start"
          >
            {/* Column 1: Heading with Orange Accent Bar */}
            <div className="lg:col-span-3 border-l-[3px] border-brand-orange pl-4">
              <h3 className="text-lg sm:text-xl font-extrabold leading-snug text-white">
                Get in Touch
                <br className="hidden sm:inline" /> with Us
              </h3>
              <p className="mt-1.5 sm:mt-2 text-xs text-slate-300 leading-relaxed">
                For product enquiries, bulk orders or customisation, reach out to us today.
              </p>
            </div>

            {/* Column 2: Phone */}
            <div className="group lg:col-span-2 lg:border-l lg:border-white/15 lg:pl-5 flex items-start gap-3">
              <Phone className="h-5 w-5 text-brand-orange shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Phone
                </p>
                <a
                  href={BUSINESS_INFO.phoneTel}
                  className="mt-1 block text-base font-extrabold tracking-wide text-white hover:text-brand-orange transition-colors duration-200"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                <p className="mt-0.5 text-[11px] text-slate-400 leading-tight">
                  {BUSINESS_INFO.phoneNote}
                </p>
              </div>
            </div>

            {/* Column 3: Email */}
            <div className="group lg:col-span-2 lg:border-l lg:border-white/15 lg:pl-5 flex items-start gap-3">
              <Mail className="h-5 w-5 text-brand-orange shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110" />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Email
                </p>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="mt-1 block text-xs sm:text-sm font-medium text-white hover:text-brand-orange transition-colors duration-200 break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>

            {/* Column 4: Hours */}
            <div className="group lg:col-span-2 lg:border-l lg:border-white/15 lg:pl-5 flex items-start gap-3">
              <Clock className="h-5 w-5 text-brand-orange shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Hours
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-white leading-relaxed">
                  {BUSINESS_INFO.hoursDays}
                  <br />
                  {BUSINESS_INFO.hoursTime}
                </p>
              </div>
            </div>

            {/* Column 5: Address */}
            <div className="group lg:col-span-3 lg:border-l lg:border-white/15 lg:pl-5 flex items-start gap-3">
              <MapPin className="h-5 w-5 text-brand-orange shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Address
                </p>
                <a
                  href={BUSINESS_INFO.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-xs sm:text-sm text-slate-200 hover:text-brand-orange transition-colors duration-200 leading-relaxed"
                >
                  {BUSINESS_INFO.address}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Main White Footer with Logo, Nav Links, Dynamic Categories, Contact */}
      <div className="border-t border-slate-100 bg-white">
        <div className="container py-8 sm:py-10">
          <Reveal
            variant="fade-up"
            duration={650}
            className="grid grid-cols-2 gap-7 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8"
          >
            {/* Brand Column */}
            <div className="col-span-2 sm:col-span-2 lg:col-span-4">
              <Link
                to="/"
                aria-label="MK Textiles Home"
                className="inline-block transition-opacity duration-200 hover:opacity-90"
              >
                <BrandLogo />
              </Link>
              <p className="mt-3 text-[13.5px] sm:text-sm text-slate-600 leading-relaxed max-w-sm">
                Nagpur-based apparel manufacturer and wholesale supplier delivering polo t-shirts,
                round neck t-shirts, sportswear, school uniforms and tracksuits across India.
              </p>
            </div>

            {/* Navigation Links */}
            <div className="col-span-1 lg:col-span-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-navy">
                Quick Links
              </h4>
              <ul className="mt-3 space-y-2 text-[13.5px] sm:text-sm font-medium text-slate-600">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'About Us', to: '/about' },
                  { label: 'Products', to: '/products' },
                  { label: 'Manufacturing', to: '/manufacturing' },
                  { label: 'Contact Us', to: '/contact' },
                ].map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-brand-magenta"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dynamic Product Categories */}
            <div className="col-span-1 lg:col-span-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-navy">
                Product Categories
              </h4>
              <ul className="mt-3 space-y-2 text-[13.5px] sm:text-sm font-medium text-slate-600">
                {categories.length > 0 ? (
                  categories.map((cat) => (
                    <li key={cat._id || cat.slug}>
                      <Link
                        to={`/products/category/${cat.slug}`}
                        className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-brand-magenta"
                      >
                        {cat.name}
                      </Link>
                    </li>
                  ))
                ) : (
                  <li>
                    <Link
                      to="/products"
                      className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-brand-magenta"
                    >
                      Explore All Apparel
                    </Link>
                  </li>
                )}
              </ul>
            </div>

            {/* Wholesale Enquiry & Direct Contact */}
            <div className="col-span-2 sm:col-span-2 lg:col-span-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-navy">
                Wholesale Enquiries
              </h4>
              <div className="mt-3 space-y-2 text-[13.5px] sm:text-sm text-slate-600">
                <p>
                  <a
                    href={BUSINESS_INFO.phoneTel}
                    className="font-semibold text-brand-navy hover:text-brand-magenta transition-colors duration-200"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="hover:text-brand-magenta transition-colors duration-200 break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </p>
                <div className="pt-1.5">
                  <a
                    href={getGeneralQuoteWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-bold text-brand-navy transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-magenta hover:text-brand-magenta hover:shadow-xs active:scale-[0.98]"
                  >
                    <MessageCircle className="h-4 w-4 text-brand-magenta" />
                    <span>WhatsApp Wholesale Desk</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom Copyright Bar & Developer Credit */}
        <div className="border-t border-slate-100 bg-brand-surface/70">
          <div className="container py-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-1.5 text-center sm:text-left text-xs text-slate-500">
              <p>© {currentYear} MK Textiles. All Rights Reserved.</p>
              <p className="font-medium text-slate-500 text-[11.5px] sm:text-xs">
                Manufacturer &nbsp;|&nbsp; Supplier &nbsp;|&nbsp; Bulk Apparel Solutions
              </p>
            </div>
            <p className="mt-2.5 pt-2.5 border-t border-slate-200/60 text-center text-[11px] text-slate-400">
              Designed &amp; Developed by{' '}
              <a
                href="https://buildnbrew.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-navy/75 hover:text-brand-magenta transition-colors duration-200"
              >
                Build N Brew
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
