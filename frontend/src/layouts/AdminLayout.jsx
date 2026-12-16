import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  Shirt,
  Image as ImageIcon,
  ExternalLink,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { SEO } from '@/components/common/SEO';
import { PageTransition } from '@/components/common/PageTransition';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/utils/cn';

const NAV_ITEMS = [
  {
    label: 'Dashboard',
    to: '/admin/dashboard',
    icon: LayoutDashboard,
    end: true,
  },
  {
    label: 'Categories',
    to: '/admin/categories',
    icon: FolderKanban,
  },
  {
    label: 'Products',
    to: '/admin/products',
    icon: Shirt,
  },
  {
    label: 'Homepage Banner',
    to: '/admin/banner',
    icon: ImageIcon,
  },
];

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login', { replace: true });
  };

  const currentModuleTitle = (() => {
    if (location.pathname.startsWith('/admin/categories')) return 'Categories';
    if (location.pathname.startsWith('/admin/products')) return 'Products';
    if (location.pathname.startsWith('/admin/banner')) return 'Homepage Banner';
    return 'Dashboard';
  })();

  const SidebarContent = ({ onNavigate }) => (
    <div className="flex h-full flex-col justify-between bg-brand-navy text-white">
      <div>
        {/* Brand Header */}
        <div className="border-b border-white/10 px-6 py-5">
          <BrandLogo variant="dark" />
          <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-orange">
            Simple Admin Panel
          </p>
        </div>

        {/* Strictly ONLY the requested management modules */}
        <nav className="mt-5 space-y-1.5 px-3" aria-label="Admin Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onNavigate}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-150',
                    isActive
                      ? 'bg-brand-magenta text-white shadow-sm'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white hover:translate-x-0.5'
                  )
                }
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}

          {/* View Website */}
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onNavigate}
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-300 transition-all duration-150 hover:bg-white/10 hover:text-white hover:translate-x-0.5"
          >
            <ExternalLink className="h-5 w-5 shrink-0" />
            <span>View Website</span>
          </a>
        </nav>
      </div>

      {/* Bottom Admin Info + Logout */}
      <div className="border-t border-white/10 p-4 space-y-3">
        {admin && (
          <div className="px-2">
            <p className="text-xs font-bold text-white truncate">{admin.name}</p>
            <p className="text-[11px] text-slate-400 truncate">{admin.email}</p>
          </div>
        )}
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-red-600 active:scale-[0.98]"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <SEO title={`Admin – ${currentModuleTitle}`} noindex />

      <div className="flex min-h-screen bg-brand-surface text-brand-navy">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:fixed lg:inset-y-0 lg:z-30 lg:flex lg:w-64 lg:flex-col">
          <SidebarContent />
        </aside>

        {/* Mobile Sidebar with Smooth Slide Transition */}
        <div
          className={cn(
            'fixed inset-0 z-50 lg:hidden transition-opacity duration-200',
            sidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          )}
          aria-hidden={!sidebarOpen}
        >
          <div
            className="fixed inset-0 bg-brand-navy/60 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <div
            className={cn(
              'fixed inset-y-0 left-0 w-64 shadow-elevated transition-transform duration-250 ease-luxury',
              sidebarOpen ? 'translate-x-0' : '-translate-x-full'
            )}
          >
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="absolute right-3 top-4 rounded-lg p-1.5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
            <SidebarContent onNavigate={() => setSidebarOpen(false)} />
          </div>
        </div>

        {/* Main Content Column */}
        <div className="flex flex-1 flex-col lg:pl-64">
          {/* Top Bar */}
          <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 backdrop-blur-xs px-4 sm:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="inline-flex lg:hidden items-center justify-center rounded-xl p-2 text-brand-navy transition-colors hover:bg-brand-surface active:scale-95"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <h1 className="text-lg font-extrabold text-brand-navy">{currentModuleTitle}</h1>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-brand-navy transition-all duration-150 hover:border-brand-magenta hover:text-brand-magenta hover:shadow-2xs active:scale-[0.98]"
              >
                <span>View Website</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </header>

          {/* Module Body with Restrained Route Fade */}
          <main className="flex-1 p-4 sm:p-8">
            <div className="mx-auto max-w-6xl">
              <PageTransition mode="admin">
                <Outlet />
              </PageTransition>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
