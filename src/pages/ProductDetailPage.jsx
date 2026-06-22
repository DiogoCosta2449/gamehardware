import React from 'react';
import { useApp } from '../contexts/AppProvider';
import { getIcon } from '../utils/icons';
import './ProductDetailPage.css';

function ProductDetailPage() {
  const { currentProduct, addToCart, setPage } = useApp();
  const stockValue = Number.isFinite(Number(currentProduct.stock)) ? Number(currentProduct.stock) : 10;
  const isSoldOut = stockValue <= 0;

  if (!currentProduct) {
    return (
      <div className="pd-container">
        <div className="back-btn" onClick={() => setPage('home')}>
          <i className="fas fa-arrow-left"></i> Voltar ao Catálogo
        </div>
        <p className="pd-notfound">Produto não encontrado.</p>
      </div>
    );
  }

  const descriptionLines = String(currentProduct.description || '')
    .split('\n')
    .filter((line) => line.trim() !== '');

  return (
    <>
      <div className="pd-container pd-top">
        <div className="back-btn" onClick={() => setPage('home')}>
          <i className="fas fa-arrow-left"></i> Voltar ao Catálogo
        </div>
      </div>

      <div className="product-detail">
        <div className="detail-image">
          {currentProduct.image ? (
            <img src={currentProduct.image} alt={currentProduct.title} />
          ) : (
            <i className={`fas ${getIcon(currentProduct.title)} pd-icon`}></i>
          )}
        </div>

        <div className="detail-info">
          <h1 className="detail-title">{currentProduct.title}</h1>
          <div className="product-rating pd-rating">
            ⭐ {currentProduct.rating?.rate}
          </div>
          <div className="detail-price">
            € {currentProduct.price?.toFixed(2).replace('.', ',')}
          </div>
          <div className="detail-stock" style={{ marginBottom: '1rem', fontWeight: 700, color: isSoldOut ? '#ef4444' : '#0f766e' }}>
            {isSoldOut ? 'Esgotado' : `${stockValue} em stock`}
          </div>
          <div className="detail-desc">
            {descriptionLines.map((line, index) => {
              const isTitle = line.toUpperCase().includes('CARACTERÍSTICAS PRINCIPAIS') || line.toUpperCase().includes('DESCRIÇÃO') || line.toUpperCase().includes('COMPONENTE');
              const isSection = /^(COMPONENTE|MONITOR|MONTAGEM|SISTEMA OPERATIVO|PROCESSADOR|COOLING CPU|CAIXA|MOTHERBOARD|PLACA GRÁFICA|MEMÓRIA RAM|ARMAZENAMENTO|ALIMENTAÇÃO|DIMENSÕES DO COMPUTADOR|TECLADO|RATO|MOUSEPAD|ATENÇÃO|CARACTERÍSTICAS PRINCIPAIS|DESCRIÇÃO):?$/i.test(line);
              return (
                <div
                  key={`${currentProduct.id}-${index}`}
                  className={isTitle ? 'detail-line detail-line-title' : isSection ? 'detail-line detail-line-section' : 'detail-line'}
                >
                  {line}
                </div>
              );
            })}
          </div>

          <button className="btn btn-success" onClick={() => addToCart(currentProduct)} disabled={isSoldOut}>
            <i className="fas fa-cart-plus"></i> {isSoldOut ? 'PRODUTO ESGOTADO' : 'ADICIONAR AO CARRINHO'}
          </button>
        </div>
      </div>
    </>
  );
}

export default ProductDetailPage;