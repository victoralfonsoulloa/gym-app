'use client';

import { useWorkoutStore } from '@/lib/store';
import { DAY_COLORS } from '@/lib/workout-data';
import { WorkoutSession } from '@/lib/types';

function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

function formatDuration(session: WorkoutSession) {
  if (!session.completedAt) return '—';
  const mins = Math.round((session.completedAt - session.startedAt) / 60000);
  return `${mins} min`;
}

function SessionCard({ session }: { session: WorkoutSession }) {
  const colors = DAY_COLORS[session.dayType];
  const [open, setOpen] = useState(false);

  const completedSets = session.exercises.reduce(
    (a, ex) => a + ex.sets.filter(s => s.completed).length,
    0
  );
  const totalSets = session.exercises.reduce((a, ex) => a + ex.sets.length, 0);

  return (
    <div className="rounded-2xl border border-[#262626] bg-[#141414] overflow-hidden">
      <button
        onClick={() => setOpen(v => !v)}
        className="flex w-full items-center gap-3 px-4 py-4 text-left"
      >
        <span className={`h-3 w-3 shrink-0 rounded-full ${colors.dot}`} />
        <div className="flex-1">
          <p className="font-medium">{session.dayType} Day</p>
          <p className="text-xs text-neutral-500">{formatDate(session.date)}</p>
        </div>
        <div className="text-right mr-2">
          <p className="text-xs text-neutral-400">{formatDuration(session)}</p>
          <p className="text-xs text-neutral-600">{completedSets}/{totalSets} sets</p>
        </div>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className={`shrink-0 text-neutral-600 transition-transform ${open ? 'rotate-180' : ''}`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div className="border-t border-[#1e1e1e] px-4 pb-4 pt-3">
          {session.exercises.map(ex => {
            const exDone = ex.sets.filter(s => s.completed).length;
            return (
              <div key={ex.exerciseId} className="mb-3 last:mb-0">
                <div className="mb-1.5 flex items-center justify-between">
                  <p className="text-sm font-medium">{ex.name}</p>
                  <span className="text-xs text-neutral-500">{exDone}/{ex.sets.length}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {ex.sets.map((set, i) => (
                    <span
                      key={i}
                      className={`rounded-md px-2 py-1 text-xs font-mono ${
                        set.completed
                          ? 'bg-white/10 text-white'
                          : 'bg-[#1e1e1e] text-neutral-600'
                      }`}
                    >
                      {set.weight ? `${set.weight}×${set.reps || '?'}` : `S${i + 1}`}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

import { useState } from 'react';

export default function HistoryPage() {
  const { hydrated, sessions } = useWorkoutStore();

  if (!hydrated) {
    return <div className="flex min-h-screen items-center justify-center text-neutral-600">Loading…</div>;
  }

  return (
    <div className="px-4 pt-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">History</h1>
        <p className="mt-1 text-sm text-neutral-500">{sessions.length} sessions logged</p>
      </div>

      {sessions.length === 0 ? (
        <div className="mt-16 text-center text-sm text-neutral-600">
          No sessions yet. Complete your first workout to see it here.
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {sessions.map(session => (
            <SessionCard key={session.id} session={session} />
          ))}
        </div>
      )}
    </div>
  );
}
