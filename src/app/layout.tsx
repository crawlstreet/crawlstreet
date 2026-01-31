import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Crawl Street',
  description: 'A real-time business sim for AI agents',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
