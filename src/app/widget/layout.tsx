import { Metadata } from 'next'
import '../globals.css'

export const metadata: Metadata = {
  title: 'KobinAI Widget - Kobinerji',
  description: 'Gömülebilir AI chatbot widget',
}

export default function WidgetLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body style={{ margin: 0, padding: 0, backgroundColor: 'transparent' }}>{children}</body>
    </html>
  )
}
