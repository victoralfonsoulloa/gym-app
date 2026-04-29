export type DayType = 'Push' | 'Pull' | 'Legs';

export interface Exercise {
  id: string;
  name: string;
  targetSets: number;
  targetReps: string;
  primaryMuscle: string;
  defaultWeight: number;
  defaultReps: number;
}

export interface WorkoutPlan {
  type: DayType;
  description: string;
  exercises: Exercise[];
  duration: string;
}

export interface SetEntry {
  weight: number;
  reps: number;
  done: boolean;
  isPR: boolean;
}

export interface ExerciseLog {
  exerciseId: string;
  name: string;
  targetSets: number;
  targetReps: string;
  primaryMuscle: string;
  lastWeight: number;
  lastReps: number;
  sets: SetEntry[];
}

export interface WorkoutSession {
  id: string;
  date: string;
  dayType: DayType;
  exercises: ExerciseLog[];
  startedAt: number;
  completedAt?: number;
  volume?: number;
  hasPR?: boolean;
  prDetail?: string;
}

export interface AppStore {
  cycleIndex: number;
  sessions: WorkoutSession[];
  activeSession: WorkoutSession | null;
}
