import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { SiteContent } from '../types/site';
import { FALLBACK_CONTENT } from '../data/fallbackContent';

interface SiteDataContextValue {
  content: SiteContent;
  loading: boolean;
  refreshContent: () => Promise<void>;
}

const SiteDataContext = createContext<SiteDataContextValue>({
  content: FALLBACK_CONTENT,
  loading: false,
  refreshContent: async () => {},
});

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContent>(FALLBACK_CONTENT);
  const [loading, setLoading] = useState<boolean>(true);

  const refreshContent = useCallback(async () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    try {
      const res = await fetch('/api/content', { signal: controller.signal });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        const data = await res.json();
        setContent((prev) => ({ ...prev, ...data }));
      }
    } catch {
      // Keep verified static fallback if API server is unavailable or slow
    } finally {
      clearTimeout(timer);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshContent();
  }, [refreshContent]);

  return (
    <SiteDataContext.Provider value={{ content, loading, refreshContent }}>
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  return useContext(SiteDataContext);
}
