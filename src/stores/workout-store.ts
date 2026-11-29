import { create } from 'zustand';
import type { WorkoutSession } from '@/lib/types';

type WorkoutState = {
  activeSession: WorkoutSession | null;
  setActiveSession: (session: WorkoutSession | null) => void;
};

// UI state only. Persist durable workout records through Dexie, not only Zustand memory.
export const useWorkoutStore = create<WorkoutState>((set) => ({
  activeSession: null,
  setActiveSession: (activeSession) => set({ activeSession }),
}));
