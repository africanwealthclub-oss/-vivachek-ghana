import Link from 'next/link';
import { TIP_POSTS } from '@/lib/data';

export default function TipsPage() {
  return (
    <div className="wrap">
      <div className="page-head">
        <p className="eyebrow">Care tips</p>
        <h1>Diabetes care tips</h1>
        <p>
          Simple, practical advice for home testing — storing strips, building
          a routine, and getting more from your readings. General information
          only, not medical advice.
        </p>
      </div>

      <section className="section" style={{ paddingTop: 24, paddingBottom: 56 }}>
        <div className="tips-grid">
          {TIP_POSTS.map((t) => (
            <article className="card tip-card" key={t.slug}>
              <p className="tip-meta">
                {t.date} · {t.readMinutes} min read
              </p>
              <h2>
                <Link href={`/tips/${t.slug}`}>{t.title}</Link>
              </h2>
              <p className="muted">{t.excerpt}</p>
              <Link href={`/tips/${t.slug}`} className="enquire-link">
                Read the tip →
              </Link>
            </article>
          ))}
        </div>
        <div className="callout" style={{ marginTop: 32 }}>
          <strong>Important:</strong> these tips are general information, not
          medical advice. Always follow your doctor&apos;s or nurse&apos;s
          guidance, and speak to a health professional promptly if your
          readings are often very high or very low, or you feel unwell.
        </div>
      </section>
    </div>
  );
}
