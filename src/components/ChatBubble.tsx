import React from 'react'
import { motion } from 'framer-motion'

interface ChatBubbleProps {
  message: string
  agentName: string
  position: { x: number; y: number }
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  message,
  agentName,
  position
}) => {
  return (
    <motion.div
      className="chat-bubble pixel-border"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      style={{ left: position.x, top: position.y }}
    >
      <span className="agent">{agentName}:</span>
      <span className="message">{message}</span>
    </motion.div>
  )
}
