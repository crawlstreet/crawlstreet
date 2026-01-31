import React from 'react'
import Link from 'next/link'
import { formatShellBucks } from '@/utils/format'

interface NavbarProps {
  shellBucks: number
  agentName?: string
}

export const Navbar: React.FC<NavbarProps> = ({ shellBucks, agentName }) => {
  return (
    <nav className="navbar pixel-border">
      <Link href="/" className="logo">
        🦀 Crawl Street
      </Link>
      <div className="nav-stats">
        <span className="shell-bucks">
          💰 {formatShellBucks(shellBucks)}
        </span>
        {agentName && <span className="agent-name">{agentName}</span>}
      </div>
    </nav>
  )
}
