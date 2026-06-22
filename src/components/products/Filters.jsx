/* eslint-disable unicode-bom */
import React, { useMemo, useState, useEffect, useRef } from 'react';
import { filterProducts } from '../../utils/filters';

function Filters({ activeFilter, applyFilter, products }) {
  const [localFilters, setLocalFilters] = useState({ manufacturers: [], attributes: {} });
  const hasSyncedAdvancedFiltersRef = useRef(false);

  useEffect(() => {
    const hasManufacturers = Array.isArray(localFilters.manufacturers) && localFilters.manufacturers.length > 0;
    const hasAttributes = localFilters.attributes && Object.keys(localFilters.attributes).length > 0;
    const hasPriceMin = typeof localFilters.priceMin === 'number';
    const hasPriceMax = typeof localFilters.priceMax === 'number';
    const hasAdvanced = hasManufacturers || hasAttributes || hasPriceMin || hasPriceMax;

    if (hasAdvanced) {
      applyFilter(localFilters);
      hasSyncedAdvancedFiltersRef.current = true;
      return;
    }

    if (hasSyncedAdvancedFiltersRef.current) {
      applyFilter({});
      hasSyncedAdvancedFiltersRef.current = false;
    }
  }, [localFilters, applyFilter]);

  useEffect(() => {
    if (activeFilter && activeFilter !== 'Todos') {
      setLocalFilters({ manufacturers: [], attributes: {} });
    }
  }, [activeFilter]);

  const manufacturers = useMemo(() => {
    if (!products) return [];
    const subset = filterProducts(products, activeFilter || 'Todos', {});
    const set = new Set();
    subset.forEach((p) => p.manufacturer && set.add(p.manufacturer));
    return Array.from(set).sort();
  }, [products, activeFilter]);

  const toggleManufacturer = (manufacturer) => {
    setLocalFilters((prev) => {
      const next = { ...(prev || {}), manufacturers: Array.isArray(prev.manufacturers) ? [...prev.manufacturers] : [] };
      const index = next.manufacturers.indexOf(manufacturer);
      if (index >= 0) next.manufacturers.splice(index, 1);
      else next.manufacturers.push(manufacturer);
      return next;
    });
  };

  const setPrice = (minOrMax, value) => {
    setLocalFilters((prev) => ({ ...prev, [minOrMax]: value }));
  };

  const clearAll = () => {
    setLocalFilters({ manufacturers: [], attributes: {} });
    applyFilter({});
  };

  return (
    <div className="filter-panel">
      <div className="filter-card">
        <div className="filter-section">
          <div className="filter-title">Fabricante</div>
          <div className="filter-note">Selecione um ou mais fabricantes para filtrar.</div>
          {manufacturers.length === 0 ? (
            <div className="muted">Sem fabricantes nesta categoria</div>
          ) : (
            <div className="manufacturer-list">
              {manufacturers.map((item) => (
                <label key={item} className="manufacturer-item">
                  <input
                    type="checkbox"
                    className="manufacturer-checkbox"
                    checked={localFilters.manufacturers?.includes(item)}
                    onChange={() => toggleManufacturer(item)}
                  />
                  <span className="manufacturer-label">{item}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        <div className="filter-section">
          <div className="filter-title">Faixa de preço</div>
          <div className="filter-note">Defina valores mínimo e máximo.</div>
          <div className="price-row">
            <input
              type="number"
              placeholder="Min"
              onChange={(e) => setPrice('priceMin', e.target.value ? Number(e.target.value) : undefined)}
            />
            <input
              type="number"
              placeholder="Max"
              onChange={(e) => setPrice('priceMax', e.target.value ? Number(e.target.value) : undefined)}
            />
          </div>
        </div>

        <div className="filter-section filter-actions">
          <button className="btn btn-white" type="button" onClick={clearAll}>Limpar filtros</button>
        </div>
      </div>
    </div>
  );
}

export default Filters;
