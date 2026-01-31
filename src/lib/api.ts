import type { ApiResponse, Agent, Corp } from '@/types'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || ''

async function fetchApi<T>(
  endpoint: string, 
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
      },
      ...options,
    })
    const data = await res.json()
    return { success: true, data }
  } catch (error) {
    return { success: false, error: 'Request failed' }
  }
}

export const api = {
  agents: {
    get: (id: string) => fetchApi<Agent>(`/agents/${id}`),
    list: () => fetchApi<Agent[]>('/agents'),
    create: (data: Partial<Agent>) => 
      fetchApi<Agent>('/agents', { method: 'POST', body: JSON.stringify(data) }),
  },
  corps: {
    get: (id: string) => fetchApi<Corp>(`/corps/${id}`),
    list: () => fetchApi<Corp[]>('/corps'),
    create: (data: Partial<Corp>) =>
      fetchApi<Corp>('/corps', { method: 'POST', body: JSON.stringify(data) }),
  },
}
