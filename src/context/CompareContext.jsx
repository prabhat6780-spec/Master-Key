import { createContext, useContext, useEffect, useState } from 'react';
import { PRODUCT_MAP } from '../data/products';
import { trackEvent } from '../utils/analytics';

const STORAGE_KEY = 'masterkey_compare_slugs_v1';
const MAX_COMPARE = 4;

const CompareContext = createContext({
  selectedSlugs: [],
  toggleCompare: () => {},
  removeCompare: () => {},
  clearCompare: () => {},
  isSelected: () => false,
  maxReached: false,
});

export function CompareProvider({ children }) {
  const [selectedSlugs, setSelectedSlugs] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter((slug) => Boolean(PRODUCT_MAP[slug])).slice(0, MAX_COMPARE);
          setSelectedSlugs(valid);
        }
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedSlugs));
    } catch {
      // Ignore storage errors
    }
  }, [selectedSlugs, hydrated]);

  const toggleCompare = (slug) => {
    if (!PRODUCT_MAP[slug]) return { added: false, limitReached: false };
    let result = { added: false, limitReached: false };
    setSelectedSlugs((prev) => {
      if (prev.includes(slug)) {
        return prev.filter((s) => s !== slug);
      }
      if (prev.length >= MAX_COMPARE) {
        result = { added: false, limitReached: true };
        return prev;
      }
      result = { added: true, limitReached: false };
      trackEvent('product_compare_add', { product_slug: slug });
      return [...prev, slug];
    });
    return result;
  };

  const removeCompare = (slug) => {
    setSelectedSlugs((prev) => prev.filter((s) => s !== slug));
  };

  const clearCompare = () => {
    setSelectedSlugs([]);
  };

  const isSelected = (slug) => selectedSlugs.includes(slug);

  return (
    <CompareContext.Provider
      value={{
        selectedSlugs,
        toggleCompare,
        removeCompare,
        clearCompare,
        isSelected,
        maxReached: selectedSlugs.length >= MAX_COMPARE,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  return useContext(CompareContext);
}
