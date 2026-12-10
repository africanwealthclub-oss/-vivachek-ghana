import Link from 'next/link';
import { PRODUCTS } from '@/lib/data';

const GENERAL_FAQS = [
  {
    q: 'Which meter should I buy first?',
    a: 'The Ino meter is the most popular starter choice. The Eco meter is the most affordable. If you test every day, the Smart Bluetooth kit with 100 strips is the best value.',
  },
  {
    q: 'Do the strips work with any meter?',
    a: 'No. Each VivaChek meter uses its own strips — Ino strips for the Ino meter, Eco strips for the Eco meter. Always match the strip to your meter.',
  },
  {
    q: 'How do I pay?',
    a: 'MTN Mobile Money, Telecel Cash, card or cash on delivery. This demo checkout takes no real payment.',
  },
  {
    q: 'Where do you deliver, and how long does it take?',
    a: 'We deliver anywhere in Ghana — Accra and Tema in about 1–2 working days, Kumasi, Takoradi and Cape Coast in about 2–3, other towns in about 2–4. Those are sample times shown in this demo; real times are confirmed at launch.',
  },
  {
    q: 'Can I pay cash on delivery?',
    a: 'Yes. Choose cash on delivery at checkout and pay when your order arrives.',
  },
  {
    q: 'How do I test my blood sugar?',
    a: 'Wash and dry your hands, insert a strip, prick the side of your fingertip with a fresh lancet, touch the blood drop to the strip, and read your result in about 5 seconds. See the full guide on the How to use page.',
  },
  {
    q: 'How should I store test strips?',
    a: 'In a cool, dry place, in their original container, away from heat and moisture. Check the expiry date before use and close the container straight after taking a strip out.',
  },
  {
    q: 'What if my meter is faulty?',
    a: 'Contact us through the contact page with your order number and a description of the problem. We will arrange a repair or replacement under the manufacturer’s warranty.',
  },
  {
    q: 'Do you sell to pharmacies and clinics?',
    a: 'Yes — contact us for bulk orders and supply to pharmacies, clinics and hospitals.',
  },
  {
    q: 'Are the prices on this site real?',
    a: 'The meter and kit prices are sample Ghana retail prices we found in December 2026. Where no Ghana price could be verified, the item is marked “Price on enquiry”. Confirm real prices before launch.',
  },
];

export default function FaqPage() {
  return (
    <div className="wrap">
      <div className="page-head">
        <p className="eyebrow">Help</p>
        <h1>Frequently asked questions</h1>
        <p>
          Meters, strips, delivery, payment and testing — the questions
          customers ask most. Still stuck?{' '}
          <Link href="/contact">Contact us →</Link>
        </p>
      </div>

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="faq-list">
          {GENERAL_FAQS.map((f) => (
            <details className="faq-item" key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0, paddingBottom: 56 }}>
        <p className="eyebrow">Questions about a product</p>
        <h2>Every product has its own answers</h2>
        <p className="lede">
          Each product page lists what is in the box, how to use it, and the
          questions buyers ask about that exact model.
        </p>
        <div className="product-grid">
          {PRODUCTS.slice(0, 3).map((p) => (
            <div className="card box-card" key={p.id}>
              <h3>
                <Link href={`/shop/${p.id}`}>{p.short}</Link>
              </h3>
              <p className="muted small">{p.blurb}</p>
              <Link href={`/shop/${p.id}`} className="enquire-link">
                View product &amp; questions →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
