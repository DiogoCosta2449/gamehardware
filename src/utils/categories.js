const CATEGORY_LABELS = [
  'Computadores',
  'Portáteis',
  'Monitores',
  'Periféricos',
  'Componentes',
  'Armazenamento'
];

const CATEGORY_ALIASES = {
  'computadores portateis': 'Portáteis',
  portateis: 'Portáteis',
  computadores: 'Computadores',
  monitores: 'Monitores',
  perifericos: 'Periféricos',
  componentes: 'Componentes',
  armazenamento: 'Armazenamento'
};

const normalizeText = (value = '') => String(value)
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .trim();

export function normalizeCategory(category = '') {
  const normalized = normalizeText(category);
  if (!normalized) return '';

  return CATEGORY_ALIASES[normalized] || CATEGORY_LABELS.find((label) => normalizeText(label) === normalized) || category;
}

export { CATEGORY_LABELS };