import React, { createContext, useContext, useEffect, useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../hooks/useCart';
import { usePersistedState } from '../hooks/usePersistedState';
import { createOrder, getStoredOrders, persistOrders, applyOrderStatus } from '../services/orderService';
import { getProductStock } from '../services/productService';

const AppContext = createContext(null);

const initialCustomerInfo = {
  name: '',
  email: '',
  address: '',
  zip: '',
  city: ''
};

export function AppProvider({ children }) {
  const {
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
  } = useProducts();

  const { cartItems, addToCart, removeFromCart, clearCart, total: cartTotal } = useCart('gh_cart', []);
  const [page, setPage] = useState('home');
  const [currentUser, setCurrentUser] = useState({ role: 'guest', name: 'Visitante' });
  const [paymentMethod, setPaymentMethod] = useState('');
  const [customerInfo, setCustomerInfo] = useState(initialCustomerInfo);
  const [orders, setOrders] = usePersistedState('gh_orders', getStoredOrders());
  const [adminTab, setAdminTab] = useState('products');
  const [message, setMessage] = useState(null);

  const getCartQuantities = (items = []) => items.reduce((accumulator, item) => {
    const key = Number(item.id);
    accumulator[key] = (accumulator[key] || 0) + 1;
    return accumulator;
  }, {});

  const getStockIssues = (items = cartItems) => {
    const quantities = getCartQuantities(items);

    return Object.entries(quantities)
      .map(([productId, quantity]) => {
        const product = products.find((entry) => entry.id === Number(productId));
        const available = getProductStock(product);

        return {
          product,
          quantity,
          available
        };
      })
      .filter(({ product, quantity, available }) => !product || available < quantity);
  };

  const syncStockFromCart = (items = cartItems) => {
    const quantities = getCartQuantities(items);

    Object.entries(quantities).forEach(([productId, quantity]) => {
      const product = products.find((entry) => entry.id === Number(productId));
      if (!product) return;

      const available = getProductStock(product);
      updateProduct(product.id, { stock: Math.max(0, available - quantity) });
    });
  };

  useEffect(() => {
    persistOrders(orders);
  }, [orders]);

  useEffect(() => {
    if (!message) return undefined;
    const timeout = window.setTimeout(() => setMessage(null), 4000);
    return () => window.clearTimeout(timeout);
  }, [message]);

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });
  };

  const login = (username, password) => {
    const key = String(username || '').trim().toLowerCase();
    if (key === 'manuel' && password === 'senha123') {
      setCurrentUser({ role: 'cliente', name: 'Manuel' });
      setPage('home');
      showMessage('Login efetuado com sucesso como cliente.', 'success');
      return true;
    }

    if (key === 'diogo' && password === 'admin123') {
      setCurrentUser({ role: 'admin', name: 'Diogo' });
      setPage('admin');
      showMessage('Login efetuado com sucesso como administrador.', 'success');
      return true;
    }

    showMessage('Credenciais inválidas. Use Manuel/senha123 ou Diogo/admin123.', 'error');
    return false;
  };

  const logout = () => {
    setCurrentUser({ role: 'guest', name: 'Visitante' });
    if (page === 'admin' || page === 'orders' || page === 'checkout') {
      setPage('home');
    }
    showMessage('Sessão encerrada com sucesso.', 'success');
  };

  const openProduct = async (id) => {
    try {
      await loadProductDetail(id);
      setPage('detail');
    } catch {
      showMessage('Não foi possível carregar os detalhes do produto.', 'error');
    }
  };

  const addToCartWithToast = (product) => {
    const currentStock = getProductStock(product);
    const inCartQuantity = cartItems.filter((item) => item.id === product.id).length;

    if (currentStock <= inCartQuantity) {
      showMessage(`O produto ${product.title} está esgotado ou sem stock suficiente.`, 'error');
      return;
    }

    addToCart(product);
    showMessage(`${product.title} foi adicionado ao carrinho!`, 'success');
  };

  const handleCustomerChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo((prev) => ({ ...prev, [name]: value }));
  };

  const isFormValid =
    paymentMethod !== '' &&
    customerInfo.name !== '' &&
    customerInfo.email !== '' &&
    customerInfo.address !== '' &&
    customerInfo.zip !== '' &&
    customerInfo.city !== '' &&
    cartItems.length > 0;

  const deleteOrder = (orderId) => {
    setOrders((prevOrders) => prevOrders.filter((order) => order.id !== orderId));
    showMessage('Encomenda eliminada com sucesso.', 'success');
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? applyOrderStatus(order, newStatus) : order
      )
    );
    showMessage(`Estado da encomenda ${orderId} atualizado para ${newStatus}.`, 'success');
  };

  const processCheckout = () => {
    if (currentUser.role === 'guest') {
      showMessage('Deve fazer login para completar uma compra.', 'error');
      setPage('login');
      return;
    }

    if (!isFormValid) {
      showMessage('Preenche todos os dados e escolhe um método de pagamento.', 'error');
      return;
    }

    const stockIssues = getStockIssues();
    if (stockIssues.length > 0) {
      const issue = stockIssues[0];
      const productLabel = issue.product?.title || 'Um dos produtos';
      showMessage(
        `${productLabel} não tem stock suficiente para a quantidade pedida.`,
        'error'
      );
      return;
    }

    const order = createOrder(cartItems, customerInfo, paymentMethod, cartTotal);
    syncStockFromCart();
    setOrders((prev) => [order, ...prev]);
    clearCart();
    setPaymentMethod('');
    setCustomerInfo(initialCustomerInfo);
    setPage('success');
  };

  return (
    <AppContext.Provider
      value={{
        products,
        allFilteredProducts,
        currentProduct,
        activeFilter,
        searchQuery,
        loading,
        error,
        page,
        currentUser,
        paymentMethod,
        customerInfo,
        orders,
        adminTab,
        message,
        cart: cartItems,
        cartTotal,
        getStockIssues,
        setPage,
        showMessage,
        login,
        logout,
        setSearchQuery,
        applyFilter,
        openProduct,
        addToCart: addToCartWithToast,
        removeFromCart,
        clearCart,
        handleCustomerChange,
        setPaymentMethod,
        processCheckout,
        updateProduct,
        deleteProduct,
        addProduct,
        deleteOrder,
        updateOrderStatus,
        setAdminTab
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

export default AppContext;
