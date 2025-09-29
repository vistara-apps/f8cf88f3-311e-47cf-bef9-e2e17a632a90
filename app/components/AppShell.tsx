'use client'

import { ReactNode } from 'react'
import { PrimaryButton } from './ui/PrimaryButton'
import { useStore } from '../../lib/store'

type AppView = 'onboarding' | 'dashboard' | 'booking' | 'profile' | 'recommendations'

interface AppShellProps {
  currentView: AppView
  onNavigate: (view: AppView) => void
  children: ReactNode
}

export function AppShell({ currentView, onNavigate, children }: AppShellProps) {
  const { user, isOnboarded } = useStore()

  const navigationItems = [
    { id: 'dashboard' as const, label: 'Home', icon: '🏠' },
    { id: 'booking' as const, label: 'Book', icon: '📅' },
    { id: 'recommendations' as const, label: 'AI Tips', icon: '✨' },
    { id: 'profile' as const, label: 'Profile', icon: '👤' },
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface shadow-card border-b border-gray-200">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-primary">GlowUp AI</h1>
            </div>

            {user && (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-text-secondary">
                  Welcome, {user.name}
                </span>
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Bottom Navigation */}
      {isOnboarded && (
        <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-gray-200 shadow-card">
          <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-around py-2">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
                    currentView === item.id
                      ? 'text-primary bg-primary-50'
                      : 'text-text-secondary hover:text-primary'
                  }`}
                >
                  <span className="text-lg mb-1">{item.icon}</span>
                  <span className="text-xs font-medium">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </nav>
      )}

      {/* Bottom padding for navigation */}
      {isOnboarded && <div className="h-20" />}
    </div>
  )
}

