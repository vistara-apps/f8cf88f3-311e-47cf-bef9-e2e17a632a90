'use client'

interface AIRecommendationsProps {
  onBack: () => void
}

export function AIRecommendations({ onBack }: AIRecommendationsProps) {
  return (
    <div className="text-center py-12">
      <h2 className="text-2xl font-bold text-primary mb-4">AI Recommendations</h2>
      <p className="text-text-secondary mb-8">
        Get personalized style suggestions and product recommendations powered by AI.
      </p>
      <p className="text-sm text-text-secondary">
        Coming soon in the next implementation phase.
      </p>
    </div>
  )
}

