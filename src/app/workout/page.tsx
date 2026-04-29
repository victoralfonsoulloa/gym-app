'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useWorkoutStore } from '@/lib/store';
import { DAY_COLORS } from '@/lib/workout-data';
import { ExerciseLog } from '@/lib/types';

function SetRow({
  setIdx,
  set,
  onWeight,
  onReps,
  onToggle,
}: {
  setIdx: number;
  set: { weight: string; reps: string; completed: boolean };
  onWeight: (v: string) => void;
  onReps: (v: string) => void;
  onToggle: () => void;
}) {
  return (
    <div
      className={`flex items-center gap-2 rounded-lg px-3 py-2.5 transition-colors ${
        set.completed ? 'bg-white/5' : 'bg-[#1e1e1e]'
      }`}
    >
      <span
        className={`w-6 text-center text-xs font-bold ${
          set.completed ? 'text-neutral-500' : 'text-neutral-400'
        }`}
      >
        {setIdx + 1}
      </span>

      <input
        type="number"
        inputMode="decimal"
        placeholder="lbs"
        value={set.weight}
        onChange={e => onWeight(e.target.value)}
        className={`w-16 rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-2 py-1.5 text-center text-sm font-medium outline-none transition-colors focus:border-[#444] ${
          set.completed ? 'text-neutral-500' : 'text-white'
        }`}
      />

      <span className="text-neutral-600">×</span>

      <input
        type="number"
        inputMode="numeric"
        placeholder="reps"
        value={set.reps}
        onChange={e => onReps(e.target.value)}
        className={`w-16 rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-2 py-1.5 text-center text-sm font-medium outline-none transition-colors focus:border-[#444] ${
          set.completed ? 'text-neutral-500' : 'text-white'
        }`}
      />

      <button
        onClick={onToggle}
        className={`ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
          set.completed
            ? 'bg-green-500 text-white'
            : 'border border-[#333] bg-transparent text-neutral-600'
        }`}
      >
        {set.completed && (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12l5 5L19 7" />
          </svg>
        )}
      </button>
    </div>
  );
}

function ExerciseCard({
  exercise,
  exIdx,
  onWeight,
  onReps,
  onToggle,
}: {
  exercise: ExerciseLog;
  exIdx: number;
  onWeight: (setIdx: number, v: string) => void;
  onReps: (setIdx: number, v: string) => void;
  onToggle: (setIdx: number) => void;
}) {
  const completed = exercise.sets.filter(s => s.completed).length;
  const total = exercise.sets.length;
  const allDone = completed === total;

  return (
    <div className={`rounded-2xl border bg-[#141414] p-4 transition-colors ${allDone ? 'border-green-500/20' : 'border-[#262626]'}`}>
      <div className="mb-3 flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-white">{exercise.name}</h3>
          <p className="text-xs text-neutral-500">
            {exercise.primaryMuscle} · {exercise.targetSets} × {exercise.targetReps}
          </p>
        </div>
        <span
          className={`text-xs font-bold ${allDone ? 'text-green-400' : 'text-neutral-600'}`}
        >
          {completed}/{total}
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        {exercise.sets.map((set, setIdx) => (
          <SetRow
            key={setIdx}
            setIdx={setIdx}
            set={set}
            onWeight={v => onWeight(setIdx, v)}
            onReps={v => onReps(setIdx, v)}
            onToggle={() => onToggle(setIdx)}
          />
        ))}
      </div>
    </div>
  );
}

export default function WorkoutPage() {
  const router = useRouter();
  const { hydrated, activeSession, nextPlan, startWorkout, updateSet, toggleSet, completeWorkout, cancelWorkout } =
    useWorkoutStore();
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    if (hydrated && !activeSession) {
      startWorkout();
    }
  }, [hydrated, activeSession, startWorkout]);

  if (!hydrated || !activeSession) {
    return (
      <div className="flex min-h-screen items-center justify-center text-neutral-600">
        Loading…
      </div>
    );
  }

  const colors = DAY_COLORS[activeSession.dayType];
  const totalSets = activeSession.exercises.reduce((a, ex) => a + ex.sets.length, 0);
  const doneSets = activeSession.exercises.reduce(
    (a, ex) => a + ex.sets.filter(s => s.completed).length,
    0
  );
  const progress = totalSets > 0 ? doneSets / totalSets : 0;

  function handleComplete() {
    completeWorkout();
    router.push('/');
  }

  function handleCancel() {
    cancelWorkout();
    router.push('/');
  }

  return (
    <div className="px-4 pt-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className={`text-2xl font-bold ${colors.text}`}>{activeSession.dayType} Day</h1>
          <p className="text-sm text-neutral-500">{nextPlan.description}</p>
        </div>
        <button
          onClick={() => setConfirming(true)}
          className="rounded-lg border border-[#2a2a2a] px-3 py-1.5 text-xs text-neutral-500 transition-colors hover:border-red-500/30 hover:text-red-400"
        >
          Cancel
        </button>
      </div>

      {/* Progress bar */}
      <div className="mb-6">
        <div className="mb-1.5 flex justify-between text-xs text-neutral-500">
          <span>{doneSets} of {totalSets} sets done</span>
          <span>{Math.round(progress * 100)}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-[#1e1e1e]">
          <div
            className="h-full rounded-full bg-green-500 transition-all duration-300"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>

      {/* Exercises */}
      <div className="flex flex-col gap-4">
        {activeSession.exercises.map((exercise, exIdx) => (
          <ExerciseCard
            key={exercise.exerciseId}
            exercise={exercise}
            exIdx={exIdx}
            onWeight={(setIdx, v) => updateSet(exIdx, setIdx, 'weight', v)}
            onReps={(setIdx, v) => updateSet(exIdx, setIdx, 'reps', v)}
            onToggle={setIdx => toggleSet(exIdx, setIdx)}
          />
        ))}
      </div>

      {/* Complete button */}
      <div className="mt-6 pb-4">
        <button
          onClick={handleComplete}
          className="w-full rounded-xl bg-green-500 py-4 font-bold text-white transition-opacity active:opacity-80"
        >
          Finish Workout ✓
        </button>
      </div>

      {/* Cancel confirmation */}
      {confirming && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4">
          <div className="w-full max-w-sm rounded-2xl border border-[#2a2a2a] bg-[#141414] p-5">
            <h3 className="mb-1 font-semibold">Cancel workout?</h3>
            <p className="mb-5 text-sm text-neutral-400">Your progress will not be saved.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirming(false)}
                className="flex-1 rounded-xl border border-[#2a2a2a] py-3 text-sm font-medium text-neutral-300"
              >
                Keep going
              </button>
              <button
                onClick={handleCancel}
                className="flex-1 rounded-xl bg-red-500/10 py-3 text-sm font-medium text-red-400"
              >
                Cancel workout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
