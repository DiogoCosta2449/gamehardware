/* eslint-disable unicode-bom */
import React, { useEffect, useState } from 'react';
import './HomePage.css';
import Filters from '../components/products/Filters';
import ProductGrid from '../components/products/ProductGrid';
import CategoryBar from '../components/products/CategoryBar';
import { useApp } from '../contexts/AppProvider'; 

function HomePage() {
  const { activeFilter, applyFilter, allFilteredProducts, products, openProduct } = useApp();
  const INITIAL_PRODUCTS_LIMIT = 12;
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeFilter, allFilteredProducts]);

  const safeAllFiltered = Array.isArray(allFilteredProducts) ? allFilteredProducts : [];
  const totalPages = Math.max(1, Math.ceil(safeAllFiltered.length / INITIAL_PRODUCTS_LIMIT));
  const currentPageSafe = Math.min(Math.max(currentPage, 1), totalPages);
  const shown = safeAllFiltered.slice((currentPageSafe - 1) * INITIAL_PRODUCTS_LIMIT, currentPageSafe * INITIAL_PRODUCTS_LIMIT);
  const canNavigate = totalPages > 1;

  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  };

  return (
    <div className="home-page">
      <CategoryBar activeFilter={activeFilter} onSelect={applyFilter} />

      <div className="home-container">
        <aside className="home-sidebar">
          <Filters activeFilter={activeFilter} applyFilter={applyFilter} products={products} />
        </aside>

        <main className="home-main">
          <ProductGrid products={shown} openProduct={openProduct} />

          {canNavigate && (
            <div className="pagination-controls">
              <button
                className="btn btn-primary pagination-button"
                type="button"
                disabled={currentPageSafe === 1}
                onClick={handlePreviousPage}
              >
                Página anterior
              </button>

              <div className="pagination-pages">
                {pageNumbers.map((number) => (
                  <button
                    key={number}
                    type="button"
                    className={`btn pagination-button ${currentPageSafe === number ? 'btn-primary active' : 'btn-white'}`}
                    onClick={() => setCurrentPage(number)}
                  >
                    {number}
                  </button>
                ))}
              </div>

              <button
                className="btn btn-primary pagination-button"
                type="button"
                disabled={currentPageSafe === totalPages}
                onClick={handleNextPage}
              >
                Próxima página
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default HomePage;
