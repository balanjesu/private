import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'New Buddha - Massage Wellness',
  description: 'Your sanctuary of wellness and relaxation',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
