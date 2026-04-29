'use client';

import Link from 'next/link';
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
  if (!session.completedAt) return null;
  const mins = Math.round((session.completedAt - session.startedAt) / 60000);
  return `${mins}m`;
}

function WeekDots({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: 7 }).map((_, i) => (
        <span
          key={i}
          className={`h-2 w-2 rounded-full ${i < count ? 'bg-white' : 'bg-[#2a2a2a]'}`}
        />
      ))}
    </div>
  );
}

export default function Home() {
  const { hydrated, nextPlan, activeSession, sessions, thisWeekCount } = useWorkoutStore();

  if (!hydrated) {
    return <div className="flex min-h-screen items-center justify-center text-neutral-600">Loading…</div>;
  }

  const colors = DAY_COLORS[nextPlan.type];
  const recent = sessions.slice(0, 5);
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="px-4 pt-10">
      {/* Header */}
      <div className="mb-8">
        <p className="text-sm text-neutral-500">{today}</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight">GymTrack</h1>
      </div>

      {/* Resume banner */}
      {activeSession && (
        <Link
          href="/workout"
          className="mb-4 flex items-center justify-between rounded-xl border border-yellow-500/20 bg-yellow-500/10 px-4 py-3"
        >
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-yellow-400" />
            <span className="text-sm font-medium text-yellow-300">
              {activeSession.dayType} workout in progress
            </span>
          </div>
          <span className="text-xs text-yellow-400/70">Resume →</span>
        </Link>
      )}

      {/* Next workout card */}
      <div className={`mb-6 rounded-2xl border p-5 ${colors.bg} ${colors.border}`}>
        <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-neutral-500">
          Next Up
        </p>
        <h2 className={`text-3xl font-bold ${colors.text}`}>{nextPlan.type} Day</h2>
        <p className="mt-1 text-sm text-neutral-400">{nextPlan.description}</p>
        <p className="mt-1 text-xs text-neutral-600">{nextPlan.exercises.length} exercises</p>

        <Link
          href="/workout"
          className={`mt-5 flex w-full items-center justify-center rounded-xl py-3.5 font-semibold transition-opacity active:opacity-80 ${colors.dot} text-white`}
        >
          {activeSession ? 'Resume Workout' : 'Start Workout'}
        </Link>
      </div>

      {/* This week */}
      <div className="mb-6 rounded-xl border border-[#262626] bg-[#141414] px-4 py-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-neutral-300">This Week</span>
          <span className="text-sm font-bold">
            {thisWeekCount}
            <span className="font-normal text-neutral-500"> / 4+ sessions</span>
          </span>
        </div>
        <div className="mt-3">
          <WeekDots count={thisWeekCount} />
        </div>
      </div>

      {/* Recent sessions */}
      {recent.length > 0 && (
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-neutral-500">
            Recent
          </p>
          <div className="flex flex-col gap-2">
            {recent.map(session => {
              const c = DAY_COLORS[session.dayType];
              const duration = formatDuration(session);
              const completedSets = session.exercises.reduce(
                (acc, ex) => acc + ex.sets.filter(s => s.completed).length,
                0
              );
              const totalSets = session.exercises.reduce((acc, ex) => acc + ex.sets.length, 0);
              return (
                <div
                  key={session.id}
                  className="flex items-center justify-between rounded-xl border border-[#262626] bg-[#141414] px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className={`h-2.5 w-2.5 flex-shrink-0 rounded-full ${c.dot}`} />
                    <div>
                      <p className="text-sm font-medium">{session.dayType} Day</p>
                      <p className="text-xs text-neutral-500">{formatDate(session.date)}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    {duration && <p className="text-xs text-neutral-400">{duration}</p>}
                    <p className="text-xs text-neutral-600">
                      {completedSets}/{totalSets} sets
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {recent.length === 0 && (
        <div className="mt-8 text-center text-sm text-neutral-600">
          No workouts yet — start your first session above!
        </div>
      )}
    </div>
  );
}
