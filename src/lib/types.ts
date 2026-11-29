export type WeightMode = 'per_dumbbell' | 'combined' | 'external_load' | 'bodyweight' | 'bodyweight_plus_load';
export type SetType = 'warmup' | 'working' | 'backoff' | 'drop' | 'failure' | 'rest_pause';
export type SessionStatus = 'in_progress' | 'review' | 'completed' | 'discarded';
export type MuscleGroup = 'Chest' | 'Back' | 'Shoulders' | 'Biceps' | 'Triceps' | 'Legs' | 'Glutes' | 'Core' | 'Cardio' | 'Other';
export type Equipment = 'Dumbbell' | 'Barbell' | 'Machine' | 'Cable' | 'Bodyweight' | 'Kettlebell' | 'Treadmill' | 'Bicycle' | 'Other';

export interface Exercise { id: string; name: string; primaryMuscle: MuscleGroup; secondaryMuscles: MuscleGroup[]; equipment: Equipment; category: 'strength' | 'cardio'; weightMode: WeightMode; defaultRestSeconds: number; archived: boolean; favorite?: boolean; custom?: boolean; }

export interface WorkoutSet {
  id: string;
  setNumber: number;
  setType: SetType;
  weight: number | null;
  weightUnit: 'kg' | 'lb';
  reps: number | null;
  durationSeconds: number | null;
  rpe: number | null;
  isCompleted: boolean;
  completedAt: string | null;
  notes?: string;
}

export interface WorkoutExercise {
  id: string;
  exerciseId: string | null;
  exerciseNameSnapshot: string;
  primaryMuscle?: MuscleGroup;
  equipment?: Equipment;
  position: number;
  weightMode: WeightMode;
  restSeconds: number;
  plannedTarget?: TemplateTarget;
  alternativeExerciseIds?: string[];
  circuit?: CircuitAssignment;
  sets: WorkoutSet[];
  notes?: string;
}

export interface CardioActivity {
  id: string;
  activityType: 'running' | 'treadmill' | 'cycling' | 'walking' | 'swimming' | 'other';
  distanceKm: number | null;
  durationSeconds: number | null;
  averageSpeedKph?: number | null;
  averagePaceSeconds?: number | null;
  inclinePercent: number | null;
  averageHeartRate: number | null;
  calories: number | null;
  notes?: string;
}

export type TemplateTarget = { kind: 'rep_range'; min: number; max: number; perSide?: boolean } | { kind: 'fixed_reps'; reps: number; perSide?: boolean } | { kind: 'duration'; seconds: number } | { kind: 'failure' };
export interface CircuitAssignment { groupId: string; rounds: number; restBetweenRoundsSeconds: number; orderInCircuit: number; }
export interface WorkoutTemplateExercise { id: string; exerciseId: string; alternativeExerciseIds?: string[]; targetSets: number; target: TemplateTarget; targetWeight: number | null; setType: SetType; restSeconds: number; weightMode: WeightMode; position: number; notes?: string; circuit?: CircuitAssignment; }
export interface WorkoutTemplateDay { id: string; dayOfWeek: number; label: string; workoutName?: string; category: 'push' | 'pull' | 'legs' | 'upper' | 'conditioning' | 'rest'; notes?: string; exercises: WorkoutTemplateExercise[]; }
export interface WorkoutTemplate { id: string; name: string; description?: string; archived: boolean; exercises: WorkoutTemplateExercise[]; days?: WorkoutTemplateDay[]; createdAt: string; }
export interface RestTimerState { id: 'rest'; exerciseId: string | null; durationSeconds: number; startedAt: string | null; remainingSeconds: number; isRunning: boolean; }

export interface WorkoutSession {
  id: string;
  title: string;
  templateId?: string | null;
  status: SessionStatus;
  startedAt: string;
  completedAt: string | null;
  exercises: WorkoutExercise[];
  cardioActivities: CardioActivity[];
  notes?: string;
  updatedAt?: string;
}
