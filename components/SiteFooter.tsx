import Link from 'next/link';
import { LOGO_DATA_URI } from '@/lib/logo';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO_DATA_URI} alt="VivaChek" />
          <p>
            VivaChek blood glucose monitors, test strips and lancets — for home
            testing across Ghana. Demo store: all content is sample.
          </p>
        </div>
        <div className="footer-col">
          <h3>Shop</h3>
          <Link href="/shop">All products</Link>
          <Link href="/shop/ino-meter">Ino Meter</Link>
          <Link href="/shop/eco-meter">Eco Meter</Link>
          <Link href="/shop/ino-strips-50">Test strips</Link>
          <Link href="/shop/lancets-100">Lancets</Link>
        </div>
        <div className="footer-col">
          <h3>Help</h3>
          <Link href="/how-to-use">How to test</Link>
          <Link href="/tips">Care tips</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/about">About VivaChek</Link>
          <Link href="/about">Warranty &amp; returns</Link>
          <Link href="/contact">Contact us</Link>
        </div>
        <div className="footer-col">
          <h3>Delivery &amp; payment</h3>
          <Link href="/delivery">Delivery &amp; payment info</Link>
          <span>Nationwide delivery across Ghana</span>
          <span>MTN Mobile Money &amp; Telecel Cash</span>
          <span>Card &amp; cash on delivery</span>
          <span>Demo checkout — no real payment</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 VivaChek Ghana — demo store. All content is sample.</span>
        <span>Built as a preview by Nosyra Digital</span>
      </div>
    </footer>
  );
}
