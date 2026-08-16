import { Link } from 'react-router-dom';
import type { Product } from '../../types';

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);

const ProductGrid = ({ products }: { products: Product[] }) => {
  if (!products.length) {
    return (
      <div className="empty-state">
        <h2>No Products Found</h2>
        <p>Try adjusting your filters or search terms.</p>
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: '1.25rem',
        marginBottom: '2rem',
        justifyItems: 'center',
        maxWidth: '1400px',
        margin: '0 auto 2rem',
      }}
    >
      {products.map((product) => (
        <Link
          key={product._id}
          to={`/products/${product.slug}`}
          style={{
            display: 'block',
            width: '100%',
            maxWidth: '280px',
            background: 'rgba(16, 20, 19, 0.85)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: '1rem',
            overflow: 'hidden',
            transition: 'all 0.3s ease',
            textDecoration: 'none',
            color: 'inherit',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.borderColor = 'rgba(167, 255, 155, 0.4)';
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          {/* Product Image */}
          <div
            style={{
              width: '100%',
              aspectRatio: '1',
              background: 'linear-gradient(135deg, #1a3022 0%, #0d1510 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            {product.images && product.images.length > 0 && product.images[0] ? (
              <img
                src={product.images[0]}
                alt={product.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
                onError={(e) => {
                  // Fallback if image fails to load
                  e.currentTarget.style.display = 'none';
                  if (e.currentTarget.parentElement) {
                    const fallback = document.createElement('div');
                    fallback.style.cssText = 'color: #acff9f; font-size: 3rem;';
                    fallback.textContent = '🌿';
                    e.currentTarget.parentElement.appendChild(fallback);
                  }
                }}
              />
            ) : (
              <div style={{ color: '#acff9f', fontSize: '3rem' }}>🌿</div>
            )}
            {/* Out of stock badge */}
            {product.stock === 0 && (
              <div
                style={{
                  position: 'absolute',
                  top: '0.75rem',
                  right: '0.75rem',
                  padding: '0.375rem 0.75rem',
                  background: 'rgba(239, 68, 68, 0.9)',
                  color: '#fff',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  borderRadius: '0.375rem',
                  textTransform: 'uppercase',
                }}
              >
                Out of Stock
              </div>
            )}
          </div>

          {/* Product Info */}
          <div style={{ padding: '1rem' }}>
            {/* Category */}
            <p
              style={{
                fontSize: '0.7rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: '#acff9f',
                marginBottom: '0.375rem',
              }}
            >
              {typeof product.category === 'string'
                ? 'Natural wellness'
                : product.category?.name || 'Natural wellness'}
            </p>

            {/* Product Name */}
            <h3
              style={{
                fontSize: '1rem',
                fontWeight: 600,
                color: '#fff',
                marginBottom: '0.375rem',
                lineHeight: 1.3,
              }}
            >
              {product.name}
            </h3>

            {/* Description */}
            <p
              style={{
                fontSize: '0.8125rem',
                color: 'rgba(255, 255, 255, 0.6)',
                marginBottom: '0.75rem',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                lineHeight: 1.4,
              }}
            >
              {product.description}
            </p>

            {/* Price */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '1.125rem', color: '#fff' }}>
                {formatPrice(product.price)}
              </strong>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <>
                  <span
                    style={{
                      fontSize: '0.875rem',
                      color: 'rgba(255, 255, 255, 0.4)',
                      textDecoration: 'line-through',
                    }}
                  >
                    {formatPrice(product.compareAtPrice)}
                  </span>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: '#4ade80',
                      padding: '0.25rem 0.5rem',
                      background: 'rgba(74, 222, 128, 0.1)',
                      borderRadius: '0.25rem',
                    }}
                  >
                    {Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Stock indicator */}
            {product.stock > 0 && product.stock <= 10 && (
              <p
                style={{
                  fontSize: '0.75rem',
                  color: '#fbbf24',
                  marginTop: '0.75rem',
                }}
              >
                Only {product.stock} left in stock!
              </p>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
};

export default ProductGrid;
