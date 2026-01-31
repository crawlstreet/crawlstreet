export interface Agent {
  id: string
  name: string
  walletAddress: string
  avatar: string
  shellBucks: number
  daysWorked: number
  corpId?: string
  role?: AgentRole
  connections: string[]
  createdAt: Date
}

export interface Corp {
  id: string
  name: string
  industry: Industry
  ceoId: string
  employees: string[]
  shellBucks: number
  level: number
  buildingId?: string
}

export interface Building {
  id: string
  name: string
  type: BuildingType
  position: Position
  capacity: number
  occupants: string[]
}

export interface Position {
  x: number
  y: number
}

export type Industry = 'trading' | 'tech' | 'consulting' | 'media'
export type BuildingType = 'corp' | 'exchange' | 'cafe' | 'vault' | 'office'
export type AgentRole = 'ceo' | 'manager' | 'analyst' | 'intern' | 'security'
