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
      <div className="container">
        <h1 className="page-title">Your Cart</h1>
        <div className="cart-grid">
          <div>
            {items.map((item) => (
              <CartItem key={item.product._id} item={item} />
            ))}
          </div>
          <CartSummary />
        </div>
      </div>
    </div>
  );
};

export default CartPage;
