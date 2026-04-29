'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

function IconHome({ active }: { active: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'}
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11l9-7 9 7v9a2 2 0 0 1-2 2h-4v-6h-6v6H5a2 2 0 0 1-2-2z"/>
    </svg>
  );
}

function IconDumbbell() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M6 7v10M3 9v6M21 9v6M18 7v10M6 12h12"/>
    </svg>
  );
}

function IconHistory() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><path d="M12 8v4l3 2"/>
    </svg>
  );
}

const tabs = [
  { href: '/', label: 'Home', Icon: IconHome },
  { href: '/workout', label: 'Workout', Icon: IconDumbbell },
  { href: '/history', label: 'History', Icon: IconHistory },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <div style={{
      position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
      width: '100%', maxWidth: 430,
      paddingBottom: 28, paddingTop: 8, paddingLeft: 12, paddingRight: 12,
      background: 'linear-gradient(to top, var(--wb-bg) 60%, rgba(244,243,238,0))',
      zIndex: 30, pointerEvents: 'none',
    }}>
      <div style={{
        background: 'var(--wb-ink)', borderRadius: 'var(--wb-r-full)',
        padding: 6, display: 'flex', gap: 4,
        boxShadow: '0 8px 24px -8px rgba(20,20,15,0.35)',
        pointerEvents: 'auto',
      }}>
        {tabs.map(({ href, label, Icon }) => {
          const active = pathname === href;
          return (
            <Link key={href} href={href} style={{
              flex: 1, height: 44,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: 6, borderRadius: 'var(--wb-r-full)',
              background: active ? 'var(--wb-accent)' : 'transparent',
              color: active ? 'var(--wb-on-accent)' : 'rgba(255,255,255,0.7)',
              fontSize: 13, fontWeight: 600, letterSpacing: '-0.01em',
              textDecoration: 'none',
              transition: 'background 180ms ease, color 180ms ease',
            }}>
              <Icon active={active} />
              {active && <span>{label}</span>}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
