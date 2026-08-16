import { Link } from 'react-router-dom';
import type { Product } from '../../types';

const formatPrice = (price: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

const ProductGrid = ({ products }: { products: Product[] }) => {
  if (!products.length) return <p className="py-10 text-center text-white/60">No products found. Try a different search or category.</p>;
  return <div className="product-grid">{products.map((product) => <Link key={product._id} to={`/products/${product.slug}`} className="product-card">
    <div className="product-image">{product.images[0] ? <img src={product.images[0]} alt={product.name} /> : <span>Wellness</span>}</div>
    <div className="p-5"><p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#acff9f]">{typeof product.category === 'string' ? 'Natural wellness' : product.category.name}</p><h3 className="text-lg font-semibold text-white">{product.name}</h3><p className="mt-2 line-clamp-2 text-sm text-white/60">{product.description}</p><div className="mt-4 flex items-center gap-2"><strong className="text-lg text-white">{formatPrice(product.price)}</strong>{product.compareAtPrice && <span className="text-sm text-white/40 line-through">{formatPrice(product.compareAtPrice)}</span>}</div></div>
  </Link>)}</div>;
};

export default ProductGrid;
