import { HERO_FEATURED_SLUGS, PRODUCT_MAP, PRODUCTS } from '../data/products.js';
import { CAPACITY_GROUPS } from '../data/navigation.js';
import { MODEL_HOTSPOTS } from '../data/sections.js';

/**
 * Product Data Service Layer
 * Abstracts local dataset access so a headless CMS or REST/GraphQL API
 * can replace `src/data/products.js` without rewriting UI components.
 */

export function getProducts() {
  return PRODUCTS;
}

export function getProductBySlug(slug) {
  return PRODUCT_MAP[slug] || null;
}

export function getFeaturedProducts(slugs = HERO_FEATURED_SLUGS) {
  return slugs.map((slug) => PRODUCT_MAP[slug]).filter(Boolean);
}

export function getProductsByCategory(capacityGroupId) {
  if (!capacityGroupId || capacityGroupId === 'all') return PRODUCTS;
  return PRODUCTS.filter((p) => p.capacityGroup === capacityGroupId);
}

export function getProductCategories() {
  return CAPACITY_GROUPS.map((group) => {
    const models = getProductsByCategory(group.id);
    const representative = models.find((m) => m.imageVerified) || models[0] || null;
    return {
      ...group,
      count: models.length,
      models,
      representativeProduct: representative,
    };
  });
}

export function getRelatedProducts(product, limit = 3) {
  if (!product) return [];
  const sameCategory = PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.capacityGroup === product.capacityGroup
  );
  const others = PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.capacityGroup !== product.capacityGroup
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getHotspotsForProduct(slug) {
  if (MODEL_HOTSPOTS[slug]) {
    return MODEL_HOTSPOTS[slug];
  }
  const product = getProductBySlug(slug);
  if (!product) return MODEL_HOTSPOTS['veeru-75'];
  if (product.fanSizeInches === 12) return MODEL_HOTSPOTS['yuvi-70'];
  if (product.fanSizeInches === 16) return MODEL_HOTSPOTS['veeru-75'];
  if (product.fanSizeInches >= 28) return MODEL_HOTSPOTS['bumrah-200'];
  return MODEL_HOTSPOTS['sachin-160'];
}
