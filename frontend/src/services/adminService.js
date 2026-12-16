import api from './api';

function isBackendOffline(err) {
  return !err.response || (err.response.status >= 500 && !err.response.data?.message);
}

export const adminService = {
  async login(credentials) {
    try {
      const { data } = await api.post('/auth/login', credentials);
      return data;
    } catch (err) {
      if (import.meta.env.DEV && isBackendOffline(err)) {
        const { devAdminPreview } = await import('./devAdminPreview');
        return devAdminPreview.login(credentials);
      }
      throw err;
    }
  },

  async getMe() {
    try {
      const { data } = await api.get('/auth/me');
      return data;
    } catch (err) {
      if (import.meta.env.DEV && isBackendOffline(err)) {
        const { devAdminPreview } = await import('./devAdminPreview');
        return devAdminPreview.getMe();
      }
      throw err;
    }
  },

  async logout() {
    if (import.meta.env.DEV && typeof sessionStorage !== 'undefined') {
      sessionStorage.removeItem('mk_dev_admin_session');
    }
    try {
      const { data } = await api.post('/auth/logout');
      return data;
    } catch (err) {
      if (import.meta.env.DEV && isBackendOffline(err)) {
        const { devAdminPreview } = await import('./devAdminPreview');
        return devAdminPreview.logout();
      }
      throw err;
    }
  },

  async getDashboardStats() {
    try {
      const { data } = await api.get('/admin/dashboard/stats');
      return data;
    } catch (err) {
      if (import.meta.env.DEV && isBackendOffline(err)) {
        const { devAdminPreview } = await import('./devAdminPreview');
        return devAdminPreview.getDashboardStats();
      }
      throw err;
    }
  },

  async getCategories() {
    try {
      const { data } = await api.get('/admin/categories');
      return data;
    } catch (err) {
      if (import.meta.env.DEV && isBackendOffline(err)) {
        const { devAdminPreview } = await import('./devAdminPreview');
        return devAdminPreview.getCategories();
      }
      throw err;
    }
  },

  async createCategory(payload) {
    try {
      const { data } = await api.post('/admin/categories', payload);
      return data;
    } catch (err) {
      if (import.meta.env.DEV && isBackendOffline(err)) {
        const { devAdminPreview } = await import('./devAdminPreview');
        return devAdminPreview.createCategory(payload);
      }
      throw err;
    }
  },

  async updateCategory(id, payload) {
    try {
      const { data } = await api.put(`/admin/categories/${id}`, payload);
      return data;
    } catch (err) {
      if (import.meta.env.DEV && isBackendOffline(err)) {
        const { devAdminPreview } = await import('./devAdminPreview');
        return devAdminPreview.updateCategory(id, payload);
      }
      throw err;
    }
  },

  async deleteCategory(id) {
    try {
      const { data } = await api.delete(`/admin/categories/${id}`);
      return data;
    } catch (err) {
      if (import.meta.env.DEV && isBackendOffline(err)) {
        const { devAdminPreview } = await import('./devAdminPreview');
        return devAdminPreview.deleteCategory(id);
      }
      throw err;
    }
  },

  async getProducts(params = {}) {
    try {
      const { data } = await api.get('/admin/products', { params });
      return data;
    } catch (err) {
      if (import.meta.env.DEV && isBackendOffline(err)) {
        const { devAdminPreview } = await import('./devAdminPreview');
        return devAdminPreview.getProducts(params);
      }
      throw err;
    }
  },

  async createProduct(payload) {
    try {
      const { data } = await api.post('/admin/products', payload);
      return data;
    } catch (err) {
      if (import.meta.env.DEV && isBackendOffline(err)) {
        const { devAdminPreview } = await import('./devAdminPreview');
        return devAdminPreview.createProduct(payload);
      }
      throw err;
    }
  },

  async updateProduct(id, payload) {
    try {
      const { data } = await api.put(`/admin/products/${id}`, payload);
      return data;
    } catch (err) {
      if (import.meta.env.DEV && isBackendOffline(err)) {
        const { devAdminPreview } = await import('./devAdminPreview');
        return devAdminPreview.updateProduct(id, payload);
      }
      throw err;
    }
  },

  async deleteProduct(id) {
    try {
      const { data } = await api.delete(`/admin/products/${id}`);
      return data;
    } catch (err) {
      if (import.meta.env.DEV && isBackendOffline(err)) {
        const { devAdminPreview } = await import('./devAdminPreview');
        return devAdminPreview.deleteProduct(id);
      }
      throw err;
    }
  },

  async updateBanner(payload) {
    try {
      const { data } = await api.put('/admin/banner', payload);
      return data;
    } catch (err) {
      if (import.meta.env.DEV && isBackendOffline(err)) {
        const { devAdminPreview } = await import('./devAdminPreview');
        return devAdminPreview.updateBanner(payload);
      }
      throw err;
    }
  },

  async uploadImages(files, folder = 'general') {
    const formData = new FormData();
    const fileList = Array.isArray(files) ? files : [files];
    fileList.forEach((file) => {
      formData.append('images', file);
    });
    formData.append('folder', folder);

    try {
      const { data } = await api.post('/admin/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return data;
    } catch (err) {
      if (import.meta.env.DEV && isBackendOffline(err)) {
        const { devAdminPreview } = await import('./devAdminPreview');
        return devAdminPreview.uploadImages(fileList, folder);
      }
      throw err;
    }
  },
};
