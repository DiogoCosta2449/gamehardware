import React from 'react';
import './CartItem.css';

function CartItem({ item, index, removeFromCart, getIcon }) {
  return (
    <div className="cart-item">
      <i className={`fas ${getIcon(item.title)} cart-icon`}></i>

      <div className="cart-item-title">
        <strong>{item.title}</strong>
      </div>

      <div className="cart-price">{item.price.toFixed(2)}€</div>

      <button className="cart-remove-btn" onClick={() => removeFromCart(index)}>
        <i className="fas fa-trash"></i>
      </button>
    </div>
  );
}

export default CartItem;