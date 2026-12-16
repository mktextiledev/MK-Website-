import { DEFAULT_HERO_BANNER } from '@/utils/constants';
import { slugify } from '@/utils/slugify';
import { FALLBACK_CATEGORIES, FALLBACK_PRODUCTS } from './fallbackCatalogData';

const DEV_SESSION_KEY = 'mk_dev_admin_session';
const DEV_STORE_KEY = 'mk_dev_admin_store_v1';

function getDevStore() {
  try {
    const raw = sessionStorage.getItem(DEV_STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  const initial = {
    categories: FALLBACK_CATEGORIES.map((c, i) => ({
      ...c,
      createdAt: new Date(Date.now() - (20 - i) * 86400000).toISOString(),
    })),
    products: FALLBACK_PRODUCTS.map((p, i) => ({
      ...p,
      createdAt: new Date(Date.now() - (40 - i) * 3600000).toISOString(),
    })),
    banner: {
      image: { url: DEFAULT_HERO_BANNER, publicId: '' },
      updatedAt: new Date().toISOString(),
    },
  };
  sessionStorage.setItem(DEV_STORE_KEY, JSON.stringify(initial));
  return initial;
}

function saveDevStore(store) {
  sessionStorage.setItem(DEV_STORE_KEY, JSON.stringify(store));
}

function requireDevAuth() {
  const session = sessionStorage.getItem(DEV_SESSION_KEY);
  if (!session) {
    const err = new Error('Unauthorized');
    err.response = { status: 401, data: { success: false, message: 'Authentication required.' } };
    throw err;
  }
  return JSON.parse(session);
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export const devAdminPreview = {
  login(credentials) {
    const email = String(credentials?.email || '').toLowerCase().trim();
    const password = String(credentials?.password || '');
    if (email === 'admin@mktextiles.in' && password) {
      const admin = {
        id: 'dev-preview-session',
        name: 'MK Textiles Admin (Preview)',
        email,
      };
      sessionStorage.setItem(DEV_SESSION_KEY, JSON.stringify(admin));
      return { success: true, admin };
    }
    const authErr = new Error('Invalid email or password.');
    authErr.response = {
      status: 401,
      data: { success: false, message: 'Invalid email or password.' },
    };
    throw authErr;
  },

  getMe() {
    const admin = requireDevAuth();
    return { success: true, admin };
  },

  logout() {
    sessionStorage.removeItem(DEV_SESSION_KEY);
    return { success: true, message: 'Logged out successfully.' };
  },

  getDashboardStats() {
    requireDevAuth();
    const store = getDevStore();
    const recentProducts = [...store.products]
      .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
      .slice(0, 5);
    return {
      success: true,
      stats: {
        totalCategories: store.categories.length,
        totalProducts: store.products.length,
        activeProducts: store.products.filter((p) => p.isActive).length,
        recentProducts,
      },
    };
  },

  getCategories() {
    requireDevAuth();
    const store = getDevStore();
    const categories = store.categories.map((cat) => ({
      ...cat,
      productCount: store.products.filter(
        (p) => (p.category?._id || p.category) === cat._id
      ).length,
    }));
    return { success: true, categories };
  },

  createCategory(payload) {
    requireDevAuth();
    const store = getDevStore();
    const cleanSlug = slugify(payload.slug || payload.name);
    if (store.categories.some((c) => c.slug === cleanSlug)) {
      const dupErr = new Error('Duplicate slug');
      dupErr.response = {
        status: 409,
        data: { message: `A category with slug "${cleanSlug}" already exists.` },
      };
      throw dupErr;
    }
    const category = {
      _id: `cat-${Date.now()}`,
      name: payload.name.trim(),
      slug: cleanSlug,
      description: payload.description || '',
      image: payload.image,
      isActive: payload.isActive !== false,
      productCount: 0,
      createdAt: new Date().toISOString(),
    };
    store.categories.push(category);
    saveDevStore(store);
    return { success: true, category };
  },

  updateCategory(id, payload) {
    requireDevAuth();
    const store = getDevStore();
    const idx = store.categories.findIndex((c) => c._id === id);
    if (idx === -1) throw new Error('Category not found');
    const existing = store.categories[idx];
    const nextSlug = payload.slug !== undefined ? slugify(payload.slug) : existing.slug;
    if (store.categories.some((c) => c.slug === nextSlug && c._id !== id)) {
      const dupErr = new Error('Duplicate slug');
      dupErr.response = {
        status: 409,
        data: { message: `Another category already uses slug "${nextSlug}".` },
      };
      throw dupErr;
    }
    const updated = {
      ...existing,
      ...(payload.name !== undefined ? { name: payload.name.trim() } : {}),
      slug: nextSlug,
      ...(payload.description !== undefined ? { description: payload.description } : {}),
      ...(payload.image !== undefined ? { image: payload.image } : {}),
      ...(typeof payload.isActive === 'boolean' ? { isActive: payload.isActive } : {}),
    };
    store.categories[idx] = updated;
    store.products = store.products.map((p) =>
      (p.category?._id || p.category) === id
        ? {
            ...p,
            category: {
              _id: updated._id,
              name: updated.name,
              slug: updated.slug,
              isActive: updated.isActive,
            },
          }
        : p
    );
    saveDevStore(store);
    return { success: true, category: updated };
  },

  deleteCategory(id) {
    requireDevAuth();
    const store = getDevStore();
    const assigned = store.products.filter(
      (p) => (p.category?._id || p.category) === id
    ).length;
    if (assigned > 0) {
      const blockErr = new Error('Assigned products');
      blockErr.response = {
        status: 400,
        data: {
          message: `Cannot delete category because ${assigned} product(s) are assigned to it.`,
        },
      };
      throw blockErr;
    }
    store.categories = store.categories.filter((c) => c._id !== id);
    saveDevStore(store);
    return { success: true, message: 'Category deleted successfully.' };
  },

  getProducts(params = {}) {
    requireDevAuth();
    const store = getDevStore();
    if (params.id) {
      const product = store.products.find((p) => p._id === params.id);
      return { success: true, product };
    }
    let list = [...store.products];
    if (params.search && String(params.search).trim()) {
      const q = String(params.search).toLowerCase().trim();
      list = list.filter((p) => p.name.toLowerCase().includes(q));
    }
    if (params.category && params.category !== 'all') {
      list = list.filter((p) => (p.category?._id || p.category) === params.category);
    }
    if (params.status === 'active') list = list.filter((p) => p.isActive);
    if (params.status === 'inactive') list = list.filter((p) => !p.isActive);

    list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
    const page = Math.max(1, Number(params.page) || 1);
    const limit = Math.max(1, Number(params.limit) || 10);
    const total = list.length;
    const pages = Math.max(1, Math.ceil(total / limit));
    const products = list.slice((page - 1) * limit, page * limit);

    return { success: true, products, pagination: { total, page, limit, pages } };
  },

  createProduct(payload) {
    requireDevAuth();
    const store = getDevStore();
    const cat = store.categories.find((c) => c._id === payload.category);
    if (!cat || !cat.isActive) {
      const catErr = new Error('Invalid category');
      catErr.response = {
        status: 400,
        data: { message: 'Only existing active categories can be selected.' },
      };
      throw catErr;
    }
    const cleanSlug = slugify(payload.slug || payload.name);
    if (store.products.some((p) => p.slug === cleanSlug)) {
      const dupErr = new Error('Duplicate slug');
      dupErr.response = {
        status: 409,
        data: { message: `A product with slug "${cleanSlug}" already exists.` },
      };
      throw dupErr;
    }
    const product = {
      _id: `prod-${Date.now()}`,
      name: payload.name.trim(),
      slug: cleanSlug,
      category: { _id: cat._id, name: cat.name, slug: cat.slug, isActive: cat.isActive },
      shortDescription: payload.shortDescription || '',
      description: payload.description || '',
      images: payload.images || [],
      sizes: payload.sizes || [],
      colours: payload.colours || [],
      specifications: payload.specifications || [],
      customisationDetails: payload.customisationDetails || '',
      isActive: payload.isActive !== false,
      createdAt: new Date().toISOString(),
    };
    store.products.unshift(product);
    saveDevStore(store);
    return { success: true, product };
  },

  updateProduct(id, payload) {
    requireDevAuth();
    const store = getDevStore();
    const idx = store.products.findIndex((p) => p._id === id);
    if (idx === -1) throw new Error('Product not found');
    const existing = store.products[idx];
    const nextCat = payload.category
      ? store.categories.find((c) => c._id === payload.category) || existing.category
      : existing.category;
    const updated = {
      ...existing,
      ...payload,
      category: {
        _id: nextCat._id,
        name: nextCat.name,
        slug: nextCat.slug,
        isActive: nextCat.isActive,
      },
    };
    store.products[idx] = updated;
    saveDevStore(store);
    return { success: true, product: updated };
  },

  deleteProduct(id) {
    requireDevAuth();
    const store = getDevStore();
    store.products = store.products.filter((p) => p._id !== id);
    saveDevStore(store);
    return { success: true, message: 'Product deleted successfully.' };
  },

  updateBanner(payload) {
    requireDevAuth();
    const store = getDevStore();
    store.banner = {
      image: payload.image,
      updatedAt: new Date().toISOString(),
    };
    saveDevStore(store);
    return { success: true, banner: store.banner };
  },

  async uploadImages(fileList, folder) {
    requireDevAuth();
    const images = await Promise.all(
      fileList.map(async (file, i) => ({
        url: await fileToDataUrl(file),
        publicId: `dev-local-${folder}-${Date.now()}-${i}`,
      }))
    );
    return { success: true, image: images[0], images };
  },
};
