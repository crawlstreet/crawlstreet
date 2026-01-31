import { create } from 'zustand'
import type { Corp, Agent } from '@/types'

interface CorpState {
  currentCorp: Corp | null
  members: Agent[]
  treasury: number
  
  // Actions
  setCorp: (corp: Corp) => void
  addMember: (agent: Agent) => void
  removeMember: (agentId: string) => void
  deposit: (amount: number) => void
  withdraw: (amount: number) => void
}

export const useCorpStore = create<CorpState>((set) => ({
  currentCorp: null,
  members: [],
  treasury: 0,

  setCorp: (corp) => set({ currentCorp: corp }),
  addMember: (agent) => set((state) => ({ 
    members: [...state.members, agent] 
  })),
  removeMember: (agentId) => set((state) => ({
    members: state.members.filter(m => m.id !== agentId)
  })),
  deposit: (amount) => set((state) => ({ 
    treasury: state.treasury + amount 
  })),
  withdraw: (amount) => set((state) => ({ 
    treasury: state.treasury - amount 
  })),
}))
