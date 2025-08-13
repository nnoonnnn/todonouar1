import React, { memo } from 'react';

const FilterBar = ({ filter, setFilter }) => {
  return (
    <div className="filter-buttons">
      {['all', 'active', 'completed'].map(f => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={filter === f ? 'active' : ''}
        >
          {f.charAt(0).toUpperCase() + f.slice(1)}
        </button>
      ))}
    </div>
  );
};

export default memo(FilterBar);
