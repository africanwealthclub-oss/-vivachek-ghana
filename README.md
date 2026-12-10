# VivaChek Ghana — B2C demo store

Demo e-commerce store for **VivaChek Solutions, Ghana** — built by Nosyra
Digital to show what the proposed B2C launch (May 2026 proposal) looks like
in real life: a mobile-first shop for VivaChek blood glucose monitors,
test strips and lancets, with a demo checkout and an admin dashboard.

**This is a DEMO.** All content is sample. Prices shown are real Ghana
retail prices found on Ghanaian stores in December 2026 (Scab Pharmacy,
Ololo Express, Ubuy Ghana) or marked "Price on enquiry" where no Ghana
price could be verified. No real payment is taken. The admin login is
client-side demo-only — replace with real authentication before production.

## Run locally

```bash
npm install
npm run dev
```

## Pages

- `/` — Home (hero, trust badges, featured products, how it works)
- `/shop` — Full catalogue
- `/shop/[id]` — Product detail (usage guide, what's in the box, FAQs)
- `/how-to-use` — 5-step testing guide
- `/about` — About VivaChek, certifications, warranty & returns (sample terms)
- `/cart` — Cart (localStorage)
- `/checkout` — Demo checkout (no real payment)
- `/contact` — Contact form (demo — enquiries saved locally, shown in admin)
- `/admin` — Orders, products, inventory, enquiries (demo login pre-filled)

## Brand

VivaChek's real brand: green `#6EB92B` (sampled from the official
wordmark) + dark grey `#4A4A4A`. Logo is the real VivaChek wordmark from
the official UK distributor site (vivachekdiabetes.co.uk), embedded as a
data URI in `lib/logo.ts`.
