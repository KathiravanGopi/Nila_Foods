import { Link } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import { selectCartItems } from '../store/slices/cartSlice';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';
import Button from '../components/common/Button';

const CartPage = () => {
  const items = useAppSelector(selectCartItems);

  if (items.length === 0) {
    return (
      <div className="page container" style={{ textAlign: 'center' }}>
        <h1 className="page-title">Your Cart</h1>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
          Your cart is empty.
        </p>
        <Link to="/products">
          <Button variant="primary">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="page container">
      <h1 className="page-title">Your Cart</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '2rem' }}>
        <div>
          {items.map((item) => (
            <CartItem key={item.product._id} item={item} />
          ))}
        </div>
        <CartSummary />
      </div>
    </div>
  );
};

export default CartPage;
