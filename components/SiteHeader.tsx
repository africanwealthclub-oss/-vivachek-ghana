'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from './CartProvider';
import { LOGO_DATA_URI } from '@/lib/logo';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/how-to-use', label: 'How to use' },
  { href: '/tips', label: 'Care tips' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const { count } = useCart();
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link href="/" className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO_DATA_URI} alt="VivaChek" />
          <span className="brand-name">
            VivaChek Ghana<small>Blood glucose monitors</small>
          </span>
        </Link>
        <nav className="primary-nav">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={pathname === l.href ? 'nav-active' : ''}>
              {l.label}
            </Link>
          ))}
          <Link href="/cart" className="nav-cart">
            Cart {count > 0 && <span className="cart-count">{count}</span>}
          </Link>
        </nav>
      </div>
    </header>
  );
}
