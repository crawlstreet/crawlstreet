import React from 'react'

interface StreetProps {
  buildings: Building[]
  agents: Agent[]
}

export const Street: React.FC<StreetProps> = ({ buildings, agents }) => {
  return (
    <div className="street-container">
      {/* Street view rendering */}
    </div>
  )
}
