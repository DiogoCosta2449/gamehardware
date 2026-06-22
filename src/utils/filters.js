/* eslint-disable unicode-bom */
import { normalizeCategory } from './categories';

const matchesSearch = (product, query) => {
  if (!query) return true;
  const target = `${product.title || ''} ${product.description || ''} ${product.manufacturer || ''} ${product.category || ''}`.toLowerCase();
  return query
    .split(/\s+/)
    .filter((token) => token)
    .every((token) => target.includes(token));
};

const getNormalizedText = (product) => {
  const title = String(product.title || '');
  const description = String(product.description || '');
  return `${title} ${description}`.toLowerCase();
};

const matchesCategory = (product, category) => {
  const normalizedProductCategory = normalizeCategory(product.category);
  const normalizedFilterCategory = normalizeCategory(category);
  const type = String(product.type || '').toLowerCase();
  const text = getNormalizedText(product);
  const hasType = (types) => types.includes(type);
  const hasText = (terms) => terms.some((term) => text.includes(term));

  if (normalizedProductCategory && normalizedProductCategory === normalizedFilterCategory) {
    return true;
  }

  switch (normalizedFilterCategory) {
    case 'Computadores':
      return hasText([
        'computador desktop',
        'pcdiga',
        'loq tower'
      ]);
    case 'Portáteis':
      if (hasType(['monitor', 'storage', 'peripheral', 'component']) || hasText(['ssd', 'hdd', 'nvme', 'drive', 'graphics card', 'monitor', 'mouse', 'keyboard', 'headset', 'webcam'])) {
        return false;
      }
      return hasType(['laptop', 'notebook', 'ultrabook'])
        || hasText(['laptop', 'notebook', 'macbook', 'ultrabook']);
    case 'Monitores':
      if (
        hasType(['desktop', 'computer', 'laptop', 'notebook', 'ultrabook', 'storage', 'peripheral']) ||
        hasText(['computador desktop', 'pcdiga', 'loq tower', 'desktop', 'tower', 'laptop', 'notebook', 'macbook', 'ultrabook'])
      ) {
        return false;
      }
      return hasType(['monitor']) || hasText(['monitor', 'ultrawide', 'curved', 'screen']);
    case 'Periféricos':
      if (
        hasType(['desktop', 'computer', 'monitor', 'storage', 'laptop', 'notebook', 'ultrabook']) ||
        hasText(['computador desktop', 'pcdiga', 'loq tower', 'desktop', 'tower', 'monitor', 'ssd', 'hdd', 'nvme', 'drive'])
      ) {
        return false;
      }
      return hasType(['peripheral']) || hasText([
        'mouse',
        'teclado',
        'headset',
        'earbuds',
        'webcam',
        'sony wh',
        'wh-1000xm5',
        'wh1000xm5'
      ]);
    case 'Componentes':
      if (
        hasType([
          'desktop',
          'computer',
          'monitor',
          'storage',
          'peripheral',
          'laptop',
          'notebook',
          'ultrabook'
        ]) ||
        hasText([
          'computador desktop',
          'pcdiga',
          'loq tower',
          'desktop',
          'tower'
        ])
      ) {
        return false;
      }
      return hasType(['component']) || hasText([
        'rtx',
        'geforce',
        'ram',
        'ddr5',
        'processador',
        'cpu',
        'gpu',
        'amd',
        'intel',
        'motherboard',
        'graphics card'
      ]);
    case 'Armazenamento':
      if (
        hasType(['desktop', 'computer', 'monitor', 'peripheral', 'laptop', 'notebook', 'ultrabook']) ||
        hasText([
          'computador desktop',
          'pcdiga',
          'loq tower',
          'desktop',
          'tower'
        ])
      ) {
        return false;
      }
      return hasType(['storage']) || hasText(['ssd', 'nvme', 'hdd', 'drive', 'storage', 'western digital', 'kingston']);
    default:
      return true;
  }
};

export function filterProducts(products, filterType, advancedFilters = {}, searchQuery = '') {
  const query = String(searchQuery || '').toLowerCase().trim();
  let base = products;

  if (filterType && filterType !== 'Todos') {
    base = products.filter((product) => matchesCategory(product, filterType));
  }

  const { manufacturers, manufacturer, priceMin, priceMax, attributes } = advancedFilters || {};

  return base.filter((product) => {
    if (Array.isArray(manufacturers) && manufacturers.length > 0) {
      const lower = manufacturers.map((m) => String(m).toLowerCase());
      if (!product.manufacturer || !lower.includes(product.manufacturer.toLowerCase())) return false;
    } else if (manufacturer && product.manufacturer && product.manufacturer.toLowerCase() !== manufacturer.toLowerCase()) return false;
    if (typeof priceMin === 'number' && product.price < priceMin) return false;
    if (typeof priceMax === 'number' && product.price > priceMax) return false;

    if (attributes && Object.keys(attributes).length > 0) {
      for (const [key, value] of Object.entries(attributes)) {
        const prodVal = product.attributes && product.attributes[key];
        if (prodVal === undefined) return false;
        if (typeof value === 'boolean') {
          if (Boolean(prodVal) !== value) return false;
        } else if (String(prodVal).toLowerCase() !== String(value).toLowerCase()) {
          return false;
        }
      }
    }

    if (!matchesSearch(product, query)) return false;

    return true;
  });
}
