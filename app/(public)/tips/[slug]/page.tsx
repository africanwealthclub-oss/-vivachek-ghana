import Link from 'next/link';
import { notFound } from 'next/navigation';
import { TIP_POSTS, tipBySlug } from '@/lib/data';

export function generateStaticParams() {
  return TIP_POSTS.map((t) => ({ slug: t.slug }));
}

export default async function TipPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tip = tipBySlug(slug);
  if (!tip) notFound();
  const others = TIP_POSTS.filter((t) => t.slug !== tip.slug);

  return (
    <div className="wrap">
      <div className="page-head">
        <p className="eyebrow">
          <Link href="/tips">Care tips</Link> · {tip.date} · {tip.readMinutes} min read
        </p>
        <h1>{tip.title}</h1>
        <p>{tip.excerpt}</p>
      </div>

      <article className="article">
        {tip.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>
        ))}
        <div className="callout">
          <strong>Remember:</strong> this is general information, not medical
          advice. Follow your doctor&apos;s or nurse&apos;s guidance on when
          and how often to test, and speak to a health professional promptly
          if your readings are often very high or very low, or you feel unwell.
        </div>
      </article>

      <section className="section" style={{ paddingBottom: 56 }}>
        <p className="eyebrow">More care tips</p>
        <h2>Keep reading</h2>
        <div className="tips-grid" style={{ marginTop: 20 }}>
          {others.map((t) => (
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
        <div style={{ marginTop: 24 }}>
          <Link href="/tips" className="btn btn-outline">
            All care tips →
          </Link>{' '}
          <Link href="/shop" className="btn btn-primary">
            Shop meters &amp; strips
          </Link>
        </div>
      </section>
    </div>
  );
}
