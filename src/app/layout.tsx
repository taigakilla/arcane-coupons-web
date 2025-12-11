import type { Metadata } from 'next';
import '@taigakilla/arcane-ui/styles.css';
import './globals.css';
import { Navbar } from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'Arcane Coupons',
  description: 'Mystical coupon management system',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-arcane-darker min-h-screen">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
