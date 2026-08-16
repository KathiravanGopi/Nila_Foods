import { useState } from 'react';
import { useAppDispatch } from '../../store/hooks';
import { addToCart } from '../../store/slices/cartSlice';
import AddToCartModal from '../common/AddToCartModal';
import type { Product } from '../../types';

const ProductDetail = ({ product }: { product: Product }) => {
  const dispatch = useAppDispatch();
  const [quantity, setQuantity] = useState(1);
  const [showModal, setShowModal] = useState(false);

  const price = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(product.price);

  const handleAddToCart = () => {
    dispatch(addToCart({ product, quantity }));
    setShowModal(true);
  };

  return (
    <>
      <article className="product-detail">
        <div className="product-detail-image">
          {product.images && product.images[0] ? (
            <img src={product.images[0]} alt={product.name} />
          ) : (
            <span>Natural wellness</span>
          )}
        </div>
        <div className="product-detail-copy">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#acff9f]">
            {typeof product.category === 'string' ? 'Natural wellness' : product.category.name}
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-white">{product.name}</h1>
          <p className="mt-5 text-lg leading-8 text-white/70">{product.description}</p>
          <div className="mt-6 text-2xl font-bold text-white">{price}</div>
          {product.stock > 0 ? (
            <p className="mt-2 text-sm text-[#acff9f]">
              In stock · {product.stock} available
            </p>
          ) : (
            <p className="mt-2 text-sm text-red-300">Out of stock</p>
          )}
          <div className="mt-8 flex gap-3">
            <input
              aria-label="Quantity"
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
              className="w-20 rounded-lg border border-white/15 bg-white/5 p-3 text-white"
            />
            <button
              disabled={!product.stock}
              onClick={handleAddToCart}
              className="rounded-lg bg-[#acff9f] px-6 py-3 font-semibold text-black disabled:cursor-not-allowed disabled:opacity-40"
            >
              Add to cart
            </button>
          </div>
          {product.ingredients && (
            <section className="mt-10">
              <h2 className="text-lg font-semibold text-white">Ingredients</h2>
              <p className="mt-2 text-white/65">{product.ingredients}</p>
            </section>
          )}
          {product.usageInstructions && (
            <section className="mt-6">
              <h2 className="text-lg font-semibold text-white">How to use</h2>
              <p className="mt-2 text-white/65">{product.usageInstructions}</p>
            </section>
          )}
        </div>
      </article>

      <AddToCartModal
        open={showModal}
        onClose={() => setShowModal(false)}
        productName={product.name}
      />
    </>
  );
};

export default ProductDetail;
