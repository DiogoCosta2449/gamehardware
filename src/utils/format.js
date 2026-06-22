export function formatPrice(value) {
  return Number(value).toFixed(2).replace('.', ',');
}

export function formatPriceWithEuro(value) {
  return `€ ${formatPrice(value)}`;
}

export function formatDatePT(date) {
  return new Date(date).toLocaleDateString('pt-PT');
}

export function formatDateTimePT(date) {
  return new Date(date).toLocaleString('pt-PT');
}