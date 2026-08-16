import { useAppDispatch } from '../../store/hooks';
import { removeFromCart, updateQuantity } from '../../store/slices/cartSlice';
import type { CartItem as CartItemType } from '../../types';

const CartItem = ({ item }: { item: CartItemType }) => {
  const dispatch = useAppDispatch();
  const subtotal = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(item.product.price * item.quantity);

  return (
    <article
      style={{
        display: 'flex',
        gap: '1.25rem',
        padding: '1.25rem',
        marginBottom: '1rem',
        background: 'rgba(16, 20, 19, 0.85)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: '1rem',
        transition: 'all 0.2s ease',
      }}
    >
      {/* Product Image */}
      <div
        style={{
          width: '120px',
          height: '120px',
          flexShrink: 0,
          borderRadius: '0.75rem',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #1a3022 0%, #0d1510 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {item.product.images && item.product.images.length > 0 && item.product.images[0] ? (
          <img
            src={item.product.images[0]}
            alt={item.product.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              if (e.currentTarget.parentElement) {
                const fallback = document.createElement('div');
                fallback.style.cssText = 'color: #acff9f; font-size: 2rem;';
                fallback.textContent = '🌿';
                e.currentTarget.parentElement.appendChild(fallback);
              }
            }}
          />
        ) : (
          <div style={{ color: '#acff9f', fontSize: '2rem' }}>🌿</div>
        )}
      </div>

      {/* Product Details */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <h2
          style={{
            fontSize: '1.125rem',
            fontWeight: 600,
            color: '#fff',
            marginBottom: '0.5rem',
          }}
        >
          {item.product.name}
        </h2>
        <p
          style={{
            fontSize: '1rem',
            color: '#acff9f',
            marginBottom: '1rem',
            fontWeight: 600,
          }}
        >
          {subtotal}
        </p>

        {/* Quantity and Remove Controls */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <label
              htmlFor={`qty-${item.product._id}`}
              style={{
                fontSize: '0.875rem',
                color: 'rgba(255, 255, 255, 0.7)',
              }}
            >
              Quantity:
            </label>
            <input
              id={`qty-${item.product._id}`}
              type="number"
              min="1"
              max={item.product.stock}
              value={item.quantity}
              onChange={(e) =>
                dispatch(
                  updateQuantity({
                    productId: item.product._id,
                    quantity: Math.max(1, Math.min(item.product.stock, Number(e.target.value))),
                  })
                )
              }
              style={{
                width: '80px',
                padding: '0.5rem',
                borderRadius: '0.5rem',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                background: 'rgba(0, 0, 0, 0.2)',
                color: '#fff',
                fontSize: '1rem',
                textAlign: 'center',
              }}
            />
          </div>

          <button
            onClick={() => dispatch(removeFromCart(item.product._id))}
            style={{
              padding: '0.5rem 1rem',
              background: 'rgba(239, 68, 68, 0.1)',
              color: '#fca5a5',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: '0.5rem',
              fontSize: '0.875rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)';
              e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
              e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.3)';
            }}
          >
            Remove
          </button>
        </div>

        {/* Stock warning */}
        {item.product.stock > 0 && item.product.stock <= 10 && (
          <p
            style={{
              fontSize: '0.75rem',
              color: '#fbbf24',
              marginTop: '0.5rem',
            }}
          >
            Only {item.product.stock} left in stock
          </p>
        )}
      </div>
    </article>
  );
};

export default CartItem;
