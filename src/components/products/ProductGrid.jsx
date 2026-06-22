import React from 'react';
import ProductCard from './ProductCard';
import './ProductGrid.css';

function ProductGrid({ products = [], openProduct }) {
  if (products.length === 0) {
    return (
      <div className="no-products">
        <i className="fas fa-box-open no-products-icon"></i>
        <h2>Nenhum produto encontrado nesta categoria.</h2>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} openProduct={openProduct} />
      ))}
    </div>
  );
}

export default ProductGrid;
