import React, { useEffect } from 'react';
import { useApp } from '../../contexts/AppProvider';

import HomePage from '../../pages/HomePage';
import ProductDetailPage from '../../pages/ProductDetailPage';
import CartPage from '../../pages/CartPage';
import CheckoutPage from '../../pages/CheckoutPage';
import SuccessPage from '../../pages/SuccessPage';
import OrdersPage from '../../pages/OrdersPage';
import AdminPage from '../../pages/AdminPage';
import LoginPage from '../../pages/LoginPage';

const PAGES = {
  home: HomePage,
  detail: ProductDetailPage,
  cart: CartPage,
  checkout: CheckoutPage,
  success: SuccessPage,
  orders: OrdersPage,
  login: LoginPage,
  admin: AdminPage
};

export default function MainView() {
  const { page, loading, message, error, setPage, currentUser } = useApp();
  const PageComponent = PAGES[page] || HomePage;

  useEffect(() => {
    if (page === 'checkout' && currentUser.role === 'guest') {
      setPage('login');
    }
    if (page === 'admin' && currentUser.role !== 'admin') {
      setPage('home');
    }
  }, [page, currentUser.role, setPage]);

  if (loading) return <div className="loading-state">A carregar produtos...</div>;

  return (
    <main className="main-view">
      {message && <div className={`site-message ${message.type}`}>{message.text}</div>}
      {error && <div className="error-state">{error}</div>}
      <PageComponent />
    </main>
  );
}
