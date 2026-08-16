import { Link } from 'react-router-dom';
import { useAppSelector } from '../../store/hooks';
import { selectCartTotal } from '../../store/slices/cartSlice';

const CartSummary = () => {
  const subtotal = useAppSelector(selectCartTotal); const shipping = subtotal >= 500 ? 0 : 50; const money = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
  return <aside className="summary-card"><h2 className="text-xl font-semibold">Order summary</h2><div className="mt-6 space-y-3 text-sm text-white/70"><p className="flex justify-between"><span>Subtotal</span><span>{money(subtotal)}</span></p><p className="flex justify-between"><span>Shipping</span><span>{shipping ? money(shipping) : 'Free'}</span></p><p className="flex justify-between border-t border-white/10 pt-3 text-base font-semibold text-white"><span>Total</span><span>{money(subtotal + shipping)}</span></p></div><Link to="/checkout" className="mt-6 block rounded-lg bg-[#acff9f] px-4 py-3 text-center font-semibold text-black">Proceed to checkout</Link></aside>;
};
export default CartSummary;
