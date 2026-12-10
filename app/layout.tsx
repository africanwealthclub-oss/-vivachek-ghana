import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/components/CartProvider';

export const metadata: Metadata = {
  title: 'VivaChek Ghana | Blood Glucose Monitors, Test Strips & Lancets',
  description:
    'VivaChek blood glucose monitors, test strips and lancets for home testing across Ghana. Order online, pay with Mobile Money or card, delivery nationwide.',
  openGraph: {
    title: 'VivaChek Ghana',
    description:
      'Check your blood sugar at home. VivaChek meters, strips and lancets — delivered across Ghana.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
