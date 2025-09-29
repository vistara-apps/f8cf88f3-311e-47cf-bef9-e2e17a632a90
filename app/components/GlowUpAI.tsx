'use client'

import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { useStore } from '../../lib/store'

// Dynamically import components that use Zustand to avoid SSR issues
const AppShell = dynamic(() => import('./AppShell').then(mod => ({ default: mod.AppShell })), { ssr: false })
const OnboardingFlow = dynamic(() => import('./onboarding/OnboardingFlow').then(mod => ({ default: mod.OnboardingFlow })), { ssr: false })
const BookingFlow = dynamic(() => import('./booking/BookingFlow').then(mod => ({ default: mod.BookingFlow })), { ssr: false })
const ProfileView = dynamic(() => import('./profile/ProfileView').then(mod => ({ default: mod.ProfileView })), { ssr: false })
const AIRecommendations = dynamic(() => import('./recommendations/AIRecommendations').then(mod => ({ default: mod.AIRecommendations })), { ssr: false })

type AppView = 'onboarding' | 'dashboard' | 'booking' | 'profile' | 'recommendations'

export function GlowUpAI() {
  const { user, isOnboarded } = useStore()
  const [currentView, setCurrentView] = useState<AppView>('onboarding')
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    // Set initial view based on user state
    if (user && isOnboarded) {
      setCurrentView('dashboard')
    } else {
      setCurrentView('onboarding')
    }
  }, [user, isOnboarded])

  // Don't render anything on the server
  if (!isClient) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">✨</div>
          <h1 className="text-2xl font-bold text-primary mb-2">GlowUp AI</h1>
          <p className="text-text-secondary">Loading your beauty experience...</p>
        </div>
      </div>
    )
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'onboarding':
        return <OnboardingFlow onComplete={() => setCurrentView('dashboard')} />
      case 'booking':
        return <BookingFlow onBack={() => setCurrentView('dashboard')} />
      case 'profile':
        return <ProfileView onBack={() => setCurrentView('dashboard')} />
      case 'recommendations':
        return <AIRecommendations onBack={() => setCurrentView('dashboard')} />
      default:
        return <Dashboard onNavigate={setCurrentView} />
    }
  }

  return (
    <AppShell currentView={currentView} onNavigate={setCurrentView}>
      {renderCurrentView()}
    </AppShell>
  )
}

function Dashboard({ onNavigate }: { onNavigate: (view: AppView) => void }) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-primary mb-2">Welcome to GlowUp AI</h1>
        <p className="text-lg text-text-secondary">Your personalized beauty concierge</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <DashboardCard
          title="Book Appointment"
          description="Schedule in-salon or at-home beauty services"
          onClick={() => onNavigate('booking')}
          icon="📅"
        />
        <DashboardCard
          title="AI Recommendations"
          description="Get personalized style and service suggestions"
          onClick={() => onNavigate('recommendations')}
          icon="✨"
        />
        <DashboardCard
          title="My Profile"
          description="View your beauty profile and history"
          onClick={() => onNavigate('profile')}
          icon="👤"
        />
      </div>
    </div>
  )
}

function DashboardCard({
  title,
  description,
  onClick,
  icon
}: {
  title: string
  description: string
  onClick: () => void
  icon: string
}) {
  return (
    <button
      onClick={onClick}
      className="bg-surface p-6 rounded-lg shadow-card hover:shadow-lg transition-shadow text-left"
    >
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="text-xl font-semibold text-primary mb-2">{title}</h3>
      <p className="text-text-secondary">{description}</p>
    </button>
  )
}

