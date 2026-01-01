import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Cek Khodam Online | Siapa Pendamping Gaibmu?',
  description: 'Hiburan cek khodam lucu-lucuan. Temukan siapa sosok yang selama ini mendampingi hidupmu (atau menertawakanmu).',
  keywords: ['cek khodam', 'khodam lucu', 'game viral', 'hiburan'],
  openGraph: {
    title: 'Cek Khodam Online',
    description: 'Cek sekarang siapa khodam pendampingmu!',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
