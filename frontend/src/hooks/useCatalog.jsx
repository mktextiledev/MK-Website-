import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { publicService } from '@/services/publicService';
import { FALLBACK_CATEGORIES } from '@/services/fallbackCatalogData';
import { DEFAULT_HERO_BANNER } from '@/utils/constants';

const CatalogContext = createContext(null);

export function CatalogProvider({ children }) {
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [heroBannerUrl, setHeroBannerUrl] = useState(DEFAULT_HERO_BANNER);
  const [bannerLoading, setBannerLoading] = useState(true);

  const fetchCategories = useCallback(async () => {
    setCategoriesLoading(true);
    try {
      const res = await publicService.getCategories();
      setCategories(Array.isArray(res?.categories) ? res.categories : FALLBACK_CATEGORIES);
    } catch {
      setCategories(FALLBACK_CATEGORIES);
    } finally {
      setCategoriesLoading(false);
    }
  }, []);

  const fetchBanner = useCallback(async () => {
    setBannerLoading(true);
    try {
      const res = await publicService.getBanner();
      const url = res?.banner?.image?.url || DEFAULT_HERO_BANNER;
      setHeroBannerUrl(url);
    } catch {
      setHeroBannerUrl(DEFAULT_HERO_BANNER);
    } finally {
      setBannerLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
    fetchBanner();
  }, [fetchCategories, fetchBanner]);

  return (
    <CatalogContext.Provider
      value={{
        categories,
        categoriesLoading,
        heroBannerUrl,
        bannerLoading,
        refreshCategories: fetchCategories,
        refreshBanner: fetchBanner,
      }}
    >
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalog() {
  const context = useContext(CatalogContext);
  if (!context) {
    throw new Error('useCatalog must be used within a CatalogProvider');
  }
  return context;
}
