const API_BASE = 'https://fakestoreapi.com';

const fetchJson = async (url, options = {}) => {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });

  if (!response.ok) {
    throw new Error(`Erro na API: ${response.status}`);
  }

  return response.json();
};

export const fetchProducts = async () => {
  return await fetchJson(`${API_BASE}/products/category/electronics`);
};

export const fetchProductById = async (id, existingProducts = []) => {
  const localProduct = existingProducts.find((p) => p.id === id);
  if (localProduct) return localProduct;

  return fetchJson(`${API_BASE}/products/${id}`);
};

export const createProduct = async (product) => fetchJson(`${API_BASE}/products`, {
  method: 'POST',
  body: JSON.stringify({
    title: product.title,
    price: product.price,
    description: product.description,
    category: product.category || 'electronics',
    image: product.image || 'https://i.pravatar.cc'
  })
});

export const updateProductById = async (id, product) => fetchJson(`${API_BASE}/products/${id}`, {
  method: 'PUT',
  body: JSON.stringify({
    title: product.title,
    price: product.price,
    description: product.description,
    category: product.category || 'electronics',
    image: product.image || 'https://i.pravatar.cc'
  })
});

export const deleteProductById = async (id) => fetchJson(`${API_BASE}/products/${id}`, {
  method: 'DELETE'
});