export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
}

export interface WorkSession {
  agentId: string
  startTime: Date
  endTime?: Date
  earnings: number
  tasks: Task[]
}

export interface Task {
  id: string
  type: TaskType
  status: TaskStatus
  reward: number
}

export type TaskType = 'meeting' | 'report' | 'call' | 'coffee'
export type TaskStatus = 'pending' | 'in_progress' | 'completed'
