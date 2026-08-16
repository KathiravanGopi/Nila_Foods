import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchProductBySlug, clearCurrentProduct } from '../store/slices/productSlice';
import ProductDetail from '../components/product/ProductDetail';
import Loader from '../components/common/Loader';

const ProductDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const dispatch = useAppDispatch();
  const { currentProduct, loading, error } = useAppSelector((state) => state.products);

  useEffect(() => {
    if (slug) dispatch(fetchProductBySlug(slug));
    return () => {
      dispatch(clearCurrentProduct());
    };
  }, [dispatch, slug]);

  if (loading) return <Loader />;
  if (error) return <div className="page container"><p>{error}</p></div>;
  if (!currentProduct) return null;

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: '1000px' }}>
        <ProductDetail product={currentProduct} />
      </div>
    </div>
  );
};

export default ProductDetailPage;
