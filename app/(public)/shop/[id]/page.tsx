import Link from 'next/link';
import { notFound } from 'next/navigation';
import MeterArt from '@/components/MeterArt';
import ProductCard from '@/components/ProductCard';
import AddToCart from './AddToCart';
import { PHOTOS } from '@/lib/images';
import { PRODUCTS, productById, fmt } from '@/lib/data';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = productById(id);
  if (!product) notFound();
  const related = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3);
  const others = related.length > 0 ? related : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);
  const photo = product.photo ? PHOTOS[product.photo] : null;
  const boxPhoto = product.boxPhoto ? PHOTOS[product.boxPhoto] : null;

  return (
    <div className="wrap">
      <div className="detail-grid">
        <div>
          <div className="detail-art">
            <div className="art-wrap">
              {photo ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo} alt={`Real photo — ${product.name}`} className="detail-photo" />
                </>
              ) : (
                <MeterArt accent={product.accent} big label={product.category === 'Test strips' ? '50' : '5.8'} unit={product.category === 'Test strips' ? 'strips' : 'mmol/L'} />
              )}
            </div>
            <p className="note">
              {photo
                ? 'Real product photo — from the official VivaChek UK distributor.'
                : 'Illustration of a glucose meter — not a product photo.'}
            </p>
          </div>
        </div>
        <div className="detail-info">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="muted">{product.blurb}</p>
          <div className="detail-price">
            {product.price !== null ? (
              <>
                <strong>{fmt(product.price)}</strong>
                {product.compareAt && <s>{fmt(product.compareAt)}</s>}
              </>
            ) : (
              <strong className="poe">Price on enquiry</strong>
            )}
          </div>
          <AddToCart product={product} />
          <div className="source-note">
            <strong>Price source:</strong> {product.source}
          </div>
          <h3>What it does</h3>
          <ul className="detail-list">
            {product.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <h3>What&apos;s in the box</h3>
          {boxPhoto && (
            <figure className="box-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={boxPhoto} alt={`Real photo — ${product.name} retail box`} />
              <figcaption>Real photo — the retail box. Photo: official VivaChek UK distributor.</figcaption>
            </figure>
          )}
          <ul className="detail-list">
            {product.inBox.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </div>

      <section style={{ paddingBottom: 56 }}>
        <div className="two-col">
          <div>
            <h2>How to use it</h2>
            <ol className="detail-list">
              {product.howTo.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
            <Link href="/how-to-use" className="btn btn-outline">
              Full testing guide →
            </Link>
          </div>
          <div>
            <h2>Questions</h2>
            <div className="faq-list">
              {product.faqs.map((f) => (
                <details className="faq-item" key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingBottom: 56 }}>
        <p className="eyebrow">You may also need</p>
        <h2>Complete your kit</h2>
        <div className="product-grid" style={{ marginTop: 20 }}>
          {others.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
