'use client'

interface ProfileViewProps {
  onBack: () => void
}

export function ProfileView({ onBack }: ProfileViewProps) {
  return (
    <div className="text-center py-12">
      <h2 className="text-2xl font-bold text-primary mb-4">Your Profile</h2>
      <p className="text-text-secondary mb-8">
        View your beauty profile, booking history, and preferences.
      </p>
      <p className="text-sm text-text-secondary">
        Coming soon in the next implementation phase.
      </p>
    </div>
  )
}

