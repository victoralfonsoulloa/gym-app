'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  {
    href: '/',
    label: 'Home',
    icon: (active: boolean) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z" />
        <path d="M9 21V12h6v9" />
      </svg>
    ),
  },
  {
    href: '/workout',
    label: 'Workout',
    icon: (active: boolean) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M6.5 6.5h11M6.5 12h11M6.5 17.5h11" />
        <circle cx="3.5" cy="6.5" r="1" fill={active ? 'currentColor' : 'none'} stroke="currentColor" />
        <circle cx="3.5" cy="12" r="1" fill={active ? 'currentColor' : 'none'} stroke="currentColor" />
        <circle cx="3.5" cy="17.5" r="1" fill={active ? 'currentColor' : 'none'} stroke="currentColor" />
      </svg>
    ),
  },
  {
    href: '/history',
    label: 'History',
    icon: (active: boolean) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" strokeLinejoin="round" />
        {active && <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />}
      </svg>
    ),
  },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#262626] bg-[#0a0a0a]">
      <div className="mx-auto flex max-w-lg">
        {links.map(({ href, label, icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-1 flex-col items-center gap-1 py-3 text-xs font-medium transition-colors ${
                active ? 'text-white' : 'text-neutral-500'
              }`}
            >
              {icon(active)}
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
