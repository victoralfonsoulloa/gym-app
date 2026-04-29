import { WorkoutPlan } from './types';

export const PPL_ROUTINE: WorkoutPlan[] = [
  {
    type: 'Push',
    description: 'Chest · Shoulders · Triceps',
    exercises: [
      { id: 'bench-press', name: 'Barbell Bench Press', targetSets: 4, targetReps: '5–8', primaryMuscle: 'Chest' },
      { id: 'ohp', name: 'Overhead Press', targetSets: 3, targetReps: '6–10', primaryMuscle: 'Shoulders' },
      { id: 'incline-db', name: 'Incline Dumbbell Press', targetSets: 3, targetReps: '10–12', primaryMuscle: 'Chest' },
      { id: 'lateral-raise', name: 'Cable Lateral Raises', targetSets: 3, targetReps: '15–20', primaryMuscle: 'Shoulders' },
      { id: 'tricep-pushdown', name: 'Tricep Rope Pushdown', targetSets: 3, targetReps: '12–15', primaryMuscle: 'Triceps' },
      { id: 'overhead-tri', name: 'Overhead Tricep Extension', targetSets: 2, targetReps: '12–15', primaryMuscle: 'Triceps' },
    ],
  },
  {
    type: 'Pull',
    description: 'Back · Biceps · Rear Delts',
    exercises: [
      { id: 'deadlift', name: 'Deadlift', targetSets: 3, targetReps: '4–6', primaryMuscle: 'Back' },
      { id: 'lat-pulldown', name: 'Lat Pulldown', targetSets: 4, targetReps: '8–12', primaryMuscle: 'Back' },
      { id: 'barbell-row', name: 'Barbell Row', targetSets: 3, targetReps: '8–10', primaryMuscle: 'Back' },
      { id: 'face-pulls', name: 'Face Pulls', targetSets: 3, targetReps: '15–20', primaryMuscle: 'Rear Delts' },
      { id: 'barbell-curl', name: 'Barbell Curl', targetSets: 3, targetReps: '10–12', primaryMuscle: 'Biceps' },
      { id: 'hammer-curl', name: 'Hammer Curls', targetSets: 2, targetReps: '12–15', primaryMuscle: 'Biceps' },
    ],
  },
  {
    type: 'Legs',
    description: 'Quads · Hamstrings · Glutes · Calves',
    exercises: [
      { id: 'squat', name: 'Barbell Squat', targetSets: 4, targetReps: '5–8', primaryMuscle: 'Quads' },
      { id: 'rdl', name: 'Romanian Deadlift', targetSets: 3, targetReps: '8–12', primaryMuscle: 'Hamstrings' },
      { id: 'leg-press', name: 'Leg Press', targetSets: 3, targetReps: '10–12', primaryMuscle: 'Quads' },
      { id: 'leg-curl', name: 'Leg Curl', targetSets: 3, targetReps: '12–15', primaryMuscle: 'Hamstrings' },
      { id: 'leg-extension', name: 'Leg Extension', targetSets: 3, targetReps: '12–15', primaryMuscle: 'Quads' },
      { id: 'calf-raise', name: 'Calf Raises', targetSets: 4, targetReps: '15–20', primaryMuscle: 'Calves' },
    ],
  },
];

export const DAY_COLORS: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  Push: {
    bg: 'bg-red-500/10',
    text: 'text-red-400',
    border: 'border-red-500/20',
    dot: 'bg-red-500',
  },
  Pull: {
    bg: 'bg-blue-500/10',
    text: 'text-blue-400',
    border: 'border-blue-500/20',
    dot: 'bg-blue-500',
  },
  Legs: {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-400',
    border: 'border-emerald-500/20',
    dot: 'bg-emerald-500',
  },
};
