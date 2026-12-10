'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { LOGO_DATA_URI } from '@/lib/logo';
import { PRODUCTS, fmt, type Order, type Enquiry } from '@/lib/data';
import { loadOrders, saveOrders, loadEnquiries, loadStock, saveStock } from '@/lib/store';

const DEMO_EMAIL = 'demo@vivachek.demo';
const DEMO_PASS = 'vivachek-demo';
const SESSION_KEY = 'vc-admin-session';

type Tab = 'overview' | 'orders' | 'products' | 'enquiries' | 'settings';

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'overview', label: 'Overview', icon: '▦' },
  { id: 'orders', label: 'Orders', icon: '▤' },
  { id: 'products', label: 'Products', icon: '▧' },
  { id: 'enquiries', label: 'Enquiries', icon: '✉' },
  { id: 'settings', label: 'Settings', icon: '⚙' },
];

// Mobile bottom tabs: the most-used sections + More for the rest.
const MOBILE_TABS: Tab[] = ['overview', 'orders', 'products', 'enquiries'];

const pillClass = (s: string) =>
  s === 'New' ? 'pill pill-new' : s === 'Processing' ? 'pill pill-processing' : 'pill pill-delivered';

export default function AdminPage() {
  const [ready, setReady] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState(DEMO_EMAIL);
  const [pass, setPass] = useState(DEMO_PASS);
  const [err, setErr] = useState('');
  const [tab, setTab] = useState<Tab>('overview');
  const [moreOpen, setMoreOpen] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [stock, setStock] = useState<Record<string, number>>({});

  useEffect(() => {
    setAuthed(localStorage.getItem(SESSION_KEY) === '1');
    setOrders(loadOrders());
    setEnquiries(loadEnquiries());
    setStock(loadStock());
    setReady(true);
  }, []);

  if (!ready) return null;

  if (!authed) {
    return (
      <div className="login-wrap">
        <div className="login-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO_DATA_URI} alt="VivaChek" />
          <h1>Admin sign in</h1>
          <p>Demo login for the VivaChek store admin. Demo only — replace with real authentication before launch.</p>
          <div className="form-field">
            <label>Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="form-field">
            <label>Password</label>
            <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} />
          </div>
          {err && <p style={{ color: 'var(--bad)', fontSize: 13 }}>{err}</p>}
          <button
            className="btn btn-primary btn-block"
            onClick={() => {
              if (email.trim() === DEMO_EMAIL && pass === DEMO_PASS) {
                localStorage.setItem(SESSION_KEY, '1');
                setAuthed(true);
              } else {
                setErr('Wrong email or password. Use the demo login below.');
              }
            }}
          >
            Sign in
          </button>
          <div className="login-hint">
            Demo login (pre-filled):<br />
            <strong>{DEMO_EMAIL}</strong> / <strong>vivachek-demo</strong>
          </div>
          <p style={{ marginTop: 14 }}>
            <Link href="/" style={{ fontSize: 13, fontWeight: 700 }}>
              ← Back to the store
            </Link>
          </p>
        </div>
      </div>
    );
  }

  const revenue = orders.reduce((s, o) => s + o.total, 0);
  const newCount = orders.filter((o) => o.status === 'New').length;
  const lowStock = PRODUCTS.filter((p) => (stock[p.id] ?? p.stock) <= 15).length;

  const setStatus = (id: string, status: Order['status']) => {
    const next = orders.map((o) => (o.id === id ? { ...o, status } : o));
    setOrders(next);
    saveOrders(next);
  };

  const setStockVal = (id: string, val: number) => {
    const next = { ...stock, [id]: Math.max(0, val) };
    setStock(next);
    saveStock(next);
  };

  return (
    <div className="admin-shell">
      <nav className="admin-rail" aria-label="Admin menu">
        <div className="rail-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO_DATA_URI} alt="VivaChek" />
          <span className="rail-word">
            <span className="rail-word-name">VivaChek</span>
            <span className="rail-word-sub">Ghana · Store admin</span>
          </span>
        </div>
        {TABS.map((t) => (
          <a
            key={t.id}
            href="#"
            title={t.label}
            className={`rail-item${tab === t.id ? ' on' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              setTab(t.id);
            }}
          >
            {t.icon}
            <span className="rail-label">{t.label}</span>
          </a>
        ))}
        <a href="/" title="View live site" className="rail-item" style={{ marginTop: 'auto' }}>
          ↗
          <span className="rail-label">View live site</span>
        </a>
        <a
          href="#"
          title="Sign out"
          className="rail-item"
          onClick={(e) => {
            e.preventDefault();
            localStorage.removeItem(SESSION_KEY);
            setAuthed(false);
          }}
        >
          ⎋
          <span className="rail-label">Sign out</span>
        </a>
        <div className="rail-foot">Demo admin · Sample data</div>
      </nav>
      <div className="admin-main">
        <div className="admin-head">
          <h1>
            {tab === 'overview' && 'Overview'}
            {tab === 'orders' && 'Orders'}
            {tab === 'products' && 'Products & inventory'}
            {tab === 'enquiries' && 'Customer enquiries'}
            {tab === 'settings' && 'Settings'}
          </h1>
          <span className="muted small">Demo admin — sample data, saved in this browser</span>
        </div>

        {tab === 'overview' && (
          <>
            <div className="admin-grid">
              <div className="stat">
                <div className="v">{fmt(revenue)}</div>
                <div className="l">Total demo revenue</div>
              </div>
              <div className="stat">
                <div className="v">{orders.length}</div>
                <div className="l">Orders ({newCount} new)</div>
              </div>
              <div className="stat">
                <div className="v">{PRODUCTS.length}</div>
                <div className="l">Products listed</div>
              </div>
              <div className="stat">
                <div className="v">{lowStock}</div>
                <div className="l">Low-stock products (≤15)</div>
              </div>
            </div>
            <div className="admin-card">
              <h2>Latest orders</h2>
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Customer</th>
                      <th>City</th>
                      <th>Total</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(0, 5).map((o) => (
                      <tr key={o.id}>
                        <td>{o.id}</td>
                        <td>{o.customer}</td>
                        <td>{o.city}</td>
                        <td>{fmt(o.total)}</td>
                        <td>
                          <span className={pillClass(o.status)}>{o.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="admin-card">
              <h2>Low stock</h2>
              {lowStock === 0 ? (
                <p className="muted">All products are well stocked.</p>
              ) : (
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14 }}>
                  {PRODUCTS.filter((p) => (stock[p.id] ?? p.stock) <= 15).map((p) => (
                    <li key={p.id}>
                      {p.name} — <strong>{stock[p.id] ?? p.stock} left</strong>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}

        {tab === 'orders' && (
          <div className="admin-card">
            <h2>All orders</h2>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order</th>
                    <th>Customer</th>
                    <th className="hide-sm">Phone</th>
                    <th>City</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th className="hide-sm">Payment</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td>{o.id}</td>
                      <td>{o.customer}</td>
                      <td className="hide-sm">{o.phone}</td>
                      <td>{o.city}</td>
                      <td>{o.items.map((i) => `${i.name} × ${i.qty}`).join('; ')}</td>
                      <td>{fmt(o.total)}</td>
                      <td className="hide-sm">{o.payment}</td>
                      <td>
                        <select
                          value={o.status}
                          onChange={(e) => setStatus(o.id, e.target.value as Order['status'])}
                          style={{ padding: '6px 8px', borderRadius: 6, border: '1px solid var(--line)' }}
                        >
                          <option>New</option>
                          <option>Processing</option>
                          <option>Delivered</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'products' && (
          <div className="admin-card">
            <h2>Products &amp; stock</h2>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                  </tr>
                </thead>
                <tbody>
                  {PRODUCTS.map((p) => (
                    <tr key={p.id}>
                      <td>{p.name}</td>
                      <td>{p.category}</td>
                      <td>{p.price !== null ? fmt(p.price) : 'Price on enquiry'}</td>
                      <td>
                        <input
                          type="number"
                          min={0}
                          value={stock[p.id] ?? p.stock}
                          onChange={(e) => setStockVal(p.id, parseInt(e.target.value || '0', 10))}
                          style={{ width: 80, padding: '6px 8px', borderRadius: 6, border: '1px solid var(--line)' }}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="muted small" style={{ marginTop: 12 }}>
              Stock edits save in this browser and show on the shop. Prices are
              edited in the code (lib/data.ts) — confirm real prices with
              VivaChek Solutions first.
            </p>
          </div>
        )}

        {tab === 'enquiries' && (
          <div className="admin-card">
            <h2>Customer enquiries</h2>
            {enquiries.length === 0 ? (
              <p className="muted">No enquiries yet.</p>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Name</th>
                      <th>Phone</th>
                      <th>Message</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enquiries.map((e) => (
                      <tr key={e.id}>
                        <td>{e.date}</td>
                        <td>{e.name}</td>
                        <td>{e.phone}</td>
                        <td>{e.message}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
        {tab === 'settings' && (
          <>
            <div className="admin-card">
              <h2>Store details</h2>
              <dl className="settings-list">
                <div>
                  <dt>Store name</dt>
                  <dd>VivaChek Ghana</dd>
                </div>
                <div>
                  <dt>Currency</dt>
                  <dd>Ghana cedi (GH₵)</dd>
                </div>
                <div>
                  <dt>Delivery</dt>
                  <dd>Nationwide across Ghana</dd>
                </div>
                <div>
                  <dt>Payment methods</dt>
                  <dd>MTN Mobile Money, Telecel Cash, Card, Cash on delivery</dd>
                </div>
              </dl>
              <p className="muted small" style={{ marginTop: 12 }}>
                Demo admin — store settings are shown for the demo. In the live
                store these would be editable here.
              </p>
            </div>
            <div className="admin-card">
              <h2>Demo data</h2>
              <p className="muted" style={{ fontSize: 14 }}>
                Orders, enquiries and stock in this demo are sample data saved
                in this browser only. Resetting restores the original sample
                data.
              </p>
              <button
                className="btn btn-outline btn-sm"
                onClick={() => {
                  ['vc-cart', 'vc-orders', 'vc-enquiries', 'vc-stock'].forEach((k) =>
                    localStorage.removeItem(k),
                  );
                  window.location.reload();
                }}
              >
                Reset demo data
              </button>
            </div>
          </>
        )}
      </div>

      {/* Mobile bottom tab bar (≤820px) + More sheet — desktop keeps the sidebar. */}
      <nav className="admin-tabsbar" aria-label="Admin sections">
        {MOBILE_TABS.map((id) => {
          const t = TABS.find((x) => x.id === id)!;
          return (
            <button
              key={t.id}
              type="button"
              className={tab === t.id ? 'on' : ''}
              aria-current={tab === t.id ? 'page' : undefined}
              onClick={() => setTab(t.id)}
            >
              <span className="tab-ic" aria-hidden="true">
                {t.icon}
              </span>
              {t.label}
            </button>
          );
        })}
        <button
          type="button"
          className={tab === 'settings' ? 'on' : ''}
          aria-expanded={moreOpen}
          onClick={() => setMoreOpen((v) => !v)}
        >
          <span className="tab-ic" aria-hidden="true">
            •••
          </span>
          More
        </button>
      </nav>
      {moreOpen && <div className="admin-more-backdrop" onClick={() => setMoreOpen(false)} aria-hidden="true" />}
      <div className={`admin-more-sheet${moreOpen ? ' open' : ''}`} role="dialog" aria-label="More admin sections">
        <div className="admin-more-handle" />
        <p className="admin-more-title">More</p>
        <button
          type="button"
          onClick={() => {
            setTab('products');
            setMoreOpen(false);
          }}
        >
          <span aria-hidden="true">▧</span> Inventory
        </button>
        <button
          type="button"
          onClick={() => {
            setTab('settings');
            setMoreOpen(false);
          }}
        >
          <span aria-hidden="true">⚙</span> Settings
        </button>
        <Link href="/" onClick={() => setMoreOpen(false)}>
          <span aria-hidden="true">↗</span> View live site
        </Link>
        <button
          type="button"
          onClick={() => {
            localStorage.removeItem(SESSION_KEY);
            setAuthed(false);
            setMoreOpen(false);
          }}
        >
          <span aria-hidden="true">⎋</span> Sign out
        </button>
        <button type="button" className="admin-more-close" onClick={() => setMoreOpen(false)}>
          Close
        </button>
      </div>
    </div>
  );
}
