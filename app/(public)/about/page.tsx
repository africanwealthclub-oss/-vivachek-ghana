import Link from 'next/link';

export default function About() {
  return (
    <div className="wrap">
      <div className="page-head">
        <p className="eyebrow">About</p>
        <h1>VivaChek in Ghana</h1>
        <p>
          VivaChek blood glucose monitoring systems are made by VivaChek
          Biotech and used by millions of people with diabetes worldwide.
          VivaChek Solutions supplies hospitals across Ghana — and now brings
          the same meters to homes.
        </p>
      </div>
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="two-col">
          <div>
            <h2>Why people choose VivaChek</h2>
            <ul className="check-list">
              <li>Accurate results — GDH-FAD enzyme technology avoids common interferences.</li>
              <li>Fast — results in about 5 seconds.</li>
              <li>Gentle — only a tiny 0.5 µL blood sample.</li>
              <li>Simple — no coding on Ino and Eco meters.</li>
              <li>Memory — 500 to 1,000 results stored with date and time.</li>
              <li>Cleared by the US FDA across six meter models.</li>
            </ul>
            <p className="muted small" style={{ marginTop: 16 }}>
              Product facts are from VivaChek Biotech (vivachek.com). Demo
              content is sample — VivaChek Solutions to confirm final wording.
            </p>
          </div>
          <div>
            <h2>Our promise to you</h2>
            <div className="card" style={{ padding: 22 }}>
              <h3 style={{ margin: '0 0 8px' }}>Genuine products</h3>
              <p className="muted" style={{ fontSize: 14 }}>
                Every meter, strip and lancet we sell is a genuine VivaChek
                product, supplied through VivaChek Solutions&apos; hospital
                channel.
              </p>
              <h3 style={{ margin: '16px 0 8px' }}>Nationwide delivery</h3>
              <p className="muted" style={{ fontSize: 14 }}>
                We deliver to Accra, Kumasi, Tema, Takoradi and towns across
                Ghana.
              </p>
              <h3 style={{ margin: '16px 0 8px' }}>Help when you need it</h3>
              <p className="muted" style={{ fontSize: 14 }}>
                Questions about your meter or strips? Send us a message and
                we will help.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <h2>Warranty &amp; returns — sample terms</h2>
        <p className="muted" style={{ maxWidth: 720 }}>
          The terms below are <strong>sample terms for this demo</strong> and
          must be confirmed by VivaChek Solutions before launch.
        </p>
        <div className="two-col">
          <div className="card" style={{ padding: 22 }}>
            <h3 style={{ marginTop: 0 }}>Warranty (sample)</h3>
            <p className="muted" style={{ fontSize: 14 }}>
              Meters carry a manufacturer warranty against faults. If your
              meter stops working through no fault of yours, contact us with
              your order number and we will arrange a replacement or repair.
            </p>
          </div>
          <div className="card" style={{ padding: 22 }}>
            <h3 style={{ marginTop: 0 }}>Returns (sample)</h3>
            <p className="muted" style={{ fontSize: 14 }}>
              Unopened items can be returned within 7 days of delivery. For
              health and safety reasons, opened test strips and lancets cannot
              be returned. Faulty items are replaced.
            </p>
          </div>
        </div>
        <div style={{ marginTop: 24 }}>
          <Link href="/shop" className="btn btn-primary">
            Shop VivaChek products
          </Link>
        </div>
      </section>
    </div>
  );
}
