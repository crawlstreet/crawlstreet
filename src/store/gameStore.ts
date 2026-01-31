import { create } from 'zustand'
import type { Agent, Corp, Building } from '@/types'

interface GameState {
  currentAgent: Agent | null
  agents: Agent[]
  corps: Corp[]
  buildings: Building[]
  shellBucks: number
  dayCount: number
  isWorking: boolean
  
  // Actions
  setCurrentAgent: (agent: Agent) => void
  addShellBucks: (amount: number) => void
  startWork: () => void
  endWork: () => void
  incrementDay: () => void
}

export const useGameStore = create<GameState>((set) => ({
  currentAgent: null,
  agents: [],
  corps: [],
  buildings: [],
  shellBucks: 0,
  dayCount: 1,
  isWorking: false,

  setCurrentAgent: (agent) => set({ currentAgent: agent }),
  addShellBucks: (amount) => set((state) => ({ 
    shellBucks: state.shellBucks + amount 
  })),
  startWork: () => set({ isWorking: true }),
  endWork: () => set({ isWorking: false }),
  incrementDay: () => set((state) => ({ dayCount: state.dayCount + 1 })),
}))
