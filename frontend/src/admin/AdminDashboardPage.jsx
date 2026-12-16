import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FolderKanban,
  Shirt,
  CheckCircle2,
  Plus,
  Image as ImageIcon,
  Pencil,
  ArrowRight,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { adminService } from '@/services/adminService';

export function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalCategories: 0,
    totalProducts: 0,
    activeProducts: 0,
    recentProducts: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadStats() {
      setLoading(true);
      try {
        const res = await adminService.getDashboardStats();
        if (!cancelled && res?.stats) {
          setStats(res.stats);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || 'Unable to load dashboard summary.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadStats();
    return () => {
      cancelled = true;
    };
  }, []);

  const statCards = [
    {
      label: 'Total Categories',
      value: stats.totalCategories,
      icon: FolderKanban,
      iconBg: 'bg-brand-orange-light text-brand-orange',
      linkTo: '/admin/categories',
    },
    {
      label: 'Total Products',
      value: stats.totalProducts,
      icon: Shirt,
      iconBg: 'bg-brand-magenta-light text-brand-magenta',
      linkTo: '/admin/products',
    },
    {
      label: 'Active Products',
      value: stats.activeProducts,
      icon: CheckCircle2,
      iconBg: 'bg-emerald-50 text-emerald-600',
      linkTo: '/admin/products?status=active',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome & Quick Action Buttons */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-brand-navy">
            Welcome to MK Textiles Admin
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Quickly manage your product categories, apparel catalog and homepage hero image.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Button asChild variant="outline">
            <Link to="/admin/categories?action=new">
              <Plus className="h-4 w-4 text-brand-magenta" />
              <span>Add Category</span>
            </Link>
          </Button>

          <Button asChild>
            <Link to="/admin/products/new">
              <Plus className="h-4 w-4" />
              <span>Add Product</span>
            </Link>
          </Button>

          <Button asChild variant="navy">
            <Link to="/admin/banner">
              <ImageIcon className="h-4 w-4" />
              <span>Change Homepage Banner</span>
            </Link>
          </Button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </div>
      )}

      {/* Simple Statistic Cards with Restrained Staggered Fade-In */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              to={card.linkTo}
              style={{ animationDelay: `${idx * 65}ms` }}
              className="animate-admin-page-enter group block"
            >
              <Card className="transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-card group-hover:border-brand-magenta/25">
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {card.label}
                    </p>
                    {loading ? (
                      <Skeleton className="mt-2 h-9 w-16" />
                    ) : (
                      <p className="mt-2 text-3xl font-extrabold text-brand-navy">{card.value}</p>
                    )}
                  </div>
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-105 ${card.iconBg}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Recent Products Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <CardTitle className="text-lg font-extrabold">Recent Products</CardTitle>
          <Button asChild variant="ghost" size="sm">
            <Link to="/admin/products">
              <span>View All Products</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-6 space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          ) : stats.recentProducts?.length === 0 ? (
            <div className="p-10 text-center">
              <p className="text-sm text-slate-500">No products have been added yet.</p>
              <Button asChild size="sm" className="mt-4">
                <Link to="/admin/products/new">
                  <Plus className="h-4 w-4" />
                  <span>Add Your First Product</span>
                </Link>
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16">Image</TableHead>
                  <TableHead>Product Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date Added</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stats.recentProducts.map((product) => (
                  <TableRow key={product._id}>
                    <TableCell>
                      <img
                        src={product.images?.[0]?.url || '/images/cat-polo.jpg'}
                        alt={product.name}
                        className="h-11 w-11 rounded-lg object-cover border border-slate-200"
                      />
                    </TableCell>
                    <TableCell className="font-bold text-brand-navy">{product.name}</TableCell>
                    <TableCell className="text-slate-600">
                      {product.category?.name || '—'}
                    </TableCell>
                    <TableCell>
                      <Badge variant={product.isActive ? 'success' : 'inactive'}>
                        {product.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-slate-500 text-xs">
                      {product.createdAt
                        ? new Date(product.createdAt).toLocaleDateString('en-IN', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })
                        : '—'}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button asChild variant="outline" size="sm">
                        <Link to={`/admin/products/${product._id}/edit`}>
                          <Pencil className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
