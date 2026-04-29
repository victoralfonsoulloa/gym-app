import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import BottomNav from '@/components/BottomNav';

const geist = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'GymTrack',
  description: 'Push Pull Legs workout tracker',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="min-h-full bg-[#0a0a0a] text-white antialiased">
        <main className="mx-auto max-w-lg pb-24">{children}</main>
        <BottomNav />
      </body>
    </html>
  );
}
