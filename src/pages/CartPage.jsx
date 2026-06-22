import React from 'react';
import { useApp } from '../contexts/AppProvider';
import './CartPage.css';

function CartPage() {
  const { cart, removeFromCart, clearCart, cartTotal, setPage } = useApp();

  return (
    <div className="cart-container">
      <h1 className="cart-title">Carrinho</h1>

      {cart.length === 0 ? (
        <p className="cart-empty">O carrinho está vazio. Volta aos produtos!</p>
      ) : (
        <div>
          {cart.map((item, index) => (
            <div key={index} className="cart-item">
              <div className="cart-item-title"><strong>{item.title}</strong></div>

              <div className="cart-price">€ {item.price.toFixed(2)}</div>

              <button type="button" onClick={() => removeFromCart(index)} className="cart-remove-btn">Remover</button>
            </div>
          ))}

          <div className="cart-summary">
            <h2 className="cart-total">TOTAL: € {cartTotal}</h2>

            <div className="cart-actions">
              <button type="button" onClick={clearCart} className="btn btn-white">Limpar Carrinho</button>
              <button type="button" onClick={() => setPage('checkout')} className="btn btn-primary">AVANÇAR PARA PAGAMENTO</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;