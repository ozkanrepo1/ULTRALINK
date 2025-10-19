
import type { Metadata } from 'next';
import './globals.css';
import Providers from '@/components/providers';

export const metadata: Metadata = {
  title: 'Bakım ve Kalibrasyon Yönetim Sistemi',
  description: 'Otomotiv, havacılık ve demiryolu sistem endüstrileri için kapsamlı bakım ve kalibrasyon yönetim platformu',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
