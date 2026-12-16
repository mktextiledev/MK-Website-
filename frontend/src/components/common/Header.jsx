import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  MessageCircleMore,
  Phone,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { useCatalog } from '@/hooks/useCatalog';
import { getGeneralQuoteWhatsAppUrl } from '@/utils/whatsapp';
import { BUSINESS_INFO } from '@/utils/constants';
import { cn } from '@/utils/cn';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { categories } = useCatalog();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 14);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isProductsActive = location.pathname.startsWith('/products');

  const navLinkClass = ({ isActive }) =>
    cn(
      'nav-underline py-2 text-[15px] font-semibold transition-colors duration-200',
      isActive
        ? 'nav-underline-active text-brand-magenta'
        : 'text-brand-navy hover:text-brand-magenta'
    );

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileProductsOpen(false);
  };

  return (
    <header
      className={cn(
        'animate-nav-enter sticky top-0 z-40 w-full border-b transition-[background-color,box-shadow,border-color] duration-300',
        scrolled
          ? 'border-slate-200/80 bg-white/95 backdrop-blur-md shadow-[0_8px_28px_-8px_rgba(16,31,60,0.09)]'
          : 'border-slate-100 bg-white'
      )}
    >
      <div className="container flex h-16 lg:h-20 items-center justify-between gap-3 sm:gap-4">
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMobile}
          className="shrink-0 flex items-center transition-opacity duration-200 hover:opacity-90 focus:outline-none"
          aria-label="MK Textiles Home"
        >
          <BrandLogo />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>

          {/* Products Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className={cn(
                  'group nav-underline inline-flex items-center gap-1.5 py-2 text-[15px] font-semibold transition-colors duration-200 focus:outline-none',
                  isProductsActive
                    ? 'nav-underline-active text-brand-magenta'
                    : 'text-brand-navy hover:text-brand-magenta'
                )}
              >
                <span>Products</span>
                <ChevronDown className="h-4 w-4 opacity-75 transition-transform duration-200 group-data-[state=open]:rotate-180" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              <DropdownMenuItem
                onSelect={() => navigate('/products')}
                className="font-semibold text-brand-navy"
              >
                All Apparel Products
              </DropdownMenuItem>
              {categories.length > 0 && <DropdownMenuSeparator />}
              {categories.map((cat) => (
                <DropdownMenuItem
                  key={cat._id || cat.slug}
                  onSelect={() => navigate(`/products/category/${cat.slug}`)}
                >
                  {cat.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <NavLink to="/manufacturing" className={navLinkClass}>
            Manufacturing
          </NavLink>

          <NavLink to="/contact" className={navLinkClass}>
            Contact Us
          </NavLink>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Button asChild variant="pillGradient" className="px-6 h-11">
            <a
              href={getGeneralQuoteWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircleMore className="h-4 w-4" />
              <span>Get a Quote</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
            </a>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-brand-surface/60 text-brand-navy transition-colors duration-150 hover:bg-brand-surface active:scale-95 focus:outline-none focus:ring-2 focus:ring-brand-magenta"
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="animate-drawer-down lg:hidden max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-100 bg-white shadow-elevated">
          <div className="container py-4 flex flex-col gap-1">
            <NavLink
              to="/"
              end
              onClick={closeMobile}
              className={({ isActive }) =>
                cn(
                  'rounded-xl px-4 py-3 text-base font-semibold transition-colors',
                  isActive
                    ? 'bg-brand-magenta-light text-brand-magenta'
                    : 'text-brand-navy hover:bg-brand-surface'
                )
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              onClick={closeMobile}
              className={({ isActive }) =>
                cn(
                  'rounded-xl px-4 py-3 text-base font-semibold transition-colors',
                  isActive
                    ? 'bg-brand-magenta-light text-brand-magenta'
                    : 'text-brand-navy hover:bg-brand-surface'
                )
              }
            >
              About Us
            </NavLink>

            {/* Mobile Products Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setMobileProductsOpen((prev) => !prev)}
                className={cn(
                  'flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors',
                  isProductsActive
                    ? 'bg-brand-magenta-light text-brand-magenta'
                    : 'text-brand-navy hover:bg-brand-surface'
                )}
              >
                <span>Products</span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 transition-transform duration-200',
                    mobileProductsOpen && 'rotate-180'
                  )}
                />
              </button>
              {mobileProductsOpen && (
                <div className="animate-drawer-down mt-1 ml-4 pl-3 border-l-2 border-brand-magenta/20 flex flex-col gap-1">
                  <Link
                    to="/products"
                    onClick={closeMobile}
                    className="rounded-lg px-3 py-2 text-sm font-semibold text-brand-magenta hover:bg-brand-magenta-light transition-colors"
                  >
                    View All Products
                  </Link>
                  {categories.map((cat) => (
                    <Link
                      key={cat._id || cat.slug}
                      to={`/products/category/${cat.slug}`}
                      onClick={closeMobile}
                      className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-brand-surface hover:text-brand-magenta transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/manufacturing"
              onClick={closeMobile}
              className={({ isActive }) =>
                cn(
                  'rounded-xl px-4 py-3 text-base font-semibold transition-colors',
                  isActive
                    ? 'bg-brand-magenta-light text-brand-magenta'
                    : 'text-brand-navy hover:bg-brand-surface'
                )
              }
            >
              Manufacturing
            </NavLink>

            <NavLink
              to="/contact"
              onClick={closeMobile}
              className={({ isActive }) =>
                cn(
                  'rounded-xl px-4 py-3 text-base font-semibold transition-colors',
                  isActive
                    ? 'bg-brand-magenta-light text-brand-magenta'
                    : 'text-brand-navy hover:bg-brand-surface'
                )
              }
            >
              Contact Us
            </NavLink>

            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
              <Button asChild variant="pillGradient" className="w-full justify-center">
                <a
                  href={getGeneralQuoteWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobile}
                >
                  <MessageCircleMore className="h-4 w-4" />
                  <span>Get a Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="outline" className="w-full justify-center">
                <a href={BUSINESS_INFO.phoneTel}>
                  <Phone className="h-4 w-4 text-brand-magenta" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
