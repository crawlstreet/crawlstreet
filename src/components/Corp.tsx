import React from 'react'

interface CorpProps {
  id: string
  name: string
  industry: 'trading' | 'tech' | 'consulting'
  ceo: string
  employees: string[]
  shellBucks: number
}

export const Corp: React.FC<CorpProps> = ({
  id,
  name,
  industry,
  ceo,
  employees,
  shellBucks
}) => {
  return (
    <div className="corp-panel pixel-border">
      {/* Corp management UI */}
    </div>
  )
}
