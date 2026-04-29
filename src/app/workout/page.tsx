'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useWorkoutStore } from '@/lib/store';
import { ExerciseLog } from '@/lib/types';

function ProgressBar({ value }: { value: number }) {
  return (
    <div style={{ height: 6, background: 'var(--wb-border)', borderRadius: 'var(--wb-r-full)', overflow: 'hidden' }}>
      <div style={{ height: '100%', width: `${value * 100}%`, background: 'var(--wb-accent)', borderRadius: 'var(--wb-r-full)', transition: 'width 280ms cubic-bezier(0.2,0.8,0.2,1)' }}/>
    </div>
  );
}

function NumStepper({ value, step, suffix, onChange }: { value: number; step: number; suffix: string; onChange: (v: number) => void }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', background: 'var(--wb-bg)', borderRadius: 'var(--wb-r-sm)', border: '1px solid var(--wb-border)', height: 36, overflow: 'hidden' }}>
      <button onClick={() => onChange(Math.max(0, value - step))}
        style={{ width: 32, height: '100%', border: 'none', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--wb-ink-muted)', cursor: 'pointer', fontSize: 18, fontWeight: 300 }}>
        −
      </button>
      <div style={{ flex: 1, textAlign: 'center', fontSize: 14, fontWeight: 600, color: 'var(--wb-ink)', fontVariantNumeric: 'tabular-nums' }}>
        {value}<span style={{ fontSize: 11, color: 'var(--wb-ink-muted)', marginLeft: 2, fontWeight: 500 }}>{suffix}</span>
      </div>
      <button onClick={() => onChange(value + step)}
        style={{ width: 32, height: '100%', border: 'none', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--wb-ink-muted)', cursor: 'pointer', fontSize: 18, fontWeight: 300 }}>
        +
      </button>
    </div>
  );
}

function CheckIcon({ color = 'currentColor' }: { color?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12l5 5 11-11"/>
    </svg>
  );
}

function SetRow({ setIdx, set, onWeight, onReps, onDone }: {
  setIdx: number; set: { weight: number; reps: number; done: boolean };
  onWeight: (v: number) => void; onReps: (v: number) => void; onDone: () => void;
}) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '28px 1fr 1fr 44px', gap: 10, alignItems: 'center', padding: '8px 0', opacity: set.done ? 0.55 : 1, transition: 'opacity 200ms' }}>
      <div style={{ width: 28, height: 28, borderRadius: 'var(--wb-r-full)', background: set.done ? 'var(--wb-accent)' : 'var(--wb-bg)', border: set.done ? 'none' : '1px solid var(--wb-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: set.done ? 'var(--wb-on-accent)' : 'var(--wb-ink-muted)' }}>
        {setIdx + 1}
      </div>
      <NumStepper value={set.weight} step={2.5} suffix="kg" onChange={onWeight} />
      <NumStepper value={set.reps} step={1} suffix="r" onChange={onReps} />
      <button disabled={set.done} onClick={onDone}
        style={{ width: 44, height: 36, border: 'none', borderRadius: 'var(--wb-r-sm)', background: set.done ? 'var(--wb-accent)' : 'var(--wb-ink)', cursor: set.done ? 'default' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 160ms' }}>
        <CheckIcon color={set.done ? 'var(--wb-on-accent)' : 'var(--wb-accent)'} />
      </button>
    </div>
  );
}

function ExerciseCard({ exercise, exIdx, expanded, onToggle, onWeight, onReps, onDone }: {
  exercise: ExerciseLog; exIdx: number; expanded: boolean; onToggle: () => void;
  onWeight: (setIdx: number, v: number) => void; onReps: (setIdx: number, v: number) => void; onDone: (setIdx: number) => void;
}) {
  const completed = exercise.sets.filter(s => s.done).length;
  const allDone = completed === exercise.sets.length;

  return (
    <div style={{ background: 'var(--wb-surface)', borderRadius: 'var(--wb-r-md)', border: `1px solid ${allDone ? 'rgba(184,240,42,0.5)' : 'var(--wb-border)'}`, overflow: 'hidden', transition: 'border-color 200ms' }}>
      <div onClick={onToggle} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', cursor: 'pointer' }}>
        <div style={{ width: 32, height: 32, borderRadius: 'var(--wb-r-full)', background: allDone ? 'var(--wb-accent)' : 'var(--wb-bg)', color: allDone ? 'var(--wb-on-accent)' : 'var(--wb-ink-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
          {allDone ? <CheckIcon color="var(--wb-on-accent)" /> : exIdx + 1}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em' }}>{exercise.name}</div>
          <div style={{ fontSize: 12, color: 'var(--wb-ink-muted)', marginTop: 1 }}>{exercise.primaryMuscle} · {completed}/{exercise.sets.length} sets</div>
        </div>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--wb-ink-muted)" strokeWidth="2" strokeLinecap="round" style={{ transition: 'transform 200ms', transform: expanded ? 'rotate(180deg)' : 'none' }}>
          <path d="M6 9l6 6 6-6"/>
        </svg>
      </div>

      {expanded && (
        <div style={{ padding: '4px 16px 16px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '28px 1fr 1fr 44px', gap: 10, marginBottom: 4, fontSize: 10, fontWeight: 600, color: 'var(--wb-ink-subtle)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            <div style={{ textAlign: 'center' }}>Set</div>
            <div style={{ textAlign: 'center' }}>Weight</div>
            <div style={{ textAlign: 'center' }}>Reps</div>
            <div/>
          </div>
          {exercise.sets.map((s, i) => (
            <SetRow key={i} setIdx={i} set={s}
              onWeight={v => onWeight(i, v)} onReps={v => onReps(i, v)} onDone={() => onDone(i)} />
          ))}
          <div style={{ marginTop: 6, fontSize: 11, color: 'var(--wb-ink-subtle)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
            Last: {exercise.lastWeight === 0 ? 'Bodyweight' : `${exercise.lastWeight}kg`} × {exercise.lastReps}
          </div>
        </div>
      )}
    </div>
  );
}

function PROverlay({ pr, onDismiss }: { pr: { name: string; weight: number; reps: number } | null; onDismiss: () => void }) {
  if (!pr) return null;
  return (
    <div onClick={onDismiss} style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(20,20,15,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, animation: 'fadeIn 200ms ease-out' }}>
      <div onClick={e => e.stopPropagation()} style={{ background: 'var(--wb-ink)', color: '#fff', borderRadius: 'var(--wb-r-lg)', padding: '28px 24px', width: '100%', maxWidth: 380, textAlign: 'center', position: 'relative', overflow: 'hidden', animation: 'popIn 280ms cubic-bezier(0.2,0.9,0.3,1.2)' }}>
        <div style={{ position: 'absolute', top: -60, left: '50%', transform: 'translateX(-50%)', width: 240, height: 240, borderRadius: '50%', background: 'radial-gradient(circle, var(--wb-accent) 0%, transparent 60%)', opacity: 0.35 }}/>
        <div style={{ position: 'relative' }}>
          <div style={{ width: 64, height: 64, borderRadius: 'var(--wb-r-full)', background: 'var(--wb-accent)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="var(--wb-on-accent)" strokeWidth="2" strokeLinecap="round">
              <path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M16 4h3v3a3 3 0 0 1-3 3M8 4H5v3a3 3 0 0 0 3 3"/><path d="M10 14h4l-1 4h-2z"/><path d="M9 20h6"/>
            </svg>
          </div>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--wb-accent)', marginBottom: 6 }}>New Personal Record</div>
          <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.05 }}>{pr.name}</div>
          <div style={{ marginTop: 10, fontSize: 36, fontWeight: 800, color: 'var(--wb-accent)', fontVariantNumeric: 'tabular-nums' }}>{pr.weight}kg × {pr.reps}</div>
          <div style={{ marginTop: 10, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>That's a new best. Keep cooking.</div>
          <button onClick={onDismiss} style={{ marginTop: 18, width: '100%', height: 48, background: 'var(--wb-accent)', color: 'var(--wb-on-accent)', border: 'none', borderRadius: 'var(--wb-r-md)', fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>
            Keep going
          </button>
        </div>
      </div>
    </div>
  );
}

export default function WorkoutPage() {
  const router = useRouter();
  const { hydrated, activeSession, startWorkout, updateSetField, completeSet, completeWorkout, cancelWorkout } = useWorkoutStore();
  const [expandedIdx, setExpandedIdx] = useState<number | null>(0);
  const [pr, setPr] = useState<{ name: string; weight: number; reps: number } | null>(null);
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    if (hydrated && !activeSession) startWorkout();
  }, [hydrated, activeSession, startWorkout]);

  if (!hydrated || !activeSession) {
    return <div style={{ display: 'flex', minHeight: '100dvh', alignItems: 'center', justifyContent: 'center', color: 'var(--wb-ink-subtle)' }}>Loading…</div>;
  }

  const totalSets = activeSession.exercises.reduce((a, ex) => a + ex.sets.length, 0);
  const doneSets = activeSession.exercises.reduce((a, ex) => a + ex.sets.filter(s => s.done).length, 0);
  const progress = totalSets > 0 ? doneSets / totalSets : 0;

  function handleCompleteSet(exIdx: number, setIdx: number) {
    const ex = activeSession!.exercises[exIdx];
    const s = ex.sets[setIdx];
    if (s.done) return;
    const willBePR = s.weight > ex.lastWeight && s.weight > 0;
    completeSet(exIdx, setIdx);
    if (willBePR) setPr({ name: ex.name, weight: s.weight, reps: s.reps });
    // auto-advance to next exercise
    const allSetsDone = ex.sets.every((set, i) => i === setIdx ? true : set.done);
    if (allSetsDone && exIdx < activeSession!.exercises.length - 1) {
      setTimeout(() => setExpandedIdx(exIdx + 1), 300);
    }
  }

  function handleFinish() {
    completeWorkout();
    router.push('/');
  }

  function handleCancel() {
    cancelWorkout();
    router.push('/');
  }

  const elapsed = Math.round((Date.now() - activeSession.startedAt) / 60000);

  return (
    <div style={{ minHeight: '100dvh', background: 'var(--wb-bg)' }}>
      {/* Top bar */}
      <div style={{ padding: '20px 20px 12px', borderBottom: '1px solid var(--wb-border-soft)', position: 'sticky', top: 0, background: 'var(--wb-bg)', zIndex: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--wb-ink-muted)', marginBottom: 4 }}>In progress · {elapsed}min</div>
            <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em' }}>{activeSession.dayType} day</div>
          </div>
          <button onClick={() => setConfirming(true)}
            style={{ width: 36, height: 36, borderRadius: 'var(--wb-r-full)', background: 'var(--wb-bg)', border: '1px solid var(--wb-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--wb-ink-muted)', fontSize: 18, cursor: 'pointer' }}>
            ×
          </button>
        </div>
        <ProgressBar value={progress} />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 12 }}>
          <span style={{ color: 'var(--wb-ink-muted)', fontVariantNumeric: 'tabular-nums' }}>{doneSets}/{totalSets} sets</span>
          <span style={{ color: 'var(--wb-accent-deep)', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{Math.round(progress * 100)}%</span>
        </div>
      </div>

      {/* Exercises */}
      <div style={{ padding: '12px 20px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {activeSession.exercises.map((ex, i) => (
          <ExerciseCard key={ex.exerciseId} exercise={ex} exIdx={i}
            expanded={expandedIdx === i}
            onToggle={() => setExpandedIdx(expandedIdx === i ? null : i)}
            onWeight={(setIdx, v) => updateSetField(i, setIdx, 'weight', v)}
            onReps={(setIdx, v) => updateSetField(i, setIdx, 'reps', v)}
            onDone={(setIdx) => handleCompleteSet(i, setIdx)}
          />
        ))}

        <button onClick={handleFinish}
          style={{ marginTop: 10, width: '100%', height: 56, background: progress >= 0.99 ? 'var(--wb-accent)' : 'var(--wb-ink)', color: progress >= 0.99 ? 'var(--wb-on-accent)' : '#fff', border: 'none', borderRadius: 'var(--wb-r-md)', fontSize: 16, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: progress >= 0.99 ? 'var(--wb-sh-accent)' : 'var(--wb-sh-2)', transition: 'background 300ms' }}>
          Finish Workout
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </button>
      </div>

      {/* Cancel confirm */}
      {confirming && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(20,20,15,0.5)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', padding: 16 }}>
          <div style={{ width: '100%', maxWidth: 430, background: 'var(--wb-surface)', borderRadius: 'var(--wb-r-lg)', padding: 24 }}>
            <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>Cancel workout?</div>
            <div style={{ fontSize: 14, color: 'var(--wb-ink-muted)', marginBottom: 20 }}>Your progress won't be saved.</div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setConfirming(false)} style={{ flex: 1, height: 48, border: '1px solid var(--wb-border)', borderRadius: 'var(--wb-r-md)', background: 'transparent', fontSize: 15, fontWeight: 600, color: 'var(--wb-ink)', cursor: 'pointer' }}>Keep going</button>
              <button onClick={handleCancel} style={{ flex: 1, height: 48, border: 'none', borderRadius: 'var(--wb-r-md)', background: 'var(--wb-pr-wash)', fontSize: 15, fontWeight: 600, color: 'var(--wb-pr)', cursor: 'pointer' }}>Cancel workout</button>
            </div>
          </div>
        </div>
      )}

      <PROverlay pr={pr} onDismiss={() => setPr(null)} />
    </div>
  );
}
