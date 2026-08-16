import { useState } from 'react';
import type { Category } from '../../types';

interface Props {
  categories: Category[];
  selectedCategory: string;
  onCategoryChange: (id: string) => void;
  onSearch: (query: string) => void;
}

const ProductFilter = ({ categories, selectedCategory, onCategoryChange, onSearch }: Props) => {
  const [query, setQuery] = useState('');
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    onSearch(query.trim());
  };

  return (
    <div className="mb-8 flex flex-wrap gap-3 rounded-2xl border border-white/10 bg-black/20 p-4">
      <form onSubmit={submit} className="flex min-w-56 flex-1 gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products"
          className="h-11 rounded-lg border border-white/15 bg-white/5 px-3 text-white"
          style={{ outline: 'none' }}
        />
        <button className="rounded-lg bg-[#acff9f] px-4 text-sm font-semibold text-black">
          Search
        </button>
      </form>
      <select
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="h-11 rounded-lg border border-white/15 bg-[#101413] px-3 text-white"
        style={{ outline: 'none' }}
      >
        <option value="">All categories</option>
        {categories.map((category) => (
          <option key={category._id} value={category._id}>
            {category.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ProductFilter;
