'use client';

import { useState } from 'react';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import CompareTable from '@/components/CompareTable';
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

      <section className="section" style={{ paddingTop: 0 }}>
        <p className="eyebrow">Compare</p>
        <h2>Which meter is right for you?</h2>
        <p className="lede">
          All four meters test in seconds and need no coding. The difference is
          memory, strips in the box, Bluetooth and voice guidance.
        </p>
        <CompareTable />
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <p className="eyebrow">What&apos;s in the box</p>
        <h2>Everything included, item by item</h2>
        <p className="lede">
          Every starter kit comes ready to test — meter, strips, lancets and
          lancing device. Full details are on each product page.
        </p>
        <div className="box-grid">
          {PRODUCTS.map((p) => (
            <div className="card box-card" key={p.id}>
              <h3>
                <Link href={`/shop/${p.id}`}>{p.short}</Link>
              </h3>
              <ul className="check-list">
                {p.inBox.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0, paddingBottom: 56 }}>
        <div className="callout">
          <strong>Delivery &amp; payment:</strong> we deliver anywhere in
          Ghana. Pay with MTN Mobile Money, Telecel Cash, card or cash on
          delivery. <Link href="/delivery">See delivery &amp; payment →</Link>
        </div>
      </section>
    </div>
  );
}
