import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export default function PublicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <div className="demo-banner">
        <b>DEMO STORE</b> — sample content. Prices are sample Ghana retail
        prices; confirm before launch. No real payment is taken.
      </div>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
