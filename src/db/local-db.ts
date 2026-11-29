import Dexie, { type EntityTable } from 'dexie';
import type { Exercise, RestTimerState, WorkoutSession, WorkoutTemplate } from '@/lib/types';

class ReplogDatabase extends Dexie {
  workoutSessions!: EntityTable<WorkoutSession, 'id'>;
  exercises!: EntityTable<Exercise, 'id'>;
  templates!: EntityTable<WorkoutTemplate, 'id'>;
  timer!: EntityTable<RestTimerState, 'id'>;

  constructor() {
    super('replog-local');
    this.version(1).stores({
      workoutSessions: 'id, status, startedAt, completedAt',
    });
    this.version(2).stores({ workoutSessions: 'id, status, startedAt, completedAt', exercises: 'id, name, primaryMuscle, equipment, archived, favorite', templates: 'id, name, archived, createdAt', timer: 'id' });
  }
}

export const localDb = new ReplogDatabase();
