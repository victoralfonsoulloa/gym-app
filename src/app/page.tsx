'use client';

import Link from 'next/link';
import { useWorkoutStore } from '@/lib/store';
import { getMotivation } from '@/lib/workout-data';
import { WorkoutSession } from '@/lib/types';

function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}


function Pill({ children, tone = 'default', icon }: { children: React.ReactNode; tone?: string; icon?: React.ReactNode }) {
  const styles: Record<string, { bg: string; fg: string; border: string }> = {
    default: { bg: 'var(--wb-bg)', fg: 'var(--wb-ink-2)', border: 'var(--wb-border)' },
    accent: { bg: 'var(--wb-accent-wash)', fg: 'var(--wb-accent-deep)', border: 'transparent' },
    pr: { bg: 'var(--wb-pr-wash)', fg: 'var(--wb-pr)', border: 'transparent' },
  };
  const s = styles[tone] || styles.default;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '3px 8px', borderRadius: 'var(--wb-r-full)',
      background: s.bg, color: s.fg, border: `1px solid ${s.border}`,
      fontSize: 11, fontWeight: 600, whiteSpace: 'nowrap',
    }}>
      {icon}{children}
    </span>
  );
}

function TrophyIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M8 4h8v5a4 4 0 0 1-8 0z"/>
      <path d="M16 4h3v3a3 3 0 0 1-3 3M8 4H5v3a3 3 0 0 0 3 3"/>
      <path d="M10 14h4l-1 4h-2z"/><path d="M9 20h6"/>
    </svg>
  );
}

function TrendUpIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/>
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--wb-on-accent)" stroke="none">
      <path d="M13 2L4 14h7l-1 8 9-12h-7z"/>
    </svg>
  );
}

function ChevronRightIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M9 6l6 6-6 6"/>
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--wb-on-accent)" stroke="none">
      <path d="M6 4l14 8-14 8z"/>
    </svg>
  );
}

function FlameIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--wb-accent)" strokeWidth="2" strokeLinecap="round">
      <path d="M12 2s4 4 4 8a4 4 0 0 1-8 0c0-1 .3-2 .7-2.7C8 9 9 11 9 11s.5-3 3-9z"/>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--wb-accent)" strokeWidth="3" strokeLinecap="round">
      <path d="M4 12l5 5 11-11"/>
    </svg>
  );
}

