import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchAllOrders, updateOrderStatus } from '../../store/slices/orderSlice';
import OrderStatusBadge from '../../components/admin/OrderStatusBadge';
import { OrderStatus } from '../../types';

const statuses: OrderStatus[] = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

const AdminOrders = () => {
  const dispatch = useAppDispatch();
  const { orders, loading, error } = useAppSelector((state) => state.orders);
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');

  useEffect(() => {
    dispatch(fetchAllOrders());
  }, [dispatch]);

  const handleStatusChange = async (orderId: string, status: string) => {
    await dispatch(updateOrderStatus({ id: orderId, status }));
  };

  const filteredOrders = orders.filter((order) =>
    statusFilter === 'all' || order.status === statusFilter
  );

  const pendingCount = orders.filter((o) => o.status === 'pending').length;
  const processingCount = orders.filter((o) => o.status === 'processing' || o.status === 'confirmed').length;
  const deliveredCount = orders.filter((o) => o.status === 'delivered').length;

  return (
    <section className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p>Orders</p>
          <h1>Order Management</h1>
        </div>
      </div>

      <div className="admin-cards">
        <article>
          <span>Total Orders</span>
          <strong>{orders.length}</strong>
        </article>
        <article>
          <span>Pending Orders</span>
          <strong style={{ color: '#fbbf24' }}>{pendingCount}</strong>
        </article>
        <article>
          <span>Processing</span>
          <strong style={{ color: '#60a5fa' }}>{processingCount}</strong>
        </article>
        <article>
          <span>Delivered</span>
          <strong style={{ color: '#4ade80' }}>{deliveredCount}</strong>
        </article>
      </div>

      <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <button
          onClick={() => setStatusFilter('all')}
          style={{
            padding: '0.5rem 1rem',
            background: statusFilter === 'all' ? '#a7ff9b' : 'rgba(255, 255, 255, 0.1)',
            color: statusFilter === 'all' ? '#071008' : '#fff',
            border: 'none',
            borderRadius: '0.5rem',
            fontWeight: 600,
            fontSize: '0.875rem',
            cursor: 'pointer',
          }}
        >
          All
        </button>
        {statuses.map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            style={{
              padding: '0.5rem 1rem',
              background: statusFilter === status ? '#a7ff9b' : 'rgba(255, 255, 255, 0.1)',
              color: statusFilter === status ? '#071008' : '#fff',
              border: 'none',
              borderRadius: '0.5rem',
              fontWeight: 600,
              fontSize: '0.875rem',
              cursor: 'pointer',
            }}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {error && <p className="error-message">{error}</p>}

      <div className="admin-panel">
        <div className="admin-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Payment Status</th>
                <th>Order Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading && filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: 'rgba(255,255,255,0.5)' }}>
                    Loading orders...
                  </td>
                </tr>
              ) : filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: 'rgba(255,255,255,0.5)' }}>
                    No orders found
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order._id}>
                    <td>
                      <Link to={`/admin/orders/${order._id}`} style={{ fontWeight: 600 }}>
                        #{order._id.slice(-8)}
                      </Link>
                    </td>
                    <td>
                      {typeof order.user === 'string'
                        ? order.user
                        : `${order.user.name}`}
                    </td>
                    <td style={{ color: 'rgba(255,255,255,0.7)' }}>{order.items.length}</td>
                    <td style={{ fontWeight: 600, color: '#a7ff9b' }}>₹{order.total}</td>
                    <td>
                      <OrderStatusBadge status={order.paymentStatus} />
                    </td>
                    <td>
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td>
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                        disabled={loading}
                        style={{
                          padding: '0.5rem',
                          background: 'rgba(255, 255, 255, 0.045)',
                          border: '1px solid rgba(255, 255, 255, 0.14)',
                          borderRadius: '0.375rem',
                          color: 'white',
                          fontSize: '0.8125rem',
                          cursor: 'pointer',
                        }}
                      >
                        {statuses.map((status) => (
                          <option key={status} value={status}>
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default AdminOrders;
