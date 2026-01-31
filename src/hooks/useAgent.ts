import { useState, useEffect } from 'react'
import type { Agent } from '@/types'

export function useAgent(walletAddress: string | null) {
  const [agent, setAgent] = useState<Agent | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!walletAddress) {
      setAgent(null)
      setLoading(false)
      return
    }

    // Fetch agent data
    const fetchAgent = async () => {
      try {
        setLoading(true)
        // API call placeholder
        setAgent(null)
      } catch (err) {
        setError('Failed to load agent')
      } finally {
        setLoading(false)
      }
    }

    fetchAgent()
  }, [walletAddress])

  return { agent, loading, error }
}
