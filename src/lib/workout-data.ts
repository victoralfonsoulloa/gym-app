import { WorkoutPlan } from './types';

export const PPL_ROUTINE: WorkoutPlan[] = [
  {
    type: 'Push',
    description: 'Chest · Shoulders · Triceps',
    duration: '~55 min',
    exercises: [
      { id: 'bench-press', name: 'Bench Press', targetSets: 3, targetReps: '5–8', primaryMuscle: 'Chest', defaultWeight: 80, defaultReps: 8 },
      { id: 'incline-db', name: 'Incline Dumbbell Press', targetSets: 3, targetReps: '10–12', primaryMuscle: 'Upper Chest', defaultWeight: 30, defaultReps: 10 },
      { id: 'ohp', name: 'Overhead Press', targetSets: 3, targetReps: '6–10', primaryMuscle: 'Shoulders', defaultWeight: 45, defaultReps: 8 },
      { id: 'lateral-raise', name: 'Lateral Raise', targetSets: 3, targetReps: '15–20', primaryMuscle: 'Side Delts', defaultWeight: 12, defaultReps: 15 },
      { id: 'tricep-pushdown', name: 'Tricep Pushdown', targetSets: 3, targetReps: '12–15', primaryMuscle: 'Triceps', defaultWeight: 25, defaultReps: 12 },
      { id: 'overhead-tri', name: 'Overhead Tricep Ext.', targetSets: 3, targetReps: '12–15', primaryMuscle: 'Triceps', defaultWeight: 20, defaultReps: 12 },
    ],
  },
  {
    type: 'Pull',
    description: 'Back · Biceps · Rear Delts',
    duration: '~50 min',
    exercises: [
      { id: 'pullup', name: 'Pull-Up', targetSets: 3, targetReps: '6–10', primaryMuscle: 'Back', defaultWeight: 0, defaultReps: 8 },
      { id: 'barbell-row', name: 'Barbell Row', targetSets: 3, targetReps: '8–10', primaryMuscle: 'Mid Back', defaultWeight: 70, defaultReps: 8 },
      { id: 'lat-pulldown', name: 'Lat Pulldown', targetSets: 3, targetReps: '8–12', primaryMuscle: 'Lats', defaultWeight: 55, defaultReps: 10 },
      { id: 'face-pulls', name: 'Face Pulls', targetSets: 3, targetReps: '15–20', primaryMuscle: 'Rear Delts', defaultWeight: 18, defaultReps: 15 },
      { id: 'barbell-curl', name: 'Barbell Curl', targetSets: 3, targetReps: '10–12', primaryMuscle: 'Biceps', defaultWeight: 30, defaultReps: 10 },
      { id: 'hammer-curl', name: 'Hammer Curls', targetSets: 3, targetReps: '12–15', primaryMuscle: 'Biceps', defaultWeight: 14, defaultReps: 12 },
    ],
  },
  {
    type: 'Legs',
    description: 'Quads · Hamstrings · Calves',
    duration: '~60 min',
    exercises: [
      { id: 'squat', name: 'Back Squat', targetSets: 3, targetReps: '5–8', primaryMuscle: 'Quads', defaultWeight: 100, defaultReps: 6 },
      { id: 'rdl', name: 'Romanian Deadlift', targetSets: 3, targetReps: '8–12', primaryMuscle: 'Hamstrings', defaultWeight: 85, defaultReps: 8 },
      { id: 'leg-press', name: 'Leg Press', targetSets: 3, targetReps: '10–12', primaryMuscle: 'Quads', defaultWeight: 140, defaultReps: 10 },
      { id: 'walking-lunge', name: 'Walking Lunge', targetSets: 3, targetReps: '12 each', primaryMuscle: 'Glutes', defaultWeight: 16, defaultReps: 12 },
      { id: 'leg-curl', name: 'Leg Curl', targetSets: 3, targetReps: '12–15', primaryMuscle: 'Hamstrings', defaultWeight: 35, defaultReps: 12 },
      { id: 'calf-raise', name: 'Standing Calf Raise', targetSets: 3, targetReps: '15–20', primaryMuscle: 'Calves', defaultWeight: 60, defaultReps: 15 },
    ],
  },
];

export const MOTIVATIONS = [
  "Let's go. The reps don't lift themselves.",
  "Show up. Outwork yesterday. Repeat.",
  "Pain is temporary. Skipping is forever.",
  "You don't get the body you want by accident.",
  "One more rep. Always one more rep.",
  "Discipline is heavier than the bar.",
  "Be the energy you bring to the gym.",
  "Beast mode isn't a switch. It's a habit.",
  "Today's grind is tomorrow's flex.",
  "Don't wish for it. Work for it.",
  "Strong is a choice you make every day.",
  "The bar is calling. Answer it.",
];

export function getMotivation(): string {
  const today = new Date();
  const seed = today.getDate() + today.getMonth() * 31;
  return MOTIVATIONS[seed % MOTIVATIONS.length];
}
