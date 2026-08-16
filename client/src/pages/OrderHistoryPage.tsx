import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchMyOrders, updateOrderStatus } from '../store/slices/orderSlice';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';
import useAuth from '../hooks/useAuth';

const OrderHistoryPage = () => {
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAuth();
  const { orders, loading } = useAppSelector((state) => state.orders);
  const [expandedOrders, setExpandedOrders] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (isAuthenticated) dispatch(fetchMyOrders());
  }, [dispatch, isAuthenticated]);

  if (!isAuthenticated) return <Navigate to="/login" />;

  const toggleExpand = (orderId: string) => {
    setExpandedOrders((prev) => {
      const next = new Set(prev);
      if (next.has(orderId)) {
        next.delete(orderId);
      } else {
        next.add(orderId);
      }
      return next;
    });
  };

  const handleCancelOrder = async (orderId: string) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      await dispatch(updateOrderStatus({ id: orderId, status: 'cancelled' }));
    }
  };

  const canCancelOrder = (status: string) => {
    return status === 'pending' || status === 'confirmed';
  };

  const money = (value: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return { bg: 'rgba(34, 197, 94, 0.15)', color: '#4ade80' };
      case 'cancelled':
        return { bg: 'rgba(239, 68, 68, 0.15)', color: '#f87171' };
      case 'shipped':
        return { bg: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa' };
      default:
        return { bg: 'rgba(251, 191, 36, 0.15)', color: '#fbbf24' };
    }
  };

  const getPaymentColor = (status: string) => {
    return status === 'paid'
      ? { bg: 'rgba(34, 197, 94, 0.15)', color: '#4ade80' }
      : { bg: 'rgba(239, 68, 68, 0.15)', color: '#f87171' };
  };

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: '1400px' }}>
        <h1 className="page-title">My Orders</h1>
        {loading ? (
          <div
            style={{
              background: 'rgba(16, 20, 19, 0.85)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '1rem',
              padding: '2rem',
              backdropFilter: 'blur(12px)',
            }}
          >
            <p className="text-white/60">Loading your orders…</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <h2>No Orders Yet</h2>
            <p>You haven't placed any orders yet. Start shopping to see your orders here!</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {orders.map((order) => {
              const isExpanded = expandedOrders.has(order._id);
              const statusColors = getStatusColor(order.status);
              const paymentColors = getPaymentColor(order.paymentStatus);

              return (
                <div
                  key={order._id}
                  style={{
                    background: 'rgba(16, 20, 19, 0.85)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '1rem',
                    backdropFilter: 'blur(12px)',
                    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
                    overflow: 'hidden',
                  }}
                >
                  {/* Order Header - Always visible */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '200px 1fr auto',
                      alignItems: 'center',
                      gap: '2rem',
                      padding: '1.5rem 2rem',
                      cursor: 'pointer',
                      transition: 'background 0.2s ease',
                    }}
                    onClick={() => toggleExpand(order._id)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                    }}
                  >
                    {/* Order ID and Date */}
                    <div>
                      <p style={{ fontSize: '1.125rem', fontWeight: 600, color: '#fff', marginBottom: '0.375rem' }}>
                        Order #{order._id.slice(-6).toUpperCase()}
                      </p>
                      <p style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.5)' }}>
                        {new Date(order.createdAt).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </p>
                    </div>

                    {/* Items and Amount */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
                      <div>
                        <p style={{ fontSize: '0.8125rem', color: 'rgba(255, 255, 255, 0.5)', marginBottom: '0.25rem' }}>
                          Items
                        </p>
                        <p style={{ fontSize: '1rem', fontWeight: 600, color: '#fff' }}>
                          {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                        </p>
                      </div>
                      <div>
                        <p style={{ fontSize: '0.8125rem', color: 'rgba(255, 255, 255, 0.5)', marginBottom: '0.25rem' }}>
                          Total Amount
                        </p>
                        <p style={{ fontSize: '1.25rem', fontWeight: 600, color: '#acff9f' }}>{money(order.total)}</p>
                      </div>
                    </div>

                    {/* Status Badges and Expand Icon */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <span
                        style={{
                          padding: '0.5rem 1rem',
                          borderRadius: '0.5rem',
                          fontSize: '0.8125rem',
                          fontWeight: 600,
                          textTransform: 'capitalize',
                          background: statusColors.bg,
                          color: statusColors.color,
                        }}
                      >
                        {order.status}
                      </span>
                      <span
                        style={{
                          padding: '0.5rem 1rem',
                          borderRadius: '0.5rem',
                          fontSize: '0.8125rem',
                          fontWeight: 600,
                          textTransform: 'capitalize',
                          background: paymentColors.bg,
                          color: paymentColors.color,
                        }}
                      >
                        {order.paymentStatus}
                      </span>
                      {isExpanded ? (
                        <ChevronUpIcon style={{ width: '24px', height: '24px', color: '#acff9f' }} />
                      ) : (
                        <ChevronDownIcon style={{ width: '24px', height: '24px', color: '#acff9f' }} />
                      )}
                    </div>
                  </div>

                  {/* Order Details (Expanded) */}
                  {isExpanded && (
                    <div
                      style={{
                        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                        background: 'rgba(0, 0, 0, 0.2)',
                      }}
                    >
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '1fr 400px',
                          gap: 0,
                        }}
                      >
                        {/* Order Items and Shipping */}
                        <div style={{ padding: '2rem', borderRight: '1px solid rgba(255, 255, 255, 0.1)' }}>
                          {/* Order Items */}
                          <div style={{ marginBottom: '2rem' }}>
                            <h3
                              style={{
                                fontSize: '1rem',
                                fontWeight: 600,
                                marginBottom: '1rem',
                                color: '#acff9f',
                              }}
                            >
                              Order Items
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                              {order.items.map((item, idx) => (
                                <div
                                  key={idx}
                                  style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: '0.75rem 1rem',
                                    background: 'rgba(255, 255, 255, 0.03)',
                                    borderRadius: '0.5rem',
                                    border: '1px solid rgba(255, 255, 255, 0.05)',
                                  }}
                                >
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    {item.image && (
                                      <img
                                        src={item.image}
                                        alt={item.name}
                                        style={{
                                          width: '56px',
                                          height: '56px',
                                          objectFit: 'cover',
                                          borderRadius: '0.5rem',
                                          background: 'rgba(172, 255, 159, 0.1)',
                                        }}
                                      />
                                    )}
                                    <div>
                                      <p style={{ fontSize: '0.9375rem', fontWeight: 500, color: '#fff' }}>
                                        {item.name}
                                      </p>
                                      <p style={{ fontSize: '0.8125rem', color: 'rgba(255, 255, 255, 0.5)' }}>
                                        Quantity: {item.quantity}
                                      </p>
                                    </div>
                                  </div>
                                  <p style={{ fontSize: '0.9375rem', fontWeight: 600, color: '#acff9f' }}>
                                    {money(item.price * item.quantity)}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Shipping Address */}
                          <div>
                            <h3
                              style={{
                                fontSize: '1rem',
                                fontWeight: 600,
                                marginBottom: '1rem',
                                color: '#acff9f',
                              }}
                            >
                              Shipping Address
                            </h3>
                            <div
                              style={{
                                padding: '1rem',
                                background: 'rgba(255, 255, 255, 0.03)',
                                borderRadius: '0.5rem',
                                border: '1px solid rgba(255, 255, 255, 0.05)',
                                fontSize: '0.875rem',
                                lineHeight: 1.6,
                                color: 'rgba(255, 255, 255, 0.7)',
                              }}
                            >
                              <p style={{ fontWeight: 600, color: '#fff', marginBottom: '0.375rem' }}>
                                {order.shippingAddress.label}
                              </p>
                              <p>{order.shippingAddress.street}</p>
                              <p>
                                {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
                                {order.shippingAddress.zipCode}
                              </p>
                              <p>{order.shippingAddress.country}</p>
                            </div>
                          </div>
                        </div>

                        {/* Order Summary Sidebar */}
                        <div style={{ padding: '2rem' }}>
                          <h3
                            style={{
                              fontSize: '1rem',
                              fontWeight: 600,
                              marginBottom: '1rem',
                              color: '#acff9f',
                            }}
                          >
                            Order Summary
                          </h3>

                          <div
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '0.75rem',
                              marginBottom: '1.5rem',
                              fontSize: '0.875rem',
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <span style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Subtotal</span>
                              <span style={{ color: '#fff', fontWeight: 500 }}>{money(order.subtotal)}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <span style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Shipping</span>
                              <span style={{ color: '#fff', fontWeight: 500 }}>{money(order.shippingCost)}</span>
                            </div>
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                paddingTop: '0.75rem',
                                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                                fontSize: '1.125rem',
                                fontWeight: 600,
                              }}
                            >
                              <span style={{ color: '#fff' }}>Total</span>
                              <span style={{ color: '#acff9f' }}>{money(order.total)}</span>
                            </div>
                          </div>

                          {/* Cancel Order Button */}
                          {canCancelOrder(order.status) && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCancelOrder(order._id);
                              }}
                              style={{
                                width: '100%',
                                padding: '0.75rem 1rem',
                                background: 'rgba(239, 68, 68, 0.15)',
                                border: '1px solid rgba(239, 68, 68, 0.3)',
                                borderRadius: '0.5rem',
                                color: '#f87171',
                                fontSize: '0.875rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(239, 68, 68, 0.25)';
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(239, 68, 68, 0.15)';
                              }}
                            >
                              Cancel Order
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistoryPage;
