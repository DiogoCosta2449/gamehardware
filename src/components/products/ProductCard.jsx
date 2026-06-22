import React from 'react';
import { getIcon } from '../../utils/icons';

function ProductCard({ product, openProduct }) {
  const stockValue = Number.isFinite(Number(product.stock)) ? Number(product.stock) : 10;

  return (
    <div className="product-card" onClick={() => openProduct(product.id)}>
      <div className="product-image">
        {product.image ? (
          <img src={product.image} alt={product.title} />
        ) : (
          <i className={`fas ${getIcon(product.title)}`}></i>
        )}
      </div>

      <div className="product-info">
        <div className="product-title">{product.title}</div>
        <div className="product-rating">{product.rating?.rate}</div>
        <div className="product-price">{product.price.toFixed(2).replace('.', ',')}€</div>
        <div className="product-stock" style={{ color: stockValue === 0 ? '#ef4444' : '#0f766e', fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.75rem' }}>
          {stockValue === 0 ? 'Esgotado' : `${stockValue} em stock`}
        </div>

        <button
          className="btn btn-primary"
          onClick={(e) => {
            e.stopPropagation();
            openProduct(product.id);
          }}
        >
          VER DETALHES
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
