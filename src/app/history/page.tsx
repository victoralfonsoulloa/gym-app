'use client';

import { useState } from 'react';
import { useWorkoutStore } from '@/lib/store';
import { WorkoutSession } from '@/lib/types';

function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

function formatDateShort(iso: string) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function formatDuration(session: WorkoutSession) {
  if (!session.completedAt) return '—';
  return `${Math.round((session.completedAt - session.startedAt) / 60000)} min`;
}

function groupByWeek(sessions: WorkoutSession[]) {
  const now = new Date();
  const monday = new Date(now);
  const day = monday.getDay();
  monday.setDate(monday.getDate() - (day === 0 ? 6 : day - 1));
  monday.setHours(0, 0, 0, 0);
  const lastMonday = new Date(monday); lastMonday.setDate(lastMonday.getDate() - 7);

  const thisWeek = sessions.filter(s => new Date(s.date + 'T00:00:00') >= monday);
  const lastWeek = sessions.filter(s => { const d = new Date(s.date + 'T00:00:00'); return d >= lastMonday && d < monday; });
  const earlier = sessions.filter(s => new Date(s.date + 'T00:00:00') < lastMonday);

  return [
    { label: 'This week', items: thisWeek },
    { label: 'Last week', items: lastWeek },
    { label: 'Earlier', items: earlier },
  ].filter(g => g.items.length > 0);
}

function Pill({ children, tone = 'default', icon }: { children: React.ReactNode; tone?: string; icon?: React.ReactNode }) {
  const styles: Record<string, { bg: string; fg: string }> = {
    pr: { bg: 'var(--wb-pr-wash)', fg: 'var(--wb-pr)' },
    default: { bg: 'var(--wb-bg)', fg: 'var(--wb-ink-muted)' },
  };
  const s = styles[tone] || styles.default;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '3px 8px', borderRadius: 'var(--wb-r-full)', background: s.bg, color: s.fg, fontSize: 11, fontWeight: 600, whiteSpace: 'nowrap' }}>
      {icon}{children}
    </span>
  );
}

