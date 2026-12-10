import Link from 'next/link';

export default function DeliveryPage() {
  return (
    <div className="wrap">
      <div className="page-head">
        <p className="eyebrow">Delivery &amp; payment</p>
        <h1>Delivery anywhere in Ghana, pay your way</h1>
        <p>
          Order online and your meter, strips or lancets arrive at your door.
          Sample delivery details below — confirmed with the real store before
          launch. Demo checkout takes no real payment.
        </p>
      </div>

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="two-col">
          <div>
            <h2>Where we deliver</h2>
            <p className="muted">
              We deliver to Accra, Kumasi, Tema, Takoradi and towns across
              Ghana. If your town is not listed at checkout, contact us and we
              will arrange it.
            </p>
            <ul className="check-list">
              <li>Accra &amp; Tema — sample time 1–2 working days</li>
              <li>Kumasi, Takoradi &amp; Cape Coast — sample time 2–3 working days</li>
              <li>Other towns — sample time 2–4 working days</li>
              <li>Delivery fee shown at checkout before you pay</li>
            </ul>
            <p className="small muted">
              Delivery times above are samples shown in this demo. Real times
              and fees are confirmed when the store goes live.
            </p>
          </div>
          <div>
            <h2>How to pay</h2>
            <p className="muted">
              Choose the payment method that suits you at checkout:
            </p>
            <ul className="check-list">
              <li>MTN Mobile Money</li>
              <li>Telecel Cash</li>
              <li>Visa / Mastercard</li>
              <li>Cash on delivery — pay when your order arrives</li>
            </ul>
            <div className="callout" style={{ marginTop: 16 }}>
              <strong>Demo checkout:</strong> this demo store takes no real
              payment and delivers no real orders. Payment is simulated so you
              can see how checkout works.
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0, paddingBottom: 56 }}>
        <h2>After you order</h2>
        <div className="steps">
          <div className="card step">
            <span className="n">1</span>
            <h3>Order confirmed</h3>
            <p>You get an order number and confirmation straight away.</p>
          </div>
          <div className="card step">
            <span className="n">2</span>
            <h3>We pack &amp; send</h3>
            <p>Your order is packed and handed to the courier.</p>
          </div>
          <div className="card step">
            <span className="n">3</span>
            <h3>Delivered</h3>
            <p>Your meter arrives at your door. Start testing the same day.</p>
          </div>
          <div className="card step">
            <span className="n">4</span>
            <h3>Need help?</h3>
            <p>Questions about your order? Contact us and we will help.</p>
          </div>
        </div>
        <div style={{ marginTop: 24 }}>
          <Link href="/shop" className="btn btn-primary">
            Shop meters &amp; strips →
          </Link>{' '}
          <Link href="/contact" className="btn btn-outline">
            Contact us
          </Link>
        </div>
      </section>
    </div>
  );
}
