import { Metadata } from 'next'
import { GlowUpAI } from './components/GlowUpAI'

export const metadata: Metadata = {
  title: 'GlowUp AI - Your Personal Beauty Concierge',
  description: 'AI-powered beauty booking platform for personalized styling and grooming services',
}

export default function HomePage() {
  return <GlowUpAI />
}

