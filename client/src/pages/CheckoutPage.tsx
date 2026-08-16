import { Navigate, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectCartItems } from '../store/slices/cartSlice';
import { createOrder, clearCurrentOrder } from '../store/slices/orderSlice';
import { clearCart } from '../store/slices/cartSlice';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import CheckoutForm from '../components/checkout/CheckoutForm';
import OrderSummary from '../components/checkout/OrderSummary';
import CheckoutStepper from '../components/checkout/CheckoutStepper';
import useAuth from '../hooks/useAuth';
import { Address } from '../types';

const CheckoutPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const items = useAppSelector(selectCartItems);
  const { loading } = useAppSelector((state) => state.orders);

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  if (items.length === 0) return <Navigate to="/cart" replace />;

  const handleSubmit = async (data: {
    shippingAddress: Address;
    paymentMethod: string;
    notes?: string;
    phone: string;
    email?: string;
  }) => {
    const result = await dispatch(
      createOrder({
        items: items.map((item) => ({
          product: item.product._id,
          quantity: item.quantity,
        })),
        ...data,
      })
    );

    if (createOrder.fulfilled.match(result)) {
      dispatch(clearCart());
      navigate('/orders');
      dispatch(clearCurrentOrder());
    }
  };

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: '1400px' }}>
        {/* Back button */}
        <button
          onClick={() => navigate('/cart')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '1rem',
            padding: '0.5rem 1rem',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '0.5rem',
            color: '#acff9f',
            fontSize: '0.875rem',
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
            e.currentTarget.style.borderColor = 'rgba(167, 255, 155, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
          }}
        >
          <ArrowLeftIcon style={{ width: '16px', height: '16px' }} />
          Back to Cart
        </button>

        <h1 className="page-title">Checkout</h1>

        {/* Single unified container like cart page */}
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
            <CheckoutStepper currentStep={1} embedded={true} />
          </div>

          {/* Divider */}
          <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.1)' }} />

          {/* Delivery Form and Order Summary - side by side */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 400px',
              gap: 0,
            }}
          >
            {/* Delivery Details Section */}
            <div style={{ padding: '2rem', borderRight: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <CheckoutForm onSubmit={handleSubmit} loading={loading} />
            </div>

            {/* Order Summary Section */}
            <div style={{ padding: '2rem' }}>
              <OrderSummary />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
