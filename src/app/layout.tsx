import type { Metadata } from 'next';
import '@taigakilla/arcane-ui/styles.css';
import './globals.css';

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
      <body className="antialiased bg-arcane-darker min-h-screen">{children}</body>
    </html>
  );
}
