import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ArrowRight,
  MessageCircleMore,
  Phone,
  ChevronDown,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Button } from '@/components/ui/button';
import { getGeneralQuoteWhatsAppUrl } from '@/utils/whatsapp';
import { BUSINESS_INFO, NAV_CATEGORIES_MENU } from '@/utils/constants';
import { cn } from '@/utils/cn';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCatOpen, setMobileCatOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileCatOpen(false);
    setMobileGroup(null);
  };

  const isGroupActive = (group) =>
    group.children.some(
      (c) => location.pathname === `/products/category/${c.slug}`
    ) || location.pathname === group.to;

  return (
    <header
      className={cn(
        'animate-nav-enter sticky top-0 z-40 w-full transition-shadow duration-300',
        scrolled && 'shadow-[0_6px_24px_-4px_rgba(0,0,0,0.22)]'
      )}
    >
      {/* ── Row 1: white top bar ─────────────────────────────────────── */}
      <div className="bg-white border-b border-slate-200/80">
        <div className="container flex h-16 lg:h-[70px] items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Link
            to="/"
            onClick={closeMobile}
            className="shrink-0 justify-self-start flex items-center transition-opacity duration-200 hover:opacity-85 focus:outline-none"
            aria-label="MK Textiles Home"
          >
            <BrandLogo />
          </Link>

          {/* Desktop page links — centered */}
          <nav
            className="hidden lg:flex items-center justify-center gap-6 justify-self-center"
            aria-label="Page Navigation"
          >
            {[
              { label: 'Home', to: '/', end: true },
              { label: 'About Us', to: '/about' },
              { label: 'Manufacturing', to: '/manufacturing' },
              { label: 'Contact Us', to: '/contact' },
            ].map(({ label, to, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  cn(
                    'nav-underline py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-200',
                    isActive
                      ? 'nav-underline-active text-brand-magenta'
                      : 'text-brand-navy hover:text-brand-magenta'
                  )
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center justify-self-end">
            <Button asChild variant="pillGradient" className="px-6 h-11">
              <a href={getGeneralQuoteWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                <MessageCircleMore className="h-4 w-4" />
                <span>Get a Quote</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-brand-surface/60 text-brand-navy transition-colors hover:bg-brand-surface active:scale-95 focus:outline-none focus:ring-2 focus:ring-brand-magenta"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* ── Row 2: magenta category bar — matches footer band ────────── */}
      <div className="hidden lg:block bg-brand-magenta">
        <div className="container">
          <nav className="flex items-end justify-center" aria-label="Category Navigation">

            {/* All Products — plain link */}
            <NavLink
              to="/products"
              end
              className={({ isActive }) =>
                cn(
                  'px-4 pb-2.5 pt-2.5 text-[12.5px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap border-b-[3px]',
                  isActive
                    ? 'border-white text-white'
                    : 'border-transparent text-white/75 hover:text-white'
                )
              }
            >
              All Products
            </NavLink>

            {/* Groups with hover dropdown */}
            {NAV_CATEGORIES_MENU.groups.map((group) => {
              const active = isGroupActive(group);

              // ── Leaf link (Customized — no children, no columns) ──────
              if (!group.children?.length && !group.columns) {
                return (
                  <Link
                    key={group.label}
                    to={group.to}
                    className={cn(
                      'px-4 pb-2.5 pt-2.5 text-[12.5px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap border-b-[3px]',
                      location.pathname.startsWith(group.to)
                        ? 'border-white text-white'
                        : 'border-transparent text-white/75 hover:text-white'
                    )}
                  >
                    {group.label}
                  </Link>
                );
              }

              // ── Multi-column mega-menu (Sports) ───────────────────────
              if (group.columns) {
                return (
                  <div key={group.label} className="group relative flex items-stretch">
                    <button
                      type="button"
                      className={cn(
                        'flex items-center gap-1 px-4 pb-2.5 pt-2.5 text-[12.5px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap border-b-[3px]',
                        active
                          ? 'border-white text-white'
                          : 'border-transparent text-white/75 hover:text-white'
                      )}
                    >
                      {group.label}
                      <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
                    </button>

                    {/* Wide multi-column panel */}
                    <div
                      className={cn(
                        'absolute left-1/2 top-full z-50 -translate-x-1/2',
                        'invisible opacity-0 translate-y-1',
                        'transition-all duration-200 ease-out',
                        'group-hover:visible group-hover:opacity-100 group-hover:translate-y-0',
                        'group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0'
                      )}
                    >
                      <div className="mt-0 overflow-hidden rounded-b-xl bg-white shadow-[0_12px_32px_-6px_rgba(0,0,0,0.18)] border-t-2 border-brand-magenta">
                        <div className="flex gap-0 divide-x divide-slate-100">
                          {group.columns.map((col) => (
                            <div key={col.heading} className="px-6 py-5 min-w-[190px]">
                              <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.14em] text-brand-magenta border-b border-brand-magenta/20 pb-2">
                                {col.heading}
                              </p>
                              <ul className="space-y-0.5">
                                {col.items.map((item) => {
                                  if (!item.slug) {
                                    return (
                                      <li key={item.label}>
                                        <span className="block py-1.5 text-[13px] text-slate-400 cursor-default select-none">
                                          {item.label}
                                        </span>
                                      </li>
                                    );
                                  }

                                  const isPathMatch =
                                    location.pathname === `/products/category/${item.slug}`;
                                  const firstMatch = group.columns
                                    .flatMap((c) => c.items)
                                    .find((i) => i.slug === item.slug);
                                  const isItemActive =
                                    isPathMatch &&
                                    (location.state?.menuItem
                                      ? location.state.menuItem === item.label
                                      : firstMatch?.label === item.label);

                                  return (
                                    <li key={item.label}>
                                      <Link
                                        to={`/products/category/${item.slug}`}
                                        state={{ menuItem: item.label }}
                                        className={cn(
                                          'block py-1.5 text-[13px] font-medium transition-colors',
                                          isItemActive
                                            ? 'text-brand-magenta font-bold'
                                            : 'text-slate-700 hover:text-brand-magenta'
                                        )}
                                      >
                                        {item.label}
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          ))}
                        </div>
                        <div className="border-t border-slate-100 px-6 py-3">
                          <Link
                            to={group.to}
                            className="text-[12px] font-extrabold uppercase tracking-wide text-brand-magenta hover:underline"
                          >
                            Shop All Sports →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              // ── Simple single-column dropdown ─────────────────────────
              return (
                <div key={group.label} className="group relative flex items-stretch">
                  <button
                    type="button"
                    className={cn(
                      'flex items-center gap-1 px-4 pb-2.5 pt-2.5 text-[12.5px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap border-b-[3px]',
                      active
                        ? 'border-brand-magenta text-white'
                        : 'border-transparent text-white/70 hover:text-white'
                    )}
                  >
                    {group.label}
                    <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
                  </button>

                  <div
                    className={cn(
                      'absolute left-1/2 top-full z-50 -translate-x-1/2 min-w-[160px]',
                      'invisible opacity-0 translate-y-1',
                      'transition-all duration-200 ease-out',
                      'group-hover:visible group-hover:opacity-100 group-hover:translate-y-0',
                      'group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0'
                    )}
                  >
                    <div className="mt-0 overflow-hidden rounded-b-xl bg-white shadow-[0_12px_32px_-6px_rgba(0,0,0,0.18)] border-t-2 border-brand-magenta">
                      {group.children.map((child) => (
                        <Link
                          key={child.slug}
                          to={`/products/category/${child.slug}`}
                          className={cn(
                            'block px-4 py-2.5 text-[13px] font-medium whitespace-nowrap transition-colors',
                            location.pathname === `/products/category/${child.slug}`
                              ? 'bg-brand-magenta-light text-brand-magenta font-bold'
                              : 'text-slate-700 hover:bg-brand-magenta-light hover:text-brand-magenta'
                          )}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>
        </div>
      </div>

      {/* ── Mobile Drawer ─────────────────────────────────────────────── */}
      {mobileOpen && (
        <div className="animate-drawer-down lg:hidden max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-slate-100 bg-white shadow-elevated">
          <div className="container py-4 flex flex-col gap-1">

            {[
              { label: 'Home', to: '/', end: true },
              { label: 'About Us', to: '/about' },
              { label: 'Manufacturing', to: '/manufacturing' },
              { label: 'Contact Us', to: '/contact' },
            ].map(({ label, to, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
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
                {label}
              </NavLink>
            ))}

            {/* Mobile categories accordion */}
            <div>
              <button
                type="button"
                onClick={() => setMobileCatOpen((p) => !p)}
                className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-semibold text-brand-navy hover:bg-brand-surface transition-colors"
              >
                <span>Categories</span>
                <ChevronDown className={cn('h-4 w-4 transition-transform duration-200', mobileCatOpen && 'rotate-180')} />
              </button>

              {mobileCatOpen && (
                <div className="animate-drawer-down mt-1 ml-4 pl-3 border-l-2 border-brand-magenta/20 flex flex-col gap-1">
                  <Link to="/products" onClick={closeMobile}
                    className="rounded-lg px-3 py-2 text-sm font-semibold text-brand-magenta hover:bg-brand-magenta-light transition-colors"
                  >All Products</Link>

                  {NAV_CATEGORIES_MENU.groups.map((group) => {
                    if (group.children.length === 0 && !group.columns) {
                      return (
                        <Link key={group.label} to={group.to} onClick={closeMobile}
                          className="rounded-lg px-3 py-2 text-sm font-semibold text-brand-navy hover:bg-brand-surface hover:text-brand-magenta transition-colors"
                        >{group.label}</Link>
                      );
                    }

                    // Flatten columns into a single list for mobile
                    const flatItems = group.columns
                      ? group.columns.flatMap((col) => col.items.filter((i) => i.slug))
                      : group.children;

                    const open = mobileGroup === group.label;
                    return (
                      <div key={group.label}>
                        <button
                          type="button"
                          onClick={() => setMobileGroup((p) => p === group.label ? null : group.label)}
                          className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold text-brand-navy hover:bg-brand-surface hover:text-brand-magenta transition-colors"
                        >
                          <span>{group.label}</span>
                          <ChevronDown className={cn('h-3.5 w-3.5 transition-transform duration-200', open && 'rotate-180')} />
                        </button>
                        {open && (
                          <div className="mt-1 ml-3 pl-3 border-l-2 border-brand-magenta/20 flex flex-col gap-1">
                            {flatItems.map((child) => (
                              <Link key={child.slug + child.label} to={`/products/category/${child.slug}`} onClick={closeMobile}
                                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-brand-surface hover:text-brand-magenta transition-colors"
                              >{child.label}</Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
              <Button asChild variant="pillGradient" className="w-full justify-center">
                <a href={getGeneralQuoteWhatsAppUrl()} target="_blank" rel="noopener noreferrer" onClick={closeMobile}>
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
