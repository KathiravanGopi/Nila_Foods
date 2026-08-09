import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectCartItems } from '../store/slices/cartSlice';
import { createOrder, clearCurrentOrder } from '../store/slices/orderSlice';
import { clearCart } from '../store/slices/cartSlice';
import CheckoutForm from '../components/checkout/CheckoutForm';
import OrderSummary from '../components/checkout/OrderSummary';
import useAuth from '../hooks/useAuth';
import { Address } from '../types';

const CheckoutPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const items = useAppSelector(selectCartItems);
  const { loading } = useAppSelector((state) => state.orders);

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  const handleSubmit = async (data: {
    shippingAddress: Address;
    paymentMethod: string;
    notes?: string;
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
    <div className="page container">
      <h1 className="page-title">Checkout</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '2rem' }}>
        <CheckoutForm onSubmit={handleSubmit} loading={loading} />
        <OrderSummary />
      </div>
    </div>
  );
};

export default CheckoutPage;
