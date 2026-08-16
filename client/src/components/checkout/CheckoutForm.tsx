import { useState, type FormEvent } from 'react';
import type { Address } from '../../types';

interface Props {
  onSubmit: (data: {
    shippingAddress: Address;
    paymentMethod: string;
    notes?: string;
    phone: string;
    email?: string;
  }) => void;
  loading: boolean;
}

const CheckoutForm = ({ onSubmit, loading }: Props) => {
  const [form, setForm] = useState({
    label: 'Home',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India',
    phone: '',
    email: '',
    paymentMethod: 'cash_on_delivery',
    notes: '',
  });

  const set = (key: keyof typeof form, value: string) =>
    setForm((current) => ({ ...current, [key]: value }));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const { paymentMethod, notes, phone, email, ...address } = form;
    onSubmit({
      shippingAddress: { ...address, isDefault: false },
      paymentMethod,
      notes: notes || undefined,
      phone,
      email: email || undefined,
    });
  };

  return (
    <form onSubmit={submit}>
      <h2 className="text-xl font-semibold text-white">Delivery details</h2>

      <div className="checkout-fields mt-5">
        {[
          ['label', 'Address label'],
          ['street', 'Street address'],
          ['city', 'City'],
          ['state', 'State'],
          ['zipCode', 'Postal code'],
          ['country', 'Country'],
        ].map(([key, label]) => (
          <label key={key} className={key === 'street' ? 'wide' : ''}>
            <span>{label}</span>
            <input
              required
              value={form[key as keyof typeof form]}
              onChange={(e) => set(key as keyof typeof form, e.target.value)}
            />
          </label>
        ))}

        <label>
          <span>Phone number</span>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => set('phone', e.target.value)}
            placeholder="+91 XXXXX XXXXX"
          />
        </label>

        <label>
          <span>Email (optional)</span>
          <input
            type="email"
            value={form.email}
            onChange={(e) => set('email', e.target.value)}
            placeholder="your.email@example.com"
          />
        </label>
      </div>

      <label className="mt-5 block">
        <span>Payment method</span>
        <select value={form.paymentMethod} onChange={(e) => set('paymentMethod', e.target.value)}>
          <option value="cash_on_delivery">Cash on delivery</option>
          <option value="online">Online payment</option>
        </select>
      </label>

      <label className="mt-5 block">
        <span>Order notes (optional)</span>
        <textarea rows={3} value={form.notes} onChange={(e) => set('notes', e.target.value)} />
      </label>

      <button
        disabled={loading}
        className="mt-6 rounded-lg bg-[#acff9f] px-5 py-3 font-semibold text-black disabled:opacity-50"
      >
        {loading ? 'Placing order…' : 'Place order'}
      </button>
    </form>
  );
};

export default CheckoutForm;
