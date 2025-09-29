'use client'

interface BookingFlowProps {
  onBack: () => void
}

export function BookingFlow({ onBack }: BookingFlowProps) {
  return (
    <div className="text-center py-12">
      <h2 className="text-2xl font-bold text-primary mb-4">Booking System</h2>
      <p className="text-text-secondary mb-8">
        Book appointments with AI-matched stylists for in-salon or at-home services.
      </p>
      <p className="text-sm text-text-secondary">
        Coming soon in the next implementation phase.
      </p>
    </div>
  )
}

