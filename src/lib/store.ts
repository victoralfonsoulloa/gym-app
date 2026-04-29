'use client';

import { useState, useEffect, useCallback } from 'react';
import { AppStore, WorkoutSession } from './types';
import { PPL_ROUTINE } from './workout-data';

const STORAGE_KEY = 'gym-app-v1';

const defaultStore: AppStore = {
  cycleIndex: 0,
  sessions: [],
  activeSession: null,
};

function load(): AppStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : defaultStore;
  } catch {
    return defaultStore;
  }
}

function save(store: AppStore) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function useWorkoutStore() {
  const [store, setStore] = useState<AppStore>(defaultStore);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setStore(load());
    setHydrated(true);
  }, []);

  const update = useCallback((updater: (prev: AppStore) => AppStore) => {
    setStore(prev => {
      const next = updater(prev);
      save(next);
      return next;
    });
  }, []);

  const nextPlan = PPL_ROUTINE[store.cycleIndex % 3];

  const startWorkout = useCallback(() => {
    const plan = PPL_ROUTINE[store.cycleIndex % 3];
    const session: WorkoutSession = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      dayType: plan.type,
      startedAt: Date.now(),
      exercises: plan.exercises.map(ex => ({
        exerciseId: ex.id,
        name: ex.name,
        targetSets: ex.targetSets,
        targetReps: ex.targetReps,
        primaryMuscle: ex.primaryMuscle,
        sets: Array.from({ length: ex.targetSets }, () => ({
          weight: '',
          reps: '',
          completed: false,
        })),
      })),
    };
    update(prev => ({ ...prev, activeSession: session }));
    return session;
  }, [store.cycleIndex, update]);

  const updateSet = useCallback(
    (exerciseIdx: number, setIdx: number, field: 'weight' | 'reps', value: string) => {
      update(prev => {
        if (!prev.activeSession) return prev;
        const exercises = prev.activeSession.exercises.map((ex, i) => {
          if (i !== exerciseIdx) return ex;
          const sets = ex.sets.map((s, j) =>
            j === setIdx ? { ...s, [field]: value } : s
          );
          return { ...ex, sets };
        });
        return { ...prev, activeSession: { ...prev.activeSession, exercises } };
      });
    },
    [update]
  );

  const toggleSet = useCallback((exerciseIdx: number, setIdx: number) => {
    update(prev => {
      if (!prev.activeSession) return prev;
      const exercises = prev.activeSession.exercises.map((ex, i) => {
        if (i !== exerciseIdx) return ex;
        const sets = ex.sets.map((s, j) =>
          j === setIdx ? { ...s, completed: !s.completed } : s
        );
        return { ...ex, sets };
      });
      return { ...prev, activeSession: { ...prev.activeSession, exercises } };
    });
  }, [update]);

  const completeWorkout = useCallback(() => {
    update(prev => {
      if (!prev.activeSession) return prev;
      const completed: WorkoutSession = { ...prev.activeSession, completedAt: Date.now() };
      return {
        ...prev,
        cycleIndex: (prev.cycleIndex + 1) % 3,
        sessions: [completed, ...prev.sessions],
        activeSession: null,
      };
    });
  }, [update]);

  const cancelWorkout = useCallback(() => {
    update(prev => ({ ...prev, activeSession: null }));
  }, [update]);

  const weekStart = (() => {
    const d = new Date();
    d.setDate(d.getDate() - d.getDay());
    d.setHours(0, 0, 0, 0);
    return d;
  })();

  const thisWeekCount = store.sessions.filter(
    s => new Date(s.date) >= weekStart
  ).length;

  return {
    hydrated,
    nextPlan,
    activeSession: store.activeSession,
    sessions: store.sessions,
    thisWeekCount,
    startWorkout,
    updateSet,
    toggleSet,
    completeWorkout,
    cancelWorkout,
  };
}
