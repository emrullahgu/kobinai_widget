import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'KobinAI - Kobinerji',
  description: 'Emrullah Günay tarafından Kobinerji Şirketi için üretilmiş yapay zeka asistanı',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  )
}
