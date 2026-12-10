import Link from 'next/link';
import MeterArt from '@/components/MeterArt';
import ProductCard from '@/components/ProductCard';
import { PHOTOS } from '@/lib/images';
import { PRODUCTS } from '@/lib/data';

export default function Home() {
  const featured = PRODUCTS.slice(0, 3);
  return (
    <>
      <section className="hero">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">VivaChek Ghana — home diabetes care</p>
            <h1>
              Check your blood sugar at home, <em>in 5 seconds.</em>
            </h1>
            <p className="lede">
              VivaChek meters, test strips and lancets — accurate, simple and
              affordable. Order online and we deliver anywhere in Ghana.
            </p>
            <div className="hero-cta">
              <Link href="/shop" className="btn btn-primary">
                Shop meters &amp; strips
              </Link>
              <Link href="/how-to-use" className="btn btn-outline">
                How to test
              </Link>
            </div>
            <div className="hero-points">
              <span>Pay with MoMo or card</span>
              <span>Nationwide delivery</span>
              <span>From GH₵230</span>
            </div>
          </div>
          <figure className="hero-art">
            <div className="art">
              <MeterArt big label="5.8" unit="mmol/L" />
            </div>
            <figcaption>
              <strong>VivaChek Ino Meter</strong>
              Sample price GH₵250 — starter kit with 10 strips &amp; lancets
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="trust-strip">
        <div className="trust-item">
          <span className="ic">✓</span>
          <div>
            <strong>FDA-cleared meters</strong>
            <span>VivaChek meters are cleared by the US FDA.</span>
          </div>
        </div>
        <div className="trust-item">
          <span className="ic">5s</span>
          <div>
            <strong>Result in 5 seconds</strong>
            <span>From a tiny 0.5 µL blood sample.</span>
          </div>
        </div>
        <div className="trust-item">
          <span className="ic">₵</span>
          <div>
            <strong>Pay your way</strong>
            <span>MTN MoMo, Telecel Cash, card or cash on delivery.</span>
          </div>
        </div>
        <div className="trust-item">
          <span className="ic">⌂</span>
          <div>
            <strong>Delivered to your door</strong>
            <span>Accra, Kumasi, Tema, Takoradi and beyond.</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">Featured products</p>
          <h2>Start testing at home today</h2>
          <p className="lede">
            Everything you need for home glucose monitoring — meters, strips
            and lancets, with clear prices and fast delivery.
          </p>
          <div className="product-grid">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div style={{ marginTop: 24 }}>
            <Link href="/shop" className="btn btn-outline">
              View all products →
            </Link>{' '}
            <Link href="/shop" className="btn btn-outline">
              Compare meters →
            </Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#fff', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="two-col" style={{ alignItems: 'center' }}>
            <div>
              <p className="eyebrow">Why test at home</p>
              <h2>Know your numbers, day by day</h2>
              <p className="muted">
                A clinic visit gives one reading. Testing at home shows the
                pattern — how food, exercise and medicine move your blood
                sugar through the day.
              </p>
              <ul className="check-list">
                <li>See how meals affect your readings</li>
                <li>Spot highs and lows before they become a problem</li>
                <li>Take real notes to your doctor, not guesses</li>
                <li>Test at home, at work or on the go — in 5 seconds</li>
              </ul>
              <p className="small muted" style={{ marginTop: 16 }}>
                General information only — not medical advice. Always follow
                your doctor&apos;s or nurse&apos;s guidance on when and how
                often to test.
              </p>
              <div style={{ marginTop: 20 }}>
                <Link href="/tips" className="btn btn-primary">
                  Read our care tips →
                </Link>
              </div>
            </div>
            <figure className="photo-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={PHOTOS['testing']} alt="Testing blood sugar at home with a VivaChek Ino meter" />
              <figcaption>Real photo — testing with a VivaChek Ino meter. Photo: official VivaChek UK distributor.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#fff', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap">
          <p className="eyebrow">How it works</p>
          <h2>From order to first test in 3 steps</h2>
          <div className="steps" style={{ marginTop: 28 }}>
            <div className="card step">
              <span className="n">1</span>
              <h3>Choose your meter</h3>
              <p>Pick the Ino or Eco meter — or a full kit with 100 strips and lancets.</p>
            </div>
            <div className="card step">
              <span className="n">2</span>
              <h3>Order &amp; pay</h3>
              <p>Pay with Mobile Money, card or cash on delivery. Demo checkout — no real payment.</p>
            </div>
            <div className="card step">
              <span className="n">3</span>
              <h3>We deliver</h3>
              <p>Your order arrives at your door, anywhere in Ghana.</p>
            </div>
            <div className="card step">
              <span className="n">4</span>
              <h3>Test in 5 seconds</h3>
              <p>Insert a strip, prick your fingertip, read your result. See the full guide.</p>
            </div>
          </div>
          <div style={{ marginTop: 24 }}>
            <Link href="/how-to-use" className="btn btn-primary">
              Read the testing guide
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="two-col">
            <div>
              <p className="eyebrow">Why VivaChek</p>
              <h2>Trusted by millions worldwide</h2>
              <p className="muted">
                VivaChek blood glucose meters are used by millions of people
                with diabetes around the world. The meters are accurate,
                reliable and easy to use — and VivaChek Solutions already
                supplies hospitals across Ghana.
              </p>
              <ul className="check-list">
                <li>Accurate results with GDH-FAD enzyme technology</li>
                <li>Wide 20–70% haematocrit range on Ino models</li>
                <li>500–1,000 results stored with date and time</li>
                <li>No coding on Ino and Eco meters</li>
              </ul>
            </div>
            <div>
              <p className="eyebrow">Questions</p>
              <h2>Before you buy</h2>
              <div className="faq-list">
                <details className="faq-item">
                  <summary>Which meter should I buy first?</summary>
                  <p>
                    The Ino meter is the most popular starter choice. The Eco
                    meter is the most affordable. If you test every day, the
                    Smart Bluetooth kit with 100 strips is the best value.
                  </p>
                </details>
                <details className="faq-item">
                  <summary>Do the strips work with any meter?</summary>
                  <p>
                    No. Each VivaChek meter uses its own strips — Ino strips
                    for the Ino meter, Eco strips for the Eco meter. Always
                    match the strip to your meter.
                  </p>
                </details>
                <details className="faq-item">
                  <summary>How do I pay?</summary>
                  <p>
                    MTN Mobile Money, Telecel Cash, card or cash on delivery.
                    This demo checkout takes no real payment.
                  </p>
                </details>
              </div>
              <div style={{ marginTop: 16 }}>
                <Link href="/faq" className="enquire-link">
                  See all questions →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
