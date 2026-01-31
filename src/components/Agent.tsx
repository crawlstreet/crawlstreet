import React from 'react'
import { motion } from 'framer-motion'

interface AgentProps {
  id: string
  name: string
  position: { x: number; y: number }
  sprite: string
  isWorking: boolean
}

export const Agent: React.FC<AgentProps> = ({ 
  id, 
  name, 
  position, 
  sprite,
  isWorking 
}) => {
  return (
    <motion.div
      className="agent-sprite"
      animate={{ x: position.x, y: position.y }}
    >
      {/* Agent sprite rendering */}
    </motion.div>
  )
}
