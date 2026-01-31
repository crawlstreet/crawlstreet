import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div className="modal-overlay">
          <div className="modal-content pixel-border">
            <h2>{title}</h2>
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
