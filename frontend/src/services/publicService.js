import api from './api';
import { DEFAULT_HERO_BANNER } from '@/utils/constants';
import { FALLBACK_CATEGORIES, FALLBACK_PRODUCTS } from './fallbackCatalogData';

function getActiveFallbackStore() {
  if (import.meta.env.DEV && typeof sessionStorage !== 'undefined') {
    try {
      const raw = sessionStorage.getItem('mk_dev_admin_store_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          categories: (parsed.categories || FALLBACK_CATEGORIES).filter((c) => c.isActive),
          products: parsed.products || FALLBACK_PRODUCTS,
          bannerUrl: parsed.banner?.image?.url || DEFAULT_HERO_BANNER,
        };
      }
    } catch {
      // ignore
    }
  }
  return {
    categories: FALLBACK_CATEGORIES.filter((c) => c.isActive),
    products: FALLBACK_PRODUCTS,
    bannerUrl: DEFAULT_HERO_BANNER,
  };
}

function isBackendUnreachable(err) {
  // Vite dev proxy returns HTTP 500 when localhost:5000 is offline (ECONNREFUSED),
  // gateways return 502/503/504, and direct network errors have !err.response.
  // Static hosts (Vercel/Netlify/etc.) return HTTP 404 without the Express backend's
  // JSON shape `{ success: false, message }`, whereas real backend 404s include `success: false`.
  if (!err.response) return true;
  if (err.response.status >= 500) return true;
  if (err.response.status === 404 && err.response.data?.success !== false) return true;
  return false;
}

function filterFallbackProducts(params = {}) {
  const { products: sourceProducts } = getActiveFallbackStore();
  const page = Math.max(1, Number(params.page) || 1);
  const limit = Math.max(1, Number(params.limit) || 12);
  let filtered = sourceProducts.filter((p) => p.isActive && p.category?.isActive);

  if (params.category) {
    const catSlug = String(params.category).toLowerCase().trim();
    filtered = filtered.filter(
      (p) => p.category.slug === catSlug || p.category._id === catSlug
    );
  }

  if (params.search && String(params.search).trim()) {
    const q = String(params.search).toLowerCase().trim();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.shortDescription || '').toLowerCase().includes(q)
    );
  }

  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;
  const products = filtered.slice(start, start + limit);

  return {
    success: true,
    products,
    pagination: { total, page, limit, pages },
  };
}

export const publicService = {
  async getCategories() {
    try {
      const { data } = await api.get('/categories');
      if (data && Array.isArray(data.categories)) {
        // If connected DB has never been seeded yet (0 documents in DB), serve development dummy categories
        if (data.categories.length === 0 && data.hasSeededData !== true) {
          return { success: true, categories: getActiveFallbackStore().categories };
        }
        return data;
      }
      return { success: true, categories: getActiveFallbackStore().categories };
    } catch (err) {
      if (isBackendUnreachable(err)) {
        return { success: true, categories: getActiveFallbackStore().categories };
      }
      throw err;
    }
  },

  async getCategoryBySlug(slug) {
    const cleanSlug = String(slug || '').toLowerCase().trim();
    try {
      const { data } = await api.get(`/categories/${encodeURIComponent(cleanSlug)}`);
      if (data && data.category) {
        return data;
      }
      throw new Error('Invalid category response');
    } catch (err) {
      if (isBackendUnreachable(err) || err.message === 'Invalid category response') {
        const category = FALLBACK_CATEGORIES.find((c) => c.slug === cleanSlug && c.isActive);
        if (!category) {
          throw new Error('Category not found');
        }
        return { success: true, category };
      }
      // Also fall back if an unseeded backend returned 404 before initial catalog seed
      const fallbackCategory = FALLBACK_CATEGORIES.find(
        (c) => c.slug === cleanSlug && c.isActive
      );
      if (fallbackCategory) {
        try {
          const catList = await api.get('/categories');
          if (catList.data?.categories?.length === 0 && catList.data?.hasSeededData !== true) {
            return { success: true, category: fallbackCategory };
          }
        } catch {
          return { success: true, category: fallbackCategory };
        }
      }
      throw err;
    }
  },

  async getProducts(params = {}) {
    try {
      const { data } = await api.get('/products', { params });
      if (data && Array.isArray(data.products)) {
        if (data.products.length === 0 && data.hasSeededData !== true) {
          return filterFallbackProducts(params);
        }
        return data;
      }
      return filterFallbackProducts(params);
    } catch (err) {
      if (isBackendUnreachable(err)) {
        return filterFallbackProducts(params);
      }
      throw err;
    }
  },

  async getProductBySlug(slug) {
    const cleanSlug = String(slug || '').toLowerCase().trim();
    try {
      const { data } = await api.get(`/products/${encodeURIComponent(cleanSlug)}`);
      if (data && data.product) {
        return data;
      }
      throw new Error('Invalid product response');
    } catch (err) {
      if (isBackendUnreachable(err) || err.message === 'Invalid product response') {
        const product = FALLBACK_PRODUCTS.find(
          (p) => p.slug === cleanSlug && p.isActive && p.category?.isActive
        );
        if (!product) {
          throw new Error('Product not found');
        }
        return { success: true, product };
      }
      const fallbackProduct = FALLBACK_PRODUCTS.find(
        (p) => p.slug === cleanSlug && p.isActive && p.category?.isActive
      );
      if (fallbackProduct) {
        try {
          const catList = await api.get('/categories');
          if (catList.data?.categories?.length === 0 && catList.data?.hasSeededData !== true) {
            return { success: true, product: fallbackProduct };
          }
        } catch {
          return { success: true, product: fallbackProduct };
        }
      }
      throw err;
    }
  },

  async getBanner() {
    try {
      const { data } = await api.get('/banner');
      if (data && data.banner) {
        return data;
      }
      return {
        success: true,
        banner: { image: { url: getActiveFallbackStore().bannerUrl, publicId: '' }, isDefault: true },
      };
    } catch (err) {
      if (isBackendUnreachable(err)) {
        return {
          success: true,
          banner: { image: { url: getActiveFallbackStore().bannerUrl, publicId: '' }, isDefault: true },
        };
      }
      throw err;
    }
  },
};
