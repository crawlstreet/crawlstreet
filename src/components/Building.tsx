import React from 'react'

interface BuildingProps {
  id: string
  name: string
  type: 'corp' | 'exchange' | 'cafe' | 'vault'
  position: { x: number; y: number }
  employees: number
}

export const Building: React.FC<BuildingProps> = ({
  id,
  name,
  type,
  position,
  employees
}) => {
  return (
    <div className="building pixel-border">
      {/* Building sprite and info */}
    </div>
  )
}
