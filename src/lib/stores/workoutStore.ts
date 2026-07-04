import { create } from 'zustand'
import { WorkoutSession, SetLog, Exercise } from '@/lib/types'

interface ActiveSet {
  exercise: Exercise
  sets: SetLog[]
}

interface WorkoutStore {
  activeSession: WorkoutSession | null
  activeSets: ActiveSet[]
  restTimerSeconds: number
  restTimerActive: boolean

  startSession: () => void
  endSession: () => void
  addSet: (set: SetLog, exercise: Exercise) => void
  startRestTimer: (seconds: number) => void
  stopRestTimer: () => void
  tickTimer: () => void
}

export const useWorkoutStore = create<WorkoutStore>((set, get) => ({
  activeSession: null,
  activeSets: [],
  restTimerSeconds: 0,
  restTimerActive: false,

  startSession: () => set({
    activeSession: {
      id: crypto.randomUUID(),
      user_id: '',
      date: new Date().toISOString().split('T')[0],
      sets: [],
      created_at: new Date().toISOString(),
    },
    activeSets: [],
  }),

  endSession: () => set({ activeSession: null, activeSets: [], restTimerActive: false }),

  addSet: (newSet, exercise) => set((state) => {
    const existing = state.activeSets.find(a => a.exercise.id === exercise.id)
    if (existing) {
      return {
        activeSets: state.activeSets.map(a =>
          a.exercise.id === exercise.id
            ? { ...a, sets: [...a.sets, newSet] }
            : a
        )
      }
    }
    return { activeSets: [...state.activeSets, { exercise, sets: [newSet] }] }
  }),

  startRestTimer: (seconds) => set({ restTimerSeconds: seconds, restTimerActive: true }),
  stopRestTimer: () => set({ restTimerActive: false, restTimerSeconds: 0 }),
  tickTimer: () => set((state) => {
    if (state.restTimerSeconds <= 1) return { restTimerActive: false, restTimerSeconds: 0 }
    return { restTimerSeconds: state.restTimerSeconds - 1 }
  }),
}))
