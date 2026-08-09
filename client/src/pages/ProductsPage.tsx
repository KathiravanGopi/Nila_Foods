import { useEffect, useState } from 'react';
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
  const page = Number(searchParams.get('page')) || 1;

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchProducts({ page, category: category || undefined, search: search || undefined }));
  }, [dispatch, page, category, search]);

  const handleCategoryChange = (catId: string) => {
    setCategory(catId);
    setSearchParams({ ...(catId && { category: catId }), ...(search && { search }) });
  };

  const handleSearch = (query: string) => {
    setSearch(query);
    setSearchParams({ ...(category && { category }), ...(query && { search: query }) });
  };

  const handlePageChange = (newPage: number) => {
    setSearchParams({
      page: String(newPage),
      ...(category && { category }),
      ...(search && { search }),
    });
  };

  return (
    <div className="page container">
      <h1 className="page-title">All Products</h1>
      <ProductFilter
        categories={categories}
        selectedCategory={category}
        onCategoryChange={handleCategoryChange}
        onSearch={handleSearch}
      />
      {loading ? <Loader /> : <ProductGrid products={products} />}
      <Pagination
        page={pagination.page}
        pages={pagination.pages}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default ProductsPage;
