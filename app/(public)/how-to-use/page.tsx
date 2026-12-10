import Link from 'next/link';
import { PHOTOS } from '@/lib/images';

const STEPS = [
  {
    n: 1,
    title: 'Wash and dry your hands',
    text: 'Wash with soap and warm water, then dry completely. Food or lotion on your fingers can change the reading.',
  },
  {
    n: 2,
    title: 'Insert a test strip',
    text: 'Take one VivaChek strip and push it into the meter. The meter switches on and asks for blood.',
  },
  {
    n: 3,
    title: 'Prick the side of your fingertip',
    text: 'Use the lancing device on the side of a fingertip — it hurts less there than on the pad. Use a fresh lancet every time.',
  },
  {
    n: 4,
    title: 'Touch the blood drop to the strip',
    text: 'Hold the edge of the strip to the blood drop. The strip pulls in a tiny amount — about 0.5 microlitres.',
  },
  {
    n: 5,
    title: 'Read your result in 5 seconds',
    text: 'Your blood sugar appears on the screen. Write it down or let the meter store it — Ino meters remember 900 results.',
  },
];

export default function HowToUse() {
  return (
    <div className="wrap">
      <div className="page-head">
        <p className="eyebrow">How to use</p>
        <h1>Testing your blood sugar in 5 steps</h1>
        <p>
          A simple routine you can do at home, at work or on the go. Always
          follow the instructions in your meter&apos;s user manual.
        </p>
      </div>
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="steps" style={{ gridTemplateColumns: 'repeat(5,1fr)' }}>
          {STEPS.map((s) => (
            <div className="card step" key={s.n}>
              <span className="n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="two-col" style={{ alignItems: 'start' }}>
          <figure className="photo-frame" style={{ margin: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={PHOTOS['testing']} alt="Testing blood sugar at home with a VivaChek Ino meter" />
            <figcaption>Real photo — testing with a VivaChek Ino meter, strips and lancing device. Photo: official VivaChek UK distributor.</figcaption>
          </figure>
          <div>
            <h2>Good habits for accurate results</h2>
            <ul className="check-list">
              <li>Always use a fresh lancet — never reuse one.</li>
              <li>Match the strip to your meter: Ino strips for the Ino meter.</li>
              <li>Check expiry dates on strips before testing.</li>
              <li>Store strips in a cool, dry place in their container.</li>
              <li>Test at the times your doctor or nurse advises.</li>
              <li>Keep a record of your results to show at appointments.</li>
            </ul>
            <div className="callout" style={{ marginTop: 20 }}>
              <strong>Important:</strong> A glucose meter helps you monitor
              your blood sugar — it does not diagnose or treat diabetes. If
              your readings are often very high or very low, or you feel
              unwell, speak to a doctor or pharmacist promptly.
            </div>
            <div style={{ marginTop: 20 }}>
              <h2>Ready to start?</h2>
              <p className="muted">
                The Ino starter kit has everything for your first tests —
                meter, 10 strips, 10 lancets and a lancing device.
              </p>
              <Link href="/shop/ino-meter" className="btn btn-primary">
                Get the Ino starter kit — GH₵250
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
