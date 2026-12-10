'use client';

import { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { PRODUCTS } from '@/lib/data';

const CATS = ['All', 'Meters', 'Test strips', 'Lancets', 'Kits'] as const;

export default function ShopPage() {
  const [cat, setCat] = useState<(typeof CATS)[number]>('All');
  const list = cat === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat);
  return (
    <div className="wrap">
      <div className="page-head">
        <p className="eyebrow">Shop</p>
        <h1>Meters, strips &amp; lancets</h1>
        <p>
          Real VivaChek products for home glucose testing. Sample prices are
          real Ghana retail prices found in December 2026; where no Ghana
          price could be verified the item is marked “Price on enquiry”.
        </p>
      </div>
      <div className="shop-tools">
        {CATS.map((c) => (
          <button key={c} className={`chip${cat === c ? ' on' : ''}`} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="product-grid" style={{ paddingBottom: 56 }}>
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      {list.length === 0 && <p className="muted">No products in this category yet.</p>}
    </div>
  );
}
