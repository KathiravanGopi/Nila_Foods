import { Link } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import { selectCartItems, selectCartTotal } from '../store/slices/cartSlice';
import CartItem from '../components/cart/CartItem';
import CheckoutStepper from '../components/checkout/CheckoutStepper';
import Button from '../components/common/Button';

const CartPage = () => {
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartTotal);
  const shipping = subtotal >= 500 ? 0 : 50;
  const total = subtotal + shipping;

  const money = (value: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);

  if (items.length === 0) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <h2>Your Cart is Empty</h2>
            <p>Looks like you haven't added any items to your cart yet.</p>
            <Link to="/products">
              <Button variant="primary">Continue Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: '1400px' }}>
        <h1 className="page-title">Your Cart</h1>

        {/* Single unified container */}
        <div
          style={{
            background: 'rgba(16, 20, 19, 0.85)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: '1rem',
            backdropFilter: 'blur(12px)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
          }}
        >
          {/* Stepper inside the card */}
          <div style={{ padding: '2rem' }}>
            <CheckoutStepper currentStep={0} embedded={true} />
          </div>

          {/* Divider */}
          <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.1)' }} />

          {/* Cart Items and Order Summary - side by side */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 400px',
              gap: 0,
            }}
          >
            {/* Cart Items Section */}
            <div style={{ padding: '2rem', borderRight: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem', color: '#fff' }}>
                Cart Items
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {items.map((item) => (
                  <CartItem key={item.product._id} item={item} />
                ))}
              </div>
            </div>

            {/* Order Summary Section */}
            <div style={{ padding: '2rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem', color: '#fff' }}>
                Order Summary
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9375rem', color: 'rgba(255, 255, 255, 0.7)' }}>
                  <span>Subtotal</span>
                  <span style={{ fontWeight: 600, color: '#fff' }}>{money(subtotal)}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9375rem', color: 'rgba(255, 255, 255, 0.7)' }}>
                  <span>Shipping</span>
                  <span style={{ fontWeight: 600, color: shipping === 0 ? '#4ade80' : '#fff' }}>
                    {shipping ? money(shipping) : 'Free'}
                  </span>
                </div>

                {subtotal < 500 && subtotal > 0 && (
                  <div
                    style={{
                      padding: '0.75rem',
                      background: 'rgba(251, 191, 36, 0.1)',
                      border: '1px solid rgba(251, 191, 36, 0.3)',
                      borderRadius: '0.5rem',
                      fontSize: '0.8125rem',
                      color: '#fbbf24',
                      lineHeight: 1.5,
                    }}
                  >
                    Add {money(500 - subtotal)} more to get <strong>free shipping</strong>!
                  </div>
                )}

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    paddingTop: '1rem',
                    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                    fontSize: '1.125rem',
                    fontWeight: 600,
                    color: '#fff',
                  }}
                >
                  <span>Total</span>
                  <span style={{ color: '#acff9f' }}>{money(total)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '1rem',
                  background: '#acff9f',
                  color: '#071008',
                  textAlign: 'center',
                  fontSize: '1rem',
                  fontWeight: 600,
                  borderRadius: '0.75rem',
                  textDecoration: 'none',
                  transition: 'all 0.2s ease',
                  border: 'none',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#b4ffa9';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 16px rgba(167, 255, 155, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#acff9f';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                Proceed to Checkout
              </Link>

              <p
                style={{
                  marginTop: '1rem',
                  fontSize: '0.75rem',
                  color: 'rgba(255, 255, 255, 0.5)',
                  textAlign: 'center',
                  lineHeight: 1.5,
                }}
              >
                Secure checkout powered by Nila Foods
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
