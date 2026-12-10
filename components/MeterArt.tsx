// Stylised meter illustration (SVG) — clearly an illustration, not a photo.
// Shows a generic glucose meter with a reading on screen.
export default function MeterArt({
  accent = '#6EB92B',
  label = '5.8',
  unit = 'mmol/L',
  big = false,
}: {
  accent?: string;
  label?: string;
  unit?: string;
  big?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 200 240"
      role="img"
      aria-label="Illustration of a VivaChek blood glucose meter"
      style={{ width: '100%', height: 'auto', display: 'block' }}
    >
      <rect x="55" y="8" width="90" height="224" rx="26" fill="#2E2E2E" />
      <rect x="55" y="8" width="90" height="224" rx="26" fill="none" stroke="#1B1B1B" strokeWidth="2" />
      <rect x="68" y="24" width="64" height="74" rx="10" fill="#EAF6E3" />
      <text x="100" y="58" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize={big ? 30 : 26} fontWeight="700" fill="#2E2E2E">
        {label}
      </text>
      <text x="100" y="80" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="11" fill="#5B6673">
        {unit}
      </text>
      <circle cx="100" cy="128" r="17" fill={accent} />
      <path d="M92 128l6 6 11-12" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="82" y="160" width="36" height="8" rx="4" fill="#4A4A4A" />
      <rect x="82" y="176" width="36" height="8" rx="4" fill="#4A4A4A" />
      <rect x="82" y="192" width="36" height="8" rx="4" fill={accent} />
      <rect x="88" y="2" width="24" height="12" rx="4" fill="#fff" stroke="#D8D8D8" />
    </svg>
  );
}
