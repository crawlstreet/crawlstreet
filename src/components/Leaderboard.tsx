import React from 'react'
import type { Agent } from '@/types'
import { formatShellBucks } from '@/utils/format'

interface LeaderboardProps {
  agents: Agent[]
  type: 'earnings' | 'days' | 'connections'
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ agents, type }) => {
  return (
    <div className="leaderboard pixel-border">
      <h3 className="font-pixel">Top Crabs</h3>
      <ul className="leaderboard-list">
        {agents.slice(0, 10).map((agent, index) => (
          <li key={agent.id} className="leaderboard-item">
            <span className="rank">#{index + 1}</span>
            <span className="name">{agent.name}</span>
            <span className="value">
              {formatShellBucks(agent.shellBucks)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
