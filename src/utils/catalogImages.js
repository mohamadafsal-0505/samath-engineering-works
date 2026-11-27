import { PHOTO_CATALOG_PRODUCTS } from '../data/photoCatalog';

const CATEGORY_IMAGE_FALLBACKS = {
  'salon-scissors': '/catalog/photo-001.jpg',
  'salon-accessories': '/catalog/photo-002.jpg',
  'shaving-products': '/catalog/photo-004.jpg',
  'tailoring-scissors': '/catalog/photo-030.jpg',
  'razors-blades': '/catalog/photo-010.jpg',
  'cat-1': '/catalog/photo-001.jpg',
  'cat-2': '/catalog/photo-002.jpg',
  'cat-4': '/catalog/photo-004.jpg',
  'cat-5': '/catalog/photo-030.jpg',
  'cat-7': '/catalog/photo-010.jpg',
};

const PHOTO_CATALOG_IMAGE_BY_SLUG = new Map(
  PHOTO_CATALOG_PRODUCTS.map(({ slug, image }) => [slug, image])
);

const toCategorySlug = (categoryName) =>
  categoryName?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const getCategoryImageFallback = (category) =>
  CATEGORY_IMAGE_FALLBACKS[category.slug] ||
  CATEGORY_IMAGE_FALLBACKS[toCategorySlug(category.name)] ||
  '/catalog/photo-001.jpg';

export const getProductImageFallback = (product) =>
  PHOTO_CATALOG_IMAGE_BY_SLUG.get(product.slug) ||
  CATEGORY_IMAGE_FALLBACKS[product.category_slug] ||
  CATEGORY_IMAGE_FALLBACKS[toCategorySlug(product.category_name)] ||
  CATEGORY_IMAGE_FALLBACKS[product.category_id] ||
  '/catalog/photo-001.jpg';
