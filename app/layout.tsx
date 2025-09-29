import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from './components/ThemeProvider'
import { WalletProvider } from '@/components/base/WalletProvider'

export const metadata: Metadata = {
  title: 'GlowUp AI - Your Beauty Concierge',
  description: 'Personalized beauty booking platform powered by AI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <WalletProvider>
          <ThemeProvider defaultTheme="base">
            {children}
          </ThemeProvider>
        </WalletProvider>
      </body>
    </html>
  )
}
