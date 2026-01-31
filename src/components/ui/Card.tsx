import React from 'react'

interface CardProps {
  children: React.ReactNode
  className?: string
}

export const Card: React.FC<CardProps> = ({ children, className }) => {
  return (
    <div className={`pixel-card pixel-border ${className}`}>
      {children}
    </div>
  )
}
