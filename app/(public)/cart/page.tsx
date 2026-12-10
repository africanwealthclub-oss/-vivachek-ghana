'use client';

import Link from 'next/link';
import { useCart } from '@/components/CartProvider';
import { PRODUCTS, fmt } from '@/lib/data';

export default function CartPage() {
  const { items, setQty, remove, clear } = useCart();
  const lines = items
    .map((i) => ({ ...i, product: PRODUCTS.find((p) => p.id === i.id)! }))
    .filter((l) => l.product);
  const total = lines.reduce((s, l) => s + (l.product.price ?? 0) * l.qty, 0);

  if (lines.length === 0) {
    return (
      <div className="wrap">
        <div className="page-head">
          <p className="eyebrow">Cart</p>
          <h1>Your cart is empty</h1>
          <p>Browse the shop and add a meter, strips or lancets.</p>
        </div>
        <div style={{ paddingBottom: 56 }}>
          <Link href="/shop" className="btn btn-primary">
            Go to the shop →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap">
      <div className="page-head">
        <p className="eyebrow">Cart</p>
        <h1>Your cart</h1>
        <p>Review your items, then check out. Demo checkout — no real payment.</p>
      </div>
      <div style={{ padding: '24px 0 56px' }}>
        <div className="cart-wrap">
          <table className="cart-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Subtotal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {lines.map((l) => (
              <tr key={l.id}>
                <td>
                  <Link href={`/shop/${l.id}`} style={{ fontWeight: 700 }}>
                    {l.product.name}
                  </Link>
                </td>
                <td>{l.product.price !== null ? fmt(l.product.price) : 'Price on enquiry'}</td>
                <td>
                  <div className="qty">
                    <button onClick={() => setQty(l.id, l.qty - 1)} aria-label="Decrease">−</button>
                    <span>{l.qty}</span>
                    <button onClick={() => setQty(l.id, l.qty + 1)} aria-label="Increase">+</button>
                  </div>
                </td>
                <td>{l.product.price !== null ? fmt(l.product.price * l.qty) : '—'}</td>
                <td>
                  <button className="btn btn-outline btn-sm" onClick={() => remove(l.id)}>
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
        <div className="cart-summary">
          <div className="row">
            <span>Subtotal</span>
            <strong>{fmt(total)}</strong>
          </div>
          <div className="row">
            <span>Delivery</span>
            <strong>Calculated at checkout</strong>
          </div>
          <div className="row total">
            <span>Total</span>
            <strong>{fmt(total)}</strong>
          </div>
          <Link href="/checkout" className="btn btn-primary btn-block" style={{ marginTop: 12 }}>
            Proceed to checkout →
          </Link>
          <button className="btn btn-outline btn-block" style={{ marginTop: 10 }} onClick={clear}>
            Clear cart
          </button>
        </div>
      </div>
    </div>
  );
}
