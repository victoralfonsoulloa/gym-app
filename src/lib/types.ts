export type DayType = 'Push' | 'Pull' | 'Legs';

export interface Exercise {
  id: string;
  name: string;
  targetSets: number;
  targetReps: string;
  primaryMuscle: string;
}

export interface WorkoutPlan {
  type: DayType;
  description: string;
  exercises: Exercise[];
}

export interface SetEntry {
  weight: string;
  reps: string;
  completed: boolean;
}

export interface ExerciseLog {
  exerciseId: string;
  name: string;
  targetSets: number;
  targetReps: string;
  primaryMuscle: string;
  sets: SetEntry[];
}

export interface WorkoutSession {
  id: string;
  date: string;
  dayType: DayType;
  exercises: ExerciseLog[];
  startedAt: number;
  completedAt?: number;
}

export interface AppStore {
  cycleIndex: number;
  sessions: WorkoutSession[];
  activeSession: WorkoutSession | null;
}
