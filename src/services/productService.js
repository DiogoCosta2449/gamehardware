import { localProducts } from '../data/localProducts';
import { fetchProducts, fetchProductById } from './api';
import { loadJson, saveJson } from './storage';
import { tagProduct } from '../utils/productTags';
import { normalizeCategory } from '../utils/categories';

const ADMIN_PRODUCTS_KEY = 'gh_admin_products';
const PRODUCT_OVERRIDES_KEY = 'gh_product_overrides';
const DELETED_PRODUCT_IDS_KEY = 'gh_deleted_product_ids';
const DEFAULT_STOCK = 10;
const EXCLUDED_PRODUCT_PATTERNS = [
  /\bplaystation\s*5\b/i,
  /\bps5\b/i,
  /\bxbox\s*series\b/i,
  /\bconsole\b/i,
  /\bconsola\b/i,
  /\btv\b/i,
  /\btelevisor\b/i,
  /\boled\b/i
];

const normalizeId = (id) => Number(id);

export const isCatalogProductAllowed = (product = {}) => {
  const searchableText = [
    product.title,
    product.description,
    product.category,
    product.type,
    product.manufacturer
  ]
    .filter(Boolean)
    .map((value) => String(value).toLowerCase())
    .join(' ');

  return !EXCLUDED_PRODUCT_PATTERNS.some((pattern) => pattern.test(searchableText));
};

const ensureImage = (product) => {
  if (product?.image) return product;
  return { ...product, image: `https://picsum.photos/seed/${product.id || 'fallback'}/400/400` };
};

const normalizeStock = (stock, fallback = DEFAULT_STOCK) => {
  const value = Number(stock);
  if (!Number.isFinite(value)) return fallback;
  return Math.max(0, Math.floor(value));
};

const normalizeProduct = (product, fallbackStock = DEFAULT_STOCK) => {
  const withImage = ensureImage(product);
  return {
    ...withImage,
    category: normalizeCategory(withImage.category),
    stock: normalizeStock(withImage.stock, fallbackStock)
  };
};

function buildCatalog(apiProducts) {
  const deletedIds = loadJson(DELETED_PRODUCT_IDS_KEY, []);
  const overrides = loadJson(PRODUCT_OVERRIDES_KEY, {});
  const adminProducts = loadJson(ADMIN_PRODUCTS_KEY, []);

  const baseProducts = [...apiProducts, ...localProducts]
    .map((product) => ({ ...product, id: normalizeId(product.id) }))
    .filter((product) => !deletedIds.includes(product.id))
    .map((product) => {
      const override = overrides[product.id];
      const merged = override ? { ...product, ...override } : product;
      return tagProduct(normalizeProduct(merged, DEFAULT_STOCK));
    })
    .filter((product) => isCatalogProductAllowed(product));

  return [...baseProducts, ...adminProducts]
    .map((product) => tagProduct(normalizeProduct(product, DEFAULT_STOCK)))
    .filter((product) => isCatalogProductAllowed(product))
    .sort((a, b) => a.id - b.id);
}

export async function getCatalog() {
  const apiProducts = await fetchProducts();
  return buildCatalog(apiProducts);
}

export async function getProductById(id) {
  const productId = normalizeId(id);
  const adminProducts = loadJson(ADMIN_PRODUCTS_KEY, []);
  const productOverride = loadJson(PRODUCT_OVERRIDES_KEY, {})[productId];
  const deletedIds = loadJson(DELETED_PRODUCT_IDS_KEY, []);

  if (deletedIds.includes(productId)) {
    throw new Error('Produto não encontrado.');
  }

  const adminProduct = adminProducts.find((product) => product.id === productId);
  if (adminProduct) {
    return tagProduct(normalizeProduct(adminProduct, DEFAULT_STOCK));
  }

  const localProduct = localProducts.find((product) => product.id === productId);
  if (localProduct) {
    const product = productOverride ? { ...localProduct, ...productOverride } : localProduct;
    if (!isCatalogProductAllowed(product)) {
      throw new Error('Produto não encontrado.');
    }
    return tagProduct(normalizeProduct(product, DEFAULT_STOCK));
  }

  const apiProduct = await fetchProductById(productId);
  const product = productOverride ? { ...apiProduct, ...productOverride } : apiProduct;
  if (!isCatalogProductAllowed(product)) {
    throw new Error('Produto não encontrado.');
  }
  return tagProduct(normalizeProduct(product, DEFAULT_STOCK));
}

export function getProductStock(product = {}) {
  return normalizeStock(product.stock, DEFAULT_STOCK);
}

export function addAdminProduct(productData) {
  const adminProducts = loadJson(ADMIN_PRODUCTS_KEY, []);
  const nextId = adminProducts.length === 0
    ? 11001
    : Math.max(...adminProducts.map((product) => normalizeId(product.id))) + 1;

  const newProduct = {
    id: nextId,
    title: productData.title,
    price: Number(productData.price) || 0,
    description: productData.description || '',
    category: normalizeCategory(productData.category) || 'Monitores',
    manufacturer: productData.manufacturer || 'GameHardware',
    image: productData.image || '',
    stock: normalizeStock(productData.stock, DEFAULT_STOCK),
    rating: { rate: null, count: 0 }
  };

  const nextProducts = [newProduct, ...adminProducts];
  saveJson(ADMIN_PRODUCTS_KEY, nextProducts);
  return newProduct;
}

export function updateProduct(productId, changes) {
  const id = normalizeId(productId);
  const adminProducts = loadJson(ADMIN_PRODUCTS_KEY, []);
  const adminIndex = adminProducts.findIndex((product) => product.id === id);

  if (adminIndex >= 0) {
    const updatedProduct = {
      ...adminProducts[adminIndex],
      ...changes,
      category: normalizeCategory(changes.category || adminProducts[adminIndex].category),
      stock: changes.stock !== undefined
        ? normalizeStock(changes.stock, DEFAULT_STOCK)
        : normalizeStock(adminProducts[adminIndex].stock, DEFAULT_STOCK)
    };
    adminProducts[adminIndex] = updatedProduct;
    saveJson(ADMIN_PRODUCTS_KEY, adminProducts);
    return normalizeProduct(updatedProduct, DEFAULT_STOCK);
  }

  const overrides = loadJson(PRODUCT_OVERRIDES_KEY, {});
  overrides[id] = {
    ...overrides[id],
    ...changes,
    category: normalizeCategory(changes.category || overrides[id]?.category),
    stock: changes.stock !== undefined
      ? normalizeStock(changes.stock, DEFAULT_STOCK)
      : normalizeStock(overrides[id]?.stock, DEFAULT_STOCK)
  };
  saveJson(PRODUCT_OVERRIDES_KEY, overrides);
  return normalizeProduct({ id, ...overrides[id] }, DEFAULT_STOCK);
}

export function deleteProduct(productId) {
  const id = normalizeId(productId);
  const adminProducts = loadJson(ADMIN_PRODUCTS_KEY, []);
  const adminIndex = adminProducts.findIndex((product) => product.id === id);

  if (adminIndex >= 0) {
    const nextProducts = [...adminProducts];
    nextProducts.splice(adminIndex, 1);
    saveJson(ADMIN_PRODUCTS_KEY, nextProducts);
    return;
  }

  const deletedIds = loadJson(DELETED_PRODUCT_IDS_KEY, []);
  if (!deletedIds.includes(id)) {
    deletedIds.push(id);
    saveJson(DELETED_PRODUCT_IDS_KEY, deletedIds);
  }
}
