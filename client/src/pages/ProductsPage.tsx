import { useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchProducts } from '../store/slices/productSlice';
import { fetchCategories } from '../store/slices/categorySlice';
import ProductGrid from '../components/product/ProductGrid';
import ProductFilter from '../components/product/ProductFilter';
import Pagination from '../components/common/Pagination';
import Loader from '../components/common/Loader';

const ProductsPage = () => {
  const dispatch = useAppDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, pagination, loading } = useAppSelector((state) => state.products);
  const { categories } = useAppSelector((state) => state.categories);

  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || '');
  const page = Number(searchParams.get('page')) || 1;

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchProducts({ page, category: category || undefined, search: search || undefined }));
  }, [dispatch, page, category, search]);

  const handleCategoryChange = (catId: string) => {
    setCategory(catId);
    setSearchParams({ ...(catId && { category: catId }), ...(search && { search }), ...(sortBy && { sort: sortBy }) });
  };

  const handleSearch = (query: string) => {
    setSearch(query);
    setSearchParams({ ...(category && { category }), ...(query && { search: query }), ...(sortBy && { sort: sortBy }) });
  };

  const handleSortChange = (sort: string) => {
    setSortBy(sort);
    setSearchParams({ ...(category && { category }), ...(search && { search }), ...(sort && { sort }) });
  };

  const handlePageChange = (newPage: number) => {
    setSearchParams({
      page: String(newPage),
      ...(category && { category }),
      ...(search && { search }),
      ...(sortBy && { sort: sortBy }),
    });
  };

  // Client-side sorting
  const sortedProducts = useMemo(() => {
    if (!sortBy) return products;

    const sorted = [...products];

    switch (sortBy) {
      case 'price-asc':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return sorted.sort((a, b) => b.price - a.price);
      case 'name-asc':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case 'name-desc':
        return sorted.sort((a, b) => b.name.localeCompare(a.name));
      case 'newest':
        return sorted.reverse(); // Assuming products come newest first from API
      default:
        return sorted;
    }
  }, [products, sortBy]);

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: '1400px' }}>
        <h1 className="page-title">All Products</h1>
        <ProductFilter
          categories={categories}
          selectedCategory={category}
          onCategoryChange={handleCategoryChange}
          onSearch={handleSearch}
          onSortChange={handleSortChange}
        />
        {loading ? (
          <div
            style={{
              background: 'rgba(16, 20, 19, 0.85)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '1rem',
              padding: '3rem',
              textAlign: 'center',
              backdropFilter: 'blur(12px)',
            }}
          >
            <Loader />
          </div>
        ) : sortedProducts.length === 0 ? (
          <div className="empty-state">
            <h2>No Products Found</h2>
            <p>Try adjusting your filters or search terms.</p>
          </div>
        ) : (
          <>
            <ProductGrid products={sortedProducts} />
            {pagination.pages > 1 && (
              <Pagination
                page={pagination.page}
                pages={pagination.pages}
                onPageChange={handlePageChange}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
