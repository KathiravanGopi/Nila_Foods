import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchMyOrders } from '../store/slices/orderSlice';
import useAuth from '../hooks/useAuth';

const OrderHistoryPage = () => {
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAuth();
  const { orders, loading } = useAppSelector((state) => state.orders);

  useEffect(() => {
    if (isAuthenticated) dispatch(fetchMyOrders());
  }, [dispatch, isAuthenticated]);

  if (!isAuthenticated) return <Navigate to="/login" />;

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">My Orders</h1>
        {loading ? (
          <div className="content-card">
            <p className="text-white/60">Loading your orders…</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <h2>No Orders Yet</h2>
            <p>You haven't placed any orders yet. Start shopping to see your orders here!</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            {orders.map((order) => (
              <div
                key={order._id}
                className="content-card"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 'var(--space-md)',
                }}
              >
                <div>
                  <p style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 'var(--space-sm)' }}>
                    Order #{order._id.slice(-6).toUpperCase()}
                  </p>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                    {new Date(order.createdAt).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--color-accent)' }}>
                    ₹{order.total.toFixed(2)}
                  </p>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                    {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-md)', alignItems: 'center' }}>
                  <span
                    style={{
                      padding: '0.375rem 0.875rem',
                      borderRadius: '9999px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      background: order.status === 'delivered' ? 'rgba(34, 197, 94, 0.15)' : 'rgba(251, 191, 36, 0.15)',
                      color: order.status === 'delivered' ? '#4ade80' : '#fbbf24',
                    }}
                  >
                    {order.status}
                  </span>
                  <span
                    style={{
                      padding: '0.375rem 0.875rem',
                      borderRadius: '9999px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      background: order.paymentStatus === 'paid' ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                      color: order.paymentStatus === 'paid' ? '#4ade80' : '#f87171',
                    }}
                  >
                    {order.paymentStatus}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistoryPage;
