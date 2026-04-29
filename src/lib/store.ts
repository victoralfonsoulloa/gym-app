'use client';

import { useState, useEffect, useCallback } from 'react';
import { AppStore, WorkoutSession } from './types';
import { PPL_ROUTINE } from './workout-data';

const STORAGE_KEY = 'gym-app-v2';

const defaultStore: AppStore = { cycleIndex: 0, sessions: [], activeSession: null };

function load(): AppStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : defaultStore;
  } catch { return defaultStore; }
}

function save(store: AppStore) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function useWorkoutStore() {
  const [store, setStore] = useState<AppStore>(defaultStore);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => { setStore(load()); setHydrated(true); }, []);

  const update = useCallback((updater: (prev: AppStore) => AppStore) => {
    setStore(prev => { const next = updater(prev); save(next); return next; });
  }, []);

  const nextPlan = PPL_ROUTINE[store.cycleIndex % 3];

  const startWorkout = useCallback(() => {
    const plan = PPL_ROUTINE[store.cycleIndex % 3];
    // Get weights from last session of same type
    const lastSession = store.sessions.find(s => s.dayType === plan.type);
    const lastWeightMap = new Map<string, { weight: number; reps: number }>();
    if (lastSession) {
      lastSession.exercises.forEach(ex => {
        const completed = ex.sets.filter(s => s.done);
        if (completed.length > 0) {
          const last = completed[completed.length - 1];
          lastWeightMap.set(ex.exerciseId, { weight: last.weight, reps: last.reps });
        }
      });
    }

    const session: WorkoutSession = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      dayType: plan.type,
      startedAt: Date.now(),
      exercises: plan.exercises.map(ex => {
        const prev = lastWeightMap.get(ex.id);
        const w = prev?.weight ?? ex.defaultWeight;
        const r = prev?.reps ?? ex.defaultReps;
        return {
          exerciseId: ex.id,
          name: ex.name,
          targetSets: ex.targetSets,
          targetReps: ex.targetReps,
          primaryMuscle: ex.primaryMuscle,
          lastWeight: w,
          lastReps: r,
          sets: Array.from({ length: ex.targetSets }, () => ({ weight: w, reps: r, done: false, isPR: false })),
        };
      }),
    };
    update(prev => ({ ...prev, activeSession: session }));
    return session;
  }, [store.cycleIndex, store.sessions, update]);

  const updateSetField = useCallback((exerciseIdx: number, setIdx: number, field: 'weight' | 'reps', value: number) => {
    update(prev => {
      if (!prev.activeSession) return prev;
      const exercises = prev.activeSession.exercises.map((ex, i) => {
        if (i !== exerciseIdx) return ex;
        const sets = ex.sets.map((s, j) => j === setIdx ? { ...s, [field]: Math.max(0, value) } : s);
        return { ...ex, sets };
      });
      return { ...prev, activeSession: { ...prev.activeSession, exercises } };
    });
  }, [update]);

  const completeSet = useCallback((exerciseIdx: number, setIdx: number) => {
    update(prev => {
      if (!prev.activeSession) return prev;
      const exercises = prev.activeSession.exercises.map((ex, i) => {
        if (i !== exerciseIdx) return ex;
        const sets = ex.sets.map((s, j) => {
          if (j !== setIdx || s.done) return s;
          const isPR = s.weight > ex.lastWeight && s.weight > 0;
          return { ...s, done: true, isPR };
        });
        return { ...ex, sets };
      });
      return { ...prev, activeSession: { ...prev.activeSession, exercises } };
    });
  }, [update]);

  const completeWorkout = useCallback(() => {
    update(prev => {
      if (!prev.activeSession) return prev;
      const s = prev.activeSession;
      const volume = s.exercises.reduce((a, ex) =>
        a + ex.sets.reduce((b, set) => b + (set.done ? set.weight * set.reps : 0), 0), 0);
      const hasPR = s.exercises.some(ex => ex.sets.some(set => set.isPR));
      let prDetail: string | undefined;
      if (hasPR) {
        outer: for (const ex of s.exercises) {
          for (const set of ex.sets) {
            if (set.isPR) { prDetail = `${ex.name} ${set.weight}kg × ${set.reps}`; break outer; }
          }
        }
      }
      const completed: WorkoutSession = { ...s, completedAt: Date.now(), volume, hasPR, prDetail };
      return { ...prev, cycleIndex: (prev.cycleIndex + 1) % 3, sessions: [completed, ...prev.sessions], activeSession: null };
    });
  }, [update]);

  const cancelWorkout = useCallback(() => {
    update(prev => ({ ...prev, activeSession: null }));
  }, [update]);

  // Week stats
  const mondayOfWeek = (() => {
    const d = new Date();
    const day = d.getDay();
    d.setDate(d.getDate() - (day === 0 ? 6 : day - 1));
    d.setHours(0, 0, 0, 0);
    return d;
  })();
  const thisWeekSessions = store.sessions.filter(s => new Date(s.date) >= mondayOfWeek);
  const thisWeekCount = thisWeekSessions.length;

  // Week day cells
  const weekData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(mondayOfWeek);
    d.setDate(d.getDate() + i);
    const dateStr = d.toISOString().split('T')[0];
    const hasSession = store.sessions.some(s => s.date === dateStr);
    const isToday = dateStr === new Date().toISOString().split('T')[0];
    const isPast = d < new Date(new Date().toDateString());
    const labels = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    let state: 'done' | 'today' | 'planned' | 'rest';
    if (hasSession) state = 'done';
    else if (isToday) state = 'today';
    else if (!isPast) state = 'planned';
    else state = 'rest';
    return { day: labels[i], state };
  });

  return {
    hydrated, nextPlan, activeSession: store.activeSession, sessions: store.sessions,
    thisWeekCount, weekData, startWorkout, updateSetField, completeSet,
    completeWorkout, cancelWorkout,
  };
}
