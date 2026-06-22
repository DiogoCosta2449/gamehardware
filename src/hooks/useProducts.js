import { useEffect, useState } from 'react';
import { usePersistedState } from './usePersistedState';
import { getCatalog, getProductById, addAdminProduct, updateProduct as updateProductService, deleteProduct as deleteProductService } from '../services/productService';
import { filterProducts } from '../utils/filters';

const DEFAULT_FILTER = 'Todos';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [allFilteredProducts, setAllFilteredProducts] = useState([]);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [activeFilter, setActiveFilter] = usePersistedState('gh_activeFilter', DEFAULT_FILTER);
  const [advancedFilters, setAdvancedFilters] = usePersistedState('gh_advancedFilters', {});
  const [searchQuery, setSearchQuery] = usePersistedState('gh_searchQuery', '');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadCatalog();
  }, []);

  useEffect(() => {
    const allFiltered = filterProducts(products, activeFilter, advancedFilters, searchQuery);
    setAllFilteredProducts(allFiltered);
  }, [products, activeFilter, advancedFilters, searchQuery]);

  const applyFilter = (filter) => {
    if (typeof filter === 'string') {
      setActiveFilter(filter);
      setAdvancedFilters({});
      return;
    }

    if (typeof filter === 'object' && filter !== null) {
      setAdvancedFilters(filter);
    }
  };

  const loadCatalog = async () => {
    setLoading(true);
    setError(null);

    try {
      const catalog = await getCatalog();
      setProducts(catalog);
    } catch (loadError) {
      console.error('Erro ao carregar catálogo:', loadError);
      setError('Não foi possível carregar os produtos.');
    } finally {
      setLoading(false);
    }
  };

  const loadProductDetail = async (productId) => {
    setLoading(true);
    setError(null);

    try {
      const product = await getProductById(productId);
      setCurrentProduct(product);
      return product;
    } catch (loadError) {
      console.error('Erro ao carregar detalhe do produto:', loadError);
      setError('Não foi possível carregar os detalhes do produto.');
      throw loadError;
    } finally {
      setLoading(false);
    }
  };

  const addProduct = async (productData) => {
    const product = addAdminProduct(productData);
    setProducts((prev) => [product, ...prev]);
    return product;
  };

  const updateProduct = async (productId, changes) => {
    const updatedProduct = updateProductService(productId, changes);
    setProducts((prev) => prev.map((product) => (
      product.id === updatedProduct.id ? { ...product, ...updatedProduct } : product
    )));

    if (currentProduct?.id === updatedProduct.id) {
      setCurrentProduct(updatedProduct);
    }

    return updatedProduct;
  };

  const deleteProduct = async (productId) => {
    deleteProductService(productId);
    setProducts((prev) => prev.filter((product) => product.id !== productId));

    if (currentProduct?.id === productId) {
      setCurrentProduct(null);
    }
  };

  return {
    products,
    allFilteredProducts,
    currentProduct,
    activeFilter,
    searchQuery,
    setSearchQuery,
    loading,
    error,
    applyFilter,
    loadProductDetail,
    addProduct,
    updateProduct,
    deleteProduct
  };
}
