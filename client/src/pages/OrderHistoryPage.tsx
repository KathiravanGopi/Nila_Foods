import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchMyOrders } from '../store/slices/orderSlice';
import useAuth from '../hooks/useAuth';
// import Loader from '../components/common/Loader';

const OrderHistoryPage = () => {
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAuth();
  const { orders, loading } = useAppSelector((state) => state.orders);

  useEffect(() => {
    if (isAuthenticated) dispatch(fetchMyOrders());
  }, [dispatch, isAuthenticated]);

  if (!isAuthenticated) return <Navigate to="/login" />;

  return (
    <div className="page container">
      <h1 className="page-title">My Orders</h1>
      {loading ? (
        <p className="text-white/60">Loading your orders…</p>
      ) : orders.length === 0 ? (
        <p style={{ color: 'var(--color-text-muted)' }}>No orders yet.</p>
      ) : (
        <div>
          {orders.map((order) => (
            <div
              key={order._id}
              style={{
                background: 'var(--color-surface)',
                padding: '1rem',
                borderRadius: 'var(--radius)',
                marginBottom: '0.75rem',
                boxShadow: 'var(--shadow)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <strong>Order #{order._id.slice(-6).toUpperCase()}</strong>
                <span>{new Date(order.createdAt).toLocaleDateString()}</span>
              </div>
              <p>Status: <strong>{order.status}</strong> | Payment: <strong>{order.paymentStatus}</strong></p>
              <p>Total: ₹{order.total.toFixed(2)} ({order.items.length} items)</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistoryPage;
