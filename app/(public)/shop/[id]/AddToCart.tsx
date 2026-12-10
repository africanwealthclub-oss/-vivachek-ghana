'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/components/CartProvider';
import type { Product } from '@/lib/data';

export default function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (product.price === null) {
    return (
      <div className="qty-row">
        <Link href="/contact" className="btn btn-primary">
          Ask for the price
        </Link>
        <span className="muted small">
          We confirm the price for this item before you order.
        </span>
      </div>
    );
  }

  return (
    <div className="qty-row">
      <div className="qty">
        <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity">−</button>
        <span>{qty}</span>
        <button onClick={() => setQty(qty + 1)} aria-label="Increase quantity">+</button>
      </div>
      <button
        className="btn btn-primary"
        onClick={() => {
          add(product.id, qty);
          setAdded(true);
          setTimeout(() => setAdded(false), 2500);
        }}
      >
        {added ? '✓ Added to cart' : 'Add to cart'}
      </button>
      <Link href="/cart" className="btn btn-outline">
        View cart
      </Link>
    </div>
  );
}
