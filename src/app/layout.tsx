import type { Metadata } from 'next'
import Providers from '@/components/shared/Providers'
import './globals.css'

export const metadata: Metadata = {
  title: 'SETHU — Strength · Energy · Tracking · Health · Unified',
  description: 'The fitness and nutrition tracker built for how Indians actually eat and train.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
