import React from 'react';
import { useApp } from '../../contexts/AppProvider';

function Header() {
  const { setPage, currentUser, cart, logout, searchQuery, setSearchQuery } = useApp();

  return (
    <header className="header">
      <div className="logo" onClick={() => setPage('home')}>
        Game<span>Hardware</span>.pt
      </div>

      <div className="search-container">
        <i className="fas fa-search search-icon"></i>
        <input
          type="text"
          className="search-input"
          placeholder="Pesquisar produtos, fabricantes, categorias..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setPage('home');
          }}
        />
      </div>

      <nav className="nav">
        <div className="nav-link" onClick={() => setPage('home')}>
          <i className="fas fa-box"></i> Produtos
        </div>

        {currentUser.role === 'cliente' && (
          <div className="nav-link" onClick={() => setPage('orders')}>
            <i className="fas fa-truck"></i> Encomendas
          </div>
        )}

        {currentUser.role === 'admin' && (
          <div className="nav-link" onClick={() => setPage('admin')}>
            <i className="fas fa-user-shield"></i> Painel
          </div>
        )}

        <div className="cart" onClick={() => setPage('cart')}>
          <i className="fas fa-shopping-cart"></i>
          {cart.length > 0 && <div className="cart-badge">{cart.length}</div>}
        </div>

        <div className="user-controls">
          {currentUser.role === 'guest' ? (
            <button className="btn btn-primary btn-small" onClick={() => setPage('login')}>
              Login
            </button>
          ) : (
            <>
              <span className="user-greeting">Olá, {currentUser.name}</span>
              <button className="btn btn-primary btn-small" onClick={() => {
                logout();
                setPage('home');
              }}>
                Logout
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Header;