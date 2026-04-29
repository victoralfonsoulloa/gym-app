import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import BottomNav from '@/components/BottomNav';

const geist = Geist({ variable: '--font-geist', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Workout Buddy',
  description: 'Push Pull Legs tracker',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body style={{ background: 'var(--wb-bg)', fontFamily: 'var(--font-geist), -apple-system, sans-serif' }}>
        <div style={{ maxWidth: 430, margin: '0 auto', position: 'relative', minHeight: '100dvh' }}>
          <main style={{ paddingBottom: 96 }}>{children}</main>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
