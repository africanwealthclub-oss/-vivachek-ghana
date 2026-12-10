import Link from 'next/link';
import { PRODUCTS, fmt } from '@/lib/data';

// Comparison of the four meters and kits, built only from facts already in
// lib/data.ts (prices, features, box contents). No invented specs.
export default function CompareTable() {
  const meters = PRODUCTS.filter((p) => (p.category === 'Meters' || p.category === 'Kits') && p.price !== null);
  const order = ['ino-meter', 'eco-meter', 'smart-kit', 'talking-kit'];
  const list = [...meters].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));

  const rows: { label: string; value: (p: (typeof PRODUCTS)[number]) => string }[] = [
    {
      label: 'Price',
      value: (p) => (p.price !== null ? fmt(p.price) + (p.compareAt ? ` (was ${fmt(p.compareAt)})` : '') : 'Price on enquiry'),
    },
    {
      label: 'Result time',
      value: (p) => (p.id === 'ino-meter' || p.id === 'talking-kit' ? '5 seconds' : '—'),
    },
    {
      label: 'Blood sample',
      value: (p) => (p.id === 'ino-meter' ? '0.5 µL — a tiny drop' : '—'),
    },
    {
      label: 'Memory',
      value: (p) =>
        p.id === 'ino-meter' ? '900 results' : p.id === 'talking-kit' ? '1,000 results' : p.id === 'smart-kit' ? 'Syncs to the app' : '—',
    },
    {
      label: 'Strips in the box',
      value: (p) => (p.inBox.some((i) => i.includes('100 test strips')) ? '100' : p.inBox.some((i) => i.includes('10')) ? '10' : '—'),
    },
    {
      label: 'Bluetooth',
      value: (p) => (p.id === 'smart-kit' ? 'Yes — VivaGuard app' : 'No'),
    },
    {
      label: 'Voice guidance',
      value: (p) => (p.id === 'talking-kit' ? 'Yes' : 'No'),
    },
    {
      label: 'Best for',
      value: (p) =>
        p.id === 'ino-meter'
          ? 'Everyday starter — most popular'
          : p.id === 'eco-meter'
            ? 'Most affordable'
            : p.id === 'smart-kit'
              ? 'Daily testing + app tracking'
              : 'Seniors & poor vision',
    },
  ];

  return (
    <div className="compare-wrap">
      <table className="compare-table">
        <thead>
          <tr>
            <th>Compare meters</th>
            {list.map((p) => (
              <th key={p.id}>
                <Link href={`/shop/${p.id}`}>{p.short}</Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <th>{r.label}</th>
              {list.map((p) => (
                <td key={p.id}>{r.value(p)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="small muted" style={{ marginTop: 10 }}>
        Prices are sample Ghana retail prices found in December 2026. Strips and lancets are sold separately — see below.
      </p>
    </div>
  );
}
