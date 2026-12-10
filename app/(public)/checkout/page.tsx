'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/components/CartProvider';
import { PRODUCTS, fmt, type Order } from '@/lib/data';
import { loadOrders, saveOrders, nextOrderId } from '@/lib/store';

const PAYMENTS = ['MTN Mobile Money', 'Telecel Cash', 'Card', 'Cash on delivery'];
const CITIES = ['Accra', 'Tema', 'Kumasi', 'Takoradi', 'Cape Coast', 'Koforidua', 'Tamale', 'Sunyani', 'Ho', 'Other'];

export default function CheckoutPage() {
  const { items, clear } = useCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Accra');
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState(PAYMENTS[0]);
  const [placed, setPlaced] = useState<Order | null>(null);

  const lines = items
    .map((i) => ({ ...i, product: PRODUCTS.find((p) => p.id === i.id)! }))
    .filter((l) => l.product);
  const total = lines.reduce((s, l) => s + (l.product.price ?? 0) * l.qty, 0);

  if (placed) {
    return (
      <div className="wrap">
        <div className="order-ok">
          <div className="tick">✓</div>
          <h1>Thank you, {placed.customer}!</h1>
          <p className="muted">
            Your demo order <strong>{placed.id}</strong> has been placed.
            <br />
            Total: <strong>{fmt(placed.total)}</strong> — {placed.payment}.
            Delivery to {placed.city}.
          </p>
          <p className="muted small">
            This is a demo checkout. No payment was taken and no real order was
            created. The order is saved in this browser only and appears in the
            demo admin dashboard.
          </p>
          <Link href="/shop" className="btn btn-primary">
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="wrap">
        <div className="page-head">
          <p className="eyebrow">Checkout</p>
          <h1>Nothing to check out</h1>
          <p>Your cart is empty.</p>
        </div>
        <div style={{ paddingBottom: 56 }}>
          <Link href="/shop" className="btn btn-primary">
            Go to the shop →
          </Link>
        </div>
      </div>
    );
  }

  const valid = name.trim().length > 1 && phone.trim().length >= 9 && address.trim().length > 3;

  const placeOrder = () => {
    const orders = loadOrders();
    const order: Order = {
      id: nextOrderId(orders),
      customer: name.trim(),
      phone: phone.trim(),
      city,
      items: lines.map((l) => ({ id: l.id, name: l.product.name, qty: l.qty, price: l.product.price })),
      total,
      payment,
      status: 'New',
      date: new Date().toISOString().slice(0, 10),
    };
    saveOrders([order, ...orders]);
    clear();
    setPlaced(order);
  };

  return (
    <div className="wrap">
      <div className="page-head">
        <p className="eyebrow">Checkout</p>
        <h1>Delivery &amp; payment</h1>
        <p>Demo checkout — no real payment is taken.</p>
      </div>
      <div style={{ padding: '24px 0 56px' }}>
        <div className="two-col" style={{ alignItems: 'start' }}>
          <div className="card" style={{ padding: 22 }}>
            <div className="form-grid">
              <div className="form-field">
                <label>Full name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ama Serwaa" />
              </div>
              <div className="form-field">
                <label>Phone / WhatsApp</label>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="e.g. 024 000 0000" />
              </div>
              <div className="form-field">
                <label>Town / city</label>
                <select value={city} onChange={(e) => setCity(e.target.value)}>
                  {CITIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <label>Delivery address</label>
                <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="House no, street, area" />
              </div>
            </div>
            <div style={{ marginTop: 18 }}>
              <label style={{ fontSize: 12, fontWeight: 700, display: 'block', marginBottom: 8 }}>
                Payment method (demo — no money moves)
              </label>
              <div className="pay-options">
                {PAYMENTS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    className={`pay-opt${payment === p ? ' on' : ''}`}
                    onClick={() => setPayment(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <button className="btn btn-primary btn-block" style={{ marginTop: 20 }} disabled={!valid} onClick={placeOrder}>
              Place demo order — {fmt(total)}
            </button>
            {!valid && <p className="muted small" style={{ marginTop: 10 }}>Fill in your name, phone and address to place the order.</p>}
          </div>
          <div className="card" style={{ padding: 22 }}>
            <h2 style={{ margin: '0 0 14px', fontSize: 18 }}>Order summary</h2>
            {lines.map((l) => (
              <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 8 }}>
                <span>
                  {l.product.short} × {l.qty}
                </span>
                <strong>{l.product.price !== null ? fmt(l.product.price * l.qty) : 'POE'}</strong>
              </div>
            ))}
            <div style={{ borderTop: '1px solid var(--line)', paddingTop: 12, marginTop: 12, display: 'flex', justifyContent: 'space-between', fontWeight: 800 }}>
              <span>Total</span>
              <span>{fmt(total)}</span>
            </div>
            <p className="muted small" style={{ marginTop: 14 }}>
              Delivery is calculated at checkout in the live store. This demo
              shows the product total only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
