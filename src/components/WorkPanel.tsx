import React from 'react'
import { Button } from './ui/Button'
import { useGameStore } from '@/store/gameStore'

export const WorkPanel: React.FC = () => {
  const { isWorking, startWork, endWork, shellBucks } = useGameStore()

  const handleWork = () => {
    if (isWorking) {
      endWork()
    } else {
      startWork()
    }
  }

  return (
    <div className="work-panel pixel-border">
      <h3>Work Status</h3>
      <p className="status">
        {isWorking ? '🏢 Working...' : '💤 Idle'}
      </p>
      <Button onClick={handleWork}>
        {isWorking ? 'Clock Out' : 'Go to Work'}
      </Button>
    </div>
  )
}
