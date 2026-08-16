import { useAppDispatch } from '../../store/hooks';
import { removeFromCart, updateQuantity } from '../../store/slices/cartSlice';
import type { CartItem as CartItemType } from '../../types';

const CartItem = ({ item }: { item: CartItemType }) => {
  const dispatch = useAppDispatch();
  const subtotal = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(item.product.price * item.quantity);
  return <article className="mb-4 flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4"><div className="cart-image">{item.product.images[0] ? <img src={item.product.images[0]} alt="" /> : 'Wellness'}</div><div className="min-w-0 flex-1"><h2 className="font-semibold text-white">{item.product.name}</h2><p className="mt-1 text-sm text-white/55">{subtotal}</p><div className="mt-4 flex items-center justify-between"><input aria-label={`Quantity for ${item.product.name}`} type="number" min="1" max={item.product.stock} value={item.quantity} onChange={(e) => dispatch(updateQuantity({ productId: item.product._id, quantity: Math.max(1, Number(e.target.value)) }))} className="w-20 rounded-lg border border-white/15 bg-black/20 p-2 text-white"/><button onClick={() => dispatch(removeFromCart(item.product._id))} className="text-sm font-semibold text-red-300 hover:text-red-200">Remove</button></div></div></article>;
};
export default CartItem;
