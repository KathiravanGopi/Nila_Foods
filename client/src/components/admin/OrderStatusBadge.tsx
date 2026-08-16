import { OrderStatus, PaymentStatus } from '../../types';

interface OrderStatusBadgeProps {
  status: OrderStatus | PaymentStatus;
}

const OrderStatusBadge = ({ status }: OrderStatusBadgeProps) => {
  return (
    <span className="admin-badge" data-status={status}>
      {status}
    </span>
  );
};

export default OrderStatusBadge;
