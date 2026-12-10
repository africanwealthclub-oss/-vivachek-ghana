'use client';

import Link from 'next/link';
import { useCart } from './CartProvider';
import MeterArt from './MeterArt';
import { PHOTOS } from '@/lib/images';
import { fmt, type Product } from '@/lib/data';

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const photo = product.photo ? PHOTOS[product.photo] : null;
  return (
    <article className="product-card">
      <Link href={`/shop/${product.id}`} className="product-art" aria-label={product.name}>
        {photo ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo} alt={`Real photo — ${product.name}`} className="product-photo" />
            <span className="photo-tag">Real product photo</span>
          </>
        ) : (
          <MeterArt accent={product.accent} label={product.category === 'Test strips' ? '50' : '5.8'} unit={product.category === 'Test strips' ? 'strips' : 'mmol/L'} />
        )}
        {product.badge && <span className="product-badge">{product.badge}</span>}
      </Link>
      <div className="product-body">
        <span className="product-cat">{product.category}</span>
        <h3>
          <Link href={`/shop/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="product-blurb">{product.blurb}</p>
        <div className="product-foot">
          <div className="product-price">
            {product.price !== null ? (
              <>
                <strong>{fmt(product.price)}</strong>
                {product.compareAt && <s>{fmt(product.compareAt)}</s>}
              </>
            ) : (
              <strong className="poe">Price on enquiry</strong>
            )}
          </div>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => add(product.id)}
            disabled={product.price === null}
            title={product.price === null ? 'Ask us for the price first' : 'Add to cart'}
          >
            {product.price === null ? 'Enquire' : 'Add to cart'}
          </button>
        </div>
        {product.price === null && (
          <Link href="/contact" className="enquire-link">
            Ask for the price →
          </Link>
        )}
      </div>
    </article>
  );
}