function MotivationCard({ phrase }: { phrase: string }) {
  return (
    <div style={{
      background: 'var(--wb-accent-wash)',
      borderRadius: 'var(--wb-r-md)',
      padding: '16px 18px',
      display: 'flex', gap: 14, alignItems: 'flex-start',
      border: '1px solid rgba(184,240,42,0.30)',
    }}>
      <div style={{
        flexShrink: 0, width: 32, height: 32, borderRadius: 'var(--wb-r-full)',
        background: 'var(--wb-accent)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <BoltIcon />
      </div>
      <div>
        <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--wb-accent-deep)', marginBottom: 4 }}>
          Today's fuel
        </div>
        <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em', color: 'var(--wb-ink)', lineHeight: 1.3 }}>
          {phrase}
        </div>
      </div>
    </div>
  );
}

function HeroCard({ split, hasActive }: { split: { type: string; description: string; exercises: { id: string }[]; duration: string }; hasActive: boolean }) {
  return (
    <div style={{
      position: 'relative', overflow: 'hidden',
      background: 'var(--wb-ink)', color: '#fff',
      borderRadius: 'var(--wb-r-lg)', padding: 22,
      boxShadow: '0 12px 32px -12px rgba(20,20,15,0.30)',
    }}>
      {/* Gradient art */}
      <div style={{ position: 'absolute', top: -80, right: -80, width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, var(--wb-accent) 0%, transparent 70%)', opacity: 0.35, pointerEvents: 'none' }}/>
      <div style={{ position: 'absolute', bottom: -120, left: -60, width: 260, height: 260, borderRadius: '50%', background: 'radial-gradient(circle, #7C5CFF 0%, transparent 70%)', opacity: 0.18, pointerEvents: 'none' }}/>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--wb-accent)' }}>
            {hasActive ? 'In progress' : 'Next session'}
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 10px', borderRadius: 'var(--wb-r-full)', background: 'rgba(255,255,255,0.08)', color: '#fff', fontSize: 11, fontWeight: 600 }}>
            <FlameIcon /> 12 day streak
          </div>
        </div>

        <div style={{ marginTop: 14, display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <div style={{ fontSize: 56, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 0.95 }}>{split.type}</div>
          <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', fontWeight: 500 }}>Day</div>
        </div>

        <div style={{ marginTop: 6, color: 'rgba(255,255,255,0.65)', fontSize: 13, fontWeight: 500 }}>
          {split.description}
        </div>

        <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', gap: 18 }}>
          {[
            { label: 'Exercises', value: split.exercises.length },
            { label: 'Sets', value: split.exercises.length * 3 },
            { label: 'Time', value: split.duration.replace('~', '') },
          ].map(s => (
            <div key={s.label}>
              <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' }}>{s.value}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', fontWeight: 500, marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        <Link href="/workout" style={{
          marginTop: 18, width: '100%', height: 56,
          background: 'var(--wb-accent)', color: 'var(--wb-on-accent)',
          borderRadius: 'var(--wb-r-md)',
          fontSize: 16, fontWeight: 700, letterSpacing: '-0.01em',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          boxShadow: 'var(--wb-sh-accent)', textDecoration: 'none',
        }}>
          <PlayIcon />
          {hasActive ? 'Resume Workout' : 'Start Workout'}
        </Link>
      </div>
    </div>
  );
}

function WeekProgress({ weekData, count, goal }: { weekData: { day: string; state: string }[]; count: number; goal: number }) {
  return (
    <div style={{ background: 'var(--wb-surface)', border: '1px solid var(--wb-border)', borderRadius: 'var(--wb-r-md)', padding: 18, boxShadow: 'var(--wb-sh-1)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--wb-ink-muted)', marginBottom: 4 }}>This week</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' }}>{count}</span>
            <span style={{ fontSize: 14, color: 'var(--wb-ink-muted)', fontWeight: 500 }}>of {goal} sessions</span>
          </div>
        </div>
        <Pill tone="accent" icon={<TrendUpIcon />}>On track</Pill>
      </div>

      <div style={{ display: 'flex', gap: 6 }}>
        {weekData.map((d, i) => {
          let bg = 'var(--wb-bg)', fg = 'var(--wb-ink-subtle)';
          let border = '1px solid var(--wb-border)';
          if (d.state === 'done') { bg = 'var(--wb-ink)'; fg = 'var(--wb-accent)'; border = 'none'; }
          if (d.state === 'today') { bg = 'var(--wb-accent)'; fg = 'var(--wb-on-accent)'; border = 'none'; }
          if (d.state === 'rest') { bg = 'transparent'; fg = 'var(--wb-ink-subtle)'; border = '1px dashed var(--wb-border)'; }
          return (
            <div key={i} style={{ flex: 1, height: 56, borderRadius: 'var(--wb-r-sm)', background: bg, border, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: fg }}>{d.day}</div>
              {d.state === 'done' && <CheckIcon />}
              {d.state === 'today' && <div style={{ fontSize: 9, fontWeight: 700, color: fg }}>TODAY</div>}
              {d.state === 'planned' && <div style={{ width: 4, height: 4, borderRadius: 4, background: 'var(--wb-ink-subtle)' }} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RecentSession({ session, onClick }: { session: WorkoutSession; onClick: () => void }) {
  const colors: Record<string, { bg: string; fg: string }> = {
    Push: { bg: '#FFF1E6', fg: '#C2410C' },
    Pull: { bg: '#E6F0FF', fg: '#1E40AF' },
    Legs: { bg: 'var(--wb-accent-wash)', fg: 'var(--wb-accent-deep)' },
  };
  const c = colors[session.dayType];
  const completedSets = session.exercises.reduce((a, ex) => a + ex.sets.filter(s => s.done).length, 0);
  const totalSets = session.exercises.reduce((a, ex) => a + ex.sets.length, 0);

  return (
    <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderBottom: '1px solid var(--wb-border-soft)', cursor: 'pointer' }}>
      <div style={{ width: 44, height: 44, borderRadius: 'var(--wb-r-sm)', background: c.bg, color: c.fg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, flexShrink: 0 }}>
        {session.dayType}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>{session.dayType} day</div>
          {session.hasPR && <Pill tone="pr" icon={<TrophyIcon />}>PR</Pill>}
        </div>
        <div style={{ fontSize: 12, color: 'var(--wb-ink-muted)', marginTop: 2 }}>
          {formatDate(session.date)} · {session.completedAt ? `${Math.round((session.completedAt - session.startedAt) / 60000)}min` : '—'} · {completedSets}/{totalSets} sets
        </div>
      </div>
      <ChevronRightIcon size={16} />
    </div>
  );
}

export default function Home() {
  const { hydrated, nextPlan, activeSession, sessions, thisWeekCount, weekData } = useWorkoutStore();

  if (!hydrated) return <div style={{ display: 'flex', minHeight: '100dvh', alignItems: 'center', justifyContent: 'center', color: 'var(--wb-ink-subtle)' }}>Loading…</div>;

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const motivation = getMotivation();
  const recent = sessions.slice(0, 4);

  return (
    <div style={{ padding: '0 20px' }}>
      {/* Header */}
      <div style={{ padding: '24px 0 16px' }}>
        <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--wb-ink-muted)' }}>{today}</div>
        <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.022em', lineHeight: 1.1, marginTop: 4 }}>Hey, ready? 👋</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <MotivationCard phrase={motivation} />
        <HeroCard split={nextPlan} hasActive={!!activeSession} />
        <WeekProgress weekData={weekData} count={thisWeekCount} goal={4} />

        {recent.length > 0 && (
          <div style={{ marginTop: 6 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
              <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.012em' }}>Recent</div>
            </div>
            <div style={{ background: 'var(--wb-surface)', border: '1px solid var(--wb-border)', borderRadius: 'var(--wb-r-md)', padding: '0 18px', boxShadow: 'var(--wb-sh-1)' }}>
              {recent.map((s, i) => (
                <div key={s.id} style={{ borderBottom: i === recent.length - 1 ? 'none' : undefined }}>
                  <RecentSession session={s} onClick={() => {}} />
                </div>
              ))}
            </div>
          </div>
        )}

        {sessions.length === 0 && (
          <div style={{ textAlign: 'center', color: 'var(--wb-ink-subtle)', fontSize: 14, padding: '24px 0' }}>
            No workouts yet — start your first session above!
          </div>
        )}
      </div>
    </div>
  );
}
