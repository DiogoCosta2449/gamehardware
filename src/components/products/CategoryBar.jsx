import React, { useMemo } from 'react';
import { CATEGORY_LABELS } from '../../utils/categories';

function CategoryBar({ activeFilter, onSelect }) {
  const filters = useMemo(
    () => ['Todos', ...CATEGORY_LABELS],
    []
  );

  return (
    <div className="category-bar">
      {filters.map((f) => (
        <button
          key={f}
          type="button"
          className={`category-btn ${activeFilter === f ? 'active' : ''}`}
          onClick={() => onSelect(f)}
          aria-pressed={activeFilter === f}
        >
          {f}
        </button>
      ))}
    </div>
  );
}

export default CategoryBar;
