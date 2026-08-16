import { useState, useEffect } from 'react';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import type { Category } from '../../types';

interface Props {
  categories: Category[];
  selectedCategory: string;
  onCategoryChange: (id: string) => void;
  onSearch: (query: string) => void;
  onSortChange?: (sort: string) => void;
}

const ProductFilter = ({
  categories,
  selectedCategory,
  onCategoryChange,
  onSearch,
  onSortChange
}: Props) => {
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('');

  // Debounced search - wait 500ms after user stops typing
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(query.trim());
    }, 500);

    return () => clearTimeout(timer);
  }, [query, onSearch]);

  const handleSortChange = (value: string) => {
    setSortBy(value);
    if (onSortChange) {
      onSortChange(value);
    }
  };

  return (
    <div
      style={{
        marginBottom: '2rem',
        background: 'rgba(16, 20, 19, 0.85)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: '1rem',
        padding: '1.5rem',
        backdropFilter: 'blur(12px)',
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto auto',
          gap: '1rem',
          alignItems: 'center',
        }}
      >
        {/* Search Input */}
        <div style={{ position: 'relative' }}>
          <MagnifyingGlassIcon
            style={{
              position: 'absolute',
              left: '1rem',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '20px',
              height: '20px',
              color: 'rgba(255, 255, 255, 0.5)',
              pointerEvents: 'none',
            }}
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            style={{
              width: '100%',
              height: '44px',
              paddingLeft: '3rem',
              paddingRight: '1rem',
              borderRadius: '0.75rem',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              background: 'rgba(255, 255, 255, 0.05)',
              color: '#fff',
              fontSize: '0.9375rem',
              outline: 'none',
              transition: 'all 0.2s ease',
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = 'rgba(167, 255, 155, 0.4)';
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
            }}
          />
        </div>

        {/* Category Filter */}
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          style={{
            height: '44px',
            minWidth: '180px',
            padding: '0 1rem',
            borderRadius: '0.75rem',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            background: 'rgba(16, 20, 19, 0.95)',
            color: '#fff',
            fontSize: '0.9375rem',
            outline: 'none',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = 'rgba(167, 255, 155, 0.4)';
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
          }}
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category._id} value={category._id}>
              {category.name}
            </option>
          ))}
        </select>

        {/* Sort By */}
        <select
          value={sortBy}
          onChange={(e) => handleSortChange(e.target.value)}
          style={{
            height: '44px',
            minWidth: '180px',
            padding: '0 1rem',
            borderRadius: '0.75rem',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            background: 'rgba(16, 20, 19, 0.95)',
            color: '#fff',
            fontSize: '0.9375rem',
            outline: 'none',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = 'rgba(167, 255, 155, 0.4)';
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
          }}
        >
          <option value="">Sort By</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="name-asc">Name: A to Z</option>
          <option value="name-desc">Name: Z to A</option>
          <option value="newest">Newest First</option>
        </select>
      </div>

      {/* Active Filters Display */}
      {(query || selectedCategory || sortBy) && (
        <div
          style={{
            marginTop: '1rem',
            paddingTop: '1rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            flexWrap: 'wrap',
          }}
        >
          <span style={{ fontSize: '0.8125rem', color: 'rgba(255, 255, 255, 0.5)' }}>
            Active filters:
          </span>
          {query && (
            <span
              style={{
                padding: '0.25rem 0.75rem',
                background: 'rgba(167, 255, 155, 0.1)',
                border: '1px solid rgba(167, 255, 155, 0.2)',
                borderRadius: '0.375rem',
                fontSize: '0.8125rem',
                color: '#acff9f',
              }}
            >
              Search: "{query}"
            </span>
          )}
          {selectedCategory && (
            <span
              style={{
                padding: '0.25rem 0.75rem',
                background: 'rgba(167, 255, 155, 0.1)',
                border: '1px solid rgba(167, 255, 155, 0.2)',
                borderRadius: '0.375rem',
                fontSize: '0.8125rem',
                color: '#acff9f',
              }}
            >
              Category: {categories.find((c) => c._id === selectedCategory)?.name}
            </span>
          )}
          {sortBy && (
            <span
              style={{
                padding: '0.25rem 0.75rem',
                background: 'rgba(167, 255, 155, 0.1)',
                border: '1px solid rgba(167, 255, 155, 0.2)',
                borderRadius: '0.375rem',
                fontSize: '0.8125rem',
                color: '#acff9f',
              }}
            >
              Sort: {sortBy.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
            </span>
          )}
          <button
            onClick={() => {
              setQuery('');
              onCategoryChange('');
              setSortBy('');
              if (onSortChange) onSortChange('');
            }}
            style={{
              padding: '0.25rem 0.75rem',
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              borderRadius: '0.375rem',
              fontSize: '0.8125rem',
              color: '#f87171',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
            }}
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductFilter;
