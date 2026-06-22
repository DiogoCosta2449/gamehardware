export function loadJson(key, fallback = null) {
  if (typeof window === 'undefined') return fallback;
  const value = window.localStorage.getItem(key);
  if (!value) return fallback;

  try {
    return JSON.parse(value);
  } catch (error) {
    console.warn(`Falha ao ler ${key} do localStorage:`, error);
    return fallback;
  }
}

export function saveJson(key, value) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function removeItem(key) {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(key);
}