function TrophyIcon({ size = 11 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M16 4h3v3a3 3 0 0 1-3 3M8 4H5v3a3 3 0 0 0 3 3"/><path d="M10 14h4l-1 4h-2z"/><path d="M9 20h6"/></svg>;
}

function SessionCard({ session, onClick }: { session: WorkoutSession; onClick: () => void }) {
  const colors: Record<string, { bg: string; fg: string }> = {
    Push: { bg: '#FFF1E6', fg: '#C2410C' },
    Pull: { bg: '#E6F0FF', fg: '#1E40AF' },
    Legs: { bg: 'var(--wb-accent-wash)', fg: 'var(--wb-accent-deep)' },
  };
  const c = colors[session.dayType];
  const completedSets = session.exercises.reduce((a, ex) => a + ex.sets.filter(s => s.done).length, 0);

  return (
    <div onClick={onClick} style={{ background: 'var(--wb-surface)', border: '1px solid var(--wb-border)', borderRadius: 'var(--wb-r-md)', padding: 14, display: 'flex', gap: 14, alignItems: 'center', cursor: 'pointer', boxShadow: 'var(--wb-sh-1)' }}>
      <div style={{ width: 52, height: 52, borderRadius: 'var(--wb-r-sm)', background: c.bg, color: c.fg, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 1, flexShrink: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>{session.dayType}</div>
        <div style={{ fontSize: 9, fontWeight: 600, opacity: 0.7 }}>{formatDateShort(session.date)}</div>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>{session.dayType} day</div>
          {session.hasPR && <Pill tone="pr" icon={<TrophyIcon />}>PR</Pill>}
        </div>
        <div style={{ fontSize: 12, color: 'var(--wb-ink-muted)', display: 'flex', gap: 10 }}>
          <span>{formatDuration(session)}</span>
          <span style={{ fontVariantNumeric: 'tabular-nums' }}>{completedSets} sets</span>
          {session.volume != null && <span style={{ fontVariantNumeric: 'tabular-nums' }}>{session.volume.toLocaleString()}kg</span>}
        </div>
      </div>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--wb-ink-subtle)" strokeWidth="2" strokeLinecap="round"><path d="M9 6l6 6-6 6"/></svg>
    </div>
  );
}

function SessionDetail({ session, onBack }: { session: WorkoutSession; onBack: () => void }) {
  const completedSets = session.exercises.reduce((a, ex) => a + ex.sets.filter(s => s.done).length, 0);

  return (
    <div>
      <div style={{ padding: '20px 20px 16px' }}>
        <button onClick={onBack} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13, color: 'var(--wb-ink-muted)', fontWeight: 500, marginBottom: 12, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ transform: 'rotate(180deg)' }}><path d="M9 6l6 6-6 6"/></svg>
          Back
        </button>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--wb-ink-muted)', marginBottom: 4 }}>{formatDate(session.date)}</div>
            <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.022em', lineHeight: 1.02 }}>{session.dayType} day</div>
          </div>
          {session.hasPR && <Pill tone="pr" icon={<TrophyIcon />}>New PR</Pill>}
        </div>

        <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {[
            { label: 'Duration', value: formatDuration(session) },
            { label: 'Volume', value: session.volume != null ? `${(session.volume / 1000).toFixed(1)}t` : '—' },
            { label: 'Sets done', value: completedSets },
          ].map(s => (
            <div key={s.label} style={{ background: 'var(--wb-surface)', border: '1px solid var(--wb-border)', borderRadius: 'var(--wb-r-sm)', padding: '10px 12px' }}>
              <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--wb-ink-muted)', marginBottom: 3 }}>{s.label}</div>
              <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: '-0.01em', fontVariantNumeric: 'tabular-nums' }}>{s.value}</div>
            </div>
          ))}
        </div>

        {session.hasPR && session.prDetail && (
          <div style={{ marginTop: 12, background: 'var(--wb-pr-wash)', borderRadius: 'var(--wb-r-sm)', padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <TrophyIcon size={16} />
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--wb-pr)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Personal record</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--wb-ink)', marginTop: 1 }}>{session.prDetail}</div>
            </div>
          </div>
        )}
      </div>

      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 10, paddingBottom: 20 }}>
        {session.exercises.map((ex) => (
          <div key={ex.exerciseId} style={{ background: 'var(--wb-surface)', border: '1px solid var(--wb-border)', borderRadius: 'var(--wb-r-md)', padding: '14px 16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{ex.name}</div>
              <div style={{ fontSize: 11, color: 'var(--wb-ink-muted)', fontVariantNumeric: 'tabular-nums' }}>{ex.sets.length} sets</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {ex.sets.map((s, si) => (
                <div key={si} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', borderTop: si === 0 ? 'none' : '1px solid var(--wb-border-soft)' }}>
                  <div style={{ width: 22, height: 22, borderRadius: 'var(--wb-r-full)', background: s.done ? 'var(--wb-accent)' : 'var(--wb-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: s.done ? 'var(--wb-on-accent)' : 'var(--wb-ink-muted)', flexShrink: 0 }}>{si + 1}</div>
                  <div style={{ flex: 1, fontSize: 13, fontWeight: 500, fontVariantNumeric: 'tabular-nums', color: s.done ? 'var(--wb-ink)' : 'var(--wb-ink-subtle)' }}>
                    {s.weight === 0 ? 'Bodyweight' : `${s.weight}kg`} <span style={{ color: 'var(--wb-ink-muted)' }}>×</span> {s.reps}
                  </div>
                  {s.isPR && <Pill tone="pr" icon={<TrophyIcon />}>PR</Pill>}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HistoryPage() {
  const { hydrated, sessions } = useWorkoutStore();
  const [selected, setSelected] = useState<WorkoutSession | null>(null);

  if (!hydrated) return <div style={{ display: 'flex', minHeight: '100dvh', alignItems: 'center', justifyContent: 'center', color: 'var(--wb-ink-subtle)' }}>Loading…</div>;

  if (selected) return <SessionDetail session={selected} onBack={() => setSelected(null)} />;

  const groups = groupByWeek(sessions);
  const totalPRs = sessions.filter(s => s.hasPR).length;
  const totalVolume = sessions.reduce((a, s) => a + (s.volume ?? 0), 0);

  return (
    <div>
      <div style={{ padding: '24px 20px 16px' }}>
        <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.022em', lineHeight: 1.02 }}>History</div>
      </div>

      <div style={{ padding: '0 20px' }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 20 }}>
          {[
            { label: 'Sessions', value: sessions.length, icon: '📅' },
            { label: 'PRs', value: totalPRs, icon: '🏆' },
            { label: 'Volume', value: totalVolume >= 1000 ? `${(totalVolume / 1000).toFixed(0)}t` : `${totalVolume}kg`, icon: '📈' },
          ].map(s => (
            <div key={s.label} style={{ background: 'var(--wb-surface)', border: '1px solid var(--wb-border)', borderRadius: 'var(--wb-r-sm)', padding: 12, boxShadow: 'var(--wb-sh-1)' }}>
              <div style={{ fontSize: 16 }}>{s.icon}</div>
              <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em', marginTop: 6, fontVariantNumeric: 'tabular-nums' }}>{s.value}</div>
              <div style={{ fontSize: 11, color: 'var(--wb-ink-muted)', fontWeight: 500, marginTop: 1 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {sessions.length === 0 ? (
          <div style={{ textAlign: 'center', color: 'var(--wb-ink-subtle)', fontSize: 14, padding: '48px 0' }}>
            No sessions yet. Complete your first workout to see it here.
          </div>
        ) : (
          groups.map(g => (
            <div key={g.label} style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--wb-ink-muted)', padding: '14px 4px 8px' }}>{g.label}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {g.items.map(s => <SessionCard key={s.id} session={s} onClick={() => setSelected(s)} />)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
