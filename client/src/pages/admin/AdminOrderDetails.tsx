import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchAllOrders, updateOrderStatus } from '../../store/slices/orderSlice';
import { OrderStatus } from '../../types';
import OrderStatusBadge from '../../components/admin/OrderStatusBadge';

const statuses: OrderStatus[] = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

const AdminOrderDetails = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { orders, loading, error } = useAppSelector((state) => state.orders);

  useEffect(() => {
    if (orders.length === 0) {
      dispatch(fetchAllOrders());
    }
  }, [dispatch, orders.length]);

  const order = orders.find((o) => o._id === id);

  const handleStatusChange = async (newStatus: OrderStatus) => {
    if (!id) return;
    await dispatch(updateOrderStatus({ id, status: newStatus }));
  };

  if (loading && !order) {
    return <div className="admin-state">Loading order details...</div>;
  }

  if (error) {
    return (
      <div className="admin-state">
        {error}
        <button onClick={() => dispatch(fetchAllOrders())}>Retry</button>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="admin-state">
        Order not found
        <Link to="/admin/orders">
          <button>Back to Orders</button>
        </Link>
      </div>
    );
  }

  const user = typeof order.user === 'string' ? null : order.user;

  return (
    <section className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p>Orders</p>
          <h1>Order #{order._id.slice(-8)}</h1>
        </div>
        <Link to="/admin/orders">Back to Orders</Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div className="admin-panel">
          <div className="admin-panel-heading">
            <h2>Order Items</h2>
          </div>
          <div style={{ padding: '1.5rem' }}>
            {order.items.map((item, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  gap: '1rem',
                  paddingBottom: '1rem',
                  marginBottom: '1rem',
                  borderBottom: index < order.items.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none',
                }}
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: '80px',
                      height: '80px',
                      objectFit: 'cover',
                      borderRadius: '0.5rem',
                      background: 'linear-gradient(135deg,#1a3022,#0d1510)',
                    }}
                  />
                )}
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: '0.9375rem', fontWeight: 600, marginBottom: '0.25rem' }}>{item.name}</h4>
                  <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)' }}>
                    Quantity: {item.quantity} × ₹{item.price}
                  </p>
                  <p style={{ fontSize: '0.9375rem', fontWeight: 600, color: '#a7ff9b', marginTop: '0.5rem' }}>
                    ₹{item.quantity * item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="admin-panel" style={{ marginBottom: '1.5rem' }}>
            <div className="admin-panel-heading">
              <h2>Customer Information</h2>
            </div>
            <div style={{ padding: '1.5rem', fontSize: '0.9375rem' }}>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong style={{ color: 'rgba(255,255,255,0.7)', display: 'inline-block', width: '80px' }}>
                  Name:
                </strong>
                {user?.name || 'N/A'}
              </p>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong style={{ color: 'rgba(255,255,255,0.7)', display: 'inline-block', width: '80px' }}>
                  Email:
                </strong>
                {user?.email || 'N/A'}
              </p>
              <p>
                <strong style={{ color: 'rgba(255,255,255,0.7)', display: 'inline-block', width: '80px' }}>
                  Phone:
                </strong>
                {user?.phone || 'N/A'}
              </p>
            </div>
          </div>

          <div className="admin-panel" style={{ marginBottom: '1.5rem' }}>
            <div className="admin-panel-heading">
              <h2>Shipping Address</h2>
            </div>
            <div style={{ padding: '1.5rem', fontSize: '0.9375rem', lineHeight: 1.6 }}>
              <p>{order.shippingAddress.street}</p>
              <p>
                {order.shippingAddress.city}, {order.shippingAddress.state}
              </p>
              <p>
                {order.shippingAddress.country} - {order.shippingAddress.zipCode}
              </p>
            </div>
          </div>

          <div className="admin-panel">
            <div className="admin-panel-heading">
              <h2>Order Summary</h2>
            </div>
            <div style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ color: 'rgba(255,255,255,0.7)' }}>Subtotal:</span>
                <span>₹{order.subtotal}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span style={{ color: 'rgba(255,255,255,0.7)' }}>Shipping:</span>
                <span>₹{order.shippingCost}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingTop: '1rem',
                  borderTop: '1px solid rgba(255,255,255,0.1)',
                  fontSize: '1.125rem',
                  fontWeight: 650,
                }}
              >
                <span>Total:</span>
                <span style={{ color: '#a7ff9b' }}>₹{order.total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="admin-panel" style={{ marginTop: '1.5rem' }}>
        <div className="admin-panel-heading">
          <h2>Order Status</h2>
        </div>
        <div style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
            <span style={{ fontSize: '0.9375rem', color: 'rgba(255,255,255,0.7)' }}>Current Status:</span>
            <OrderStatusBadge status={order.status} />
          </div>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.5rem' }}>
            <span style={{ fontSize: '0.9375rem', color: 'rgba(255,255,255,0.7)' }}>Payment Status:</span>
            <OrderStatusBadge status={order.paymentStatus} />
          </div>

          <label style={{ display: 'block', marginBottom: '1rem' }}>
            Update Order Status
            <select
              value={order.status}
              onChange={(e) => handleStatusChange(e.target.value as OrderStatus)}
              disabled={loading}
              style={{
                display: 'block',
                width: '100%',
                marginTop: '0.5rem',
                padding: '0.75rem',
                background: 'rgba(255, 255, 255, 0.045)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                borderRadius: '0.5rem',
                color: 'white',
                fontSize: '0.9375rem',
                cursor: 'pointer',
              }}
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </label>

          <div className="admin-help-text">
            Updating the status will notify the customer via email (if email notifications are configured).
          </div>
        </div>
      </div>

      {order.notes && (
        <div className="admin-panel" style={{ marginTop: '1.5rem' }}>
          <div className="admin-panel-heading">
            <h2>Customer Notes</h2>
          </div>
          <div style={{ padding: '1.5rem', fontSize: '0.9375rem', lineHeight: 1.6, color: 'rgba(255,255,255,0.8)' }}>
            {order.notes}
          </div>
        </div>
      )}
    </section>
  );
};

export default AdminOrderDetails;
