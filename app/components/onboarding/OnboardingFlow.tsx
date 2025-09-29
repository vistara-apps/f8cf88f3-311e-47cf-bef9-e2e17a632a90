'use client'

import { useState } from 'react'
import { OnboardingFormData } from '../../../lib/types'
import { useStore } from '../../../lib/store'
import { PrimaryButton } from '../ui/PrimaryButton'
import { TextInput } from '../ui/TextInput'
import { motion } from 'framer-motion'

interface OnboardingFlowProps {
  onComplete: () => void
}

type OnboardingStep = 'welcome' | 'personal' | 'preferences' | 'subscription'

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState<OnboardingStep>('welcome')
  const [formData, setFormData] = useState<Partial<OnboardingFormData>>({})
  const { setUser, setOnboarded } = useStore()

  const steps = [
    { id: 'welcome', title: 'Welcome to GlowUp AI' },
    { id: 'personal', title: 'Tell us about yourself' },
    { id: 'preferences', title: 'Your beauty preferences' },
    { id: 'subscription', title: 'Choose your plan' },
  ]

  const currentStepIndex = steps.findIndex(step => step.id === currentStep)

  const handleNext = () => {
    if (currentStep === 'welcome') {
      setCurrentStep('personal')
    } else if (currentStep === 'personal') {
      setCurrentStep('preferences')
    } else if (currentStep === 'preferences') {
      setCurrentStep('subscription')
    } else if (currentStep === 'subscription') {
      // Complete onboarding
      const user = {
        userId: `user-${Date.now()}`,
        name: formData.name || '',
        email: formData.email || '',
        phone: formData.phone,
        preferences: {
          preferredServices: [],
          preferredStylists: [],
          locationPreferences: {
            preferredLocationType: formData.preferredLocationType || 'both',
            maxTravelDistance: 25,
            preferredAreas: []
          },
          budgetRange: formData.budgetRange || [50, 200],
          availabilityPreferences: {
            preferredDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
            preferredTimes: ['morning', 'afternoon']
          }
        },
        paymentInfo: undefined,
        bookingHistory: [],
        styleProfile: {
          hairType: formData.hairType || '',
          hairLength: formData.hairLength || '',
          skinType: formData.skinType || '',
          preferredStyles: formData.preferredStyles || [],
          colorPreferences: [],
          allergies: formData.allergies || [],
          specialNotes: ''
        },
        subscriptionTier: 'free' as const,
        createdAt: new Date(),
        updatedAt: new Date()
      }

      setUser(user)
      setOnboarded(true)
      onComplete()
    }
  }

  const handleBack = () => {
    if (currentStep === 'personal') {
      setCurrentStep('welcome')
    } else if (currentStep === 'preferences') {
      setCurrentStep('personal')
    } else if (currentStep === 'subscription') {
      setCurrentStep('preferences')
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="flex justify-between mb-2">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className={`flex-1 h-2 rounded-full mx-1 ${
                index <= currentStepIndex ? 'bg-primary' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
        <div className="text-center">
          <h2 className="text-lg font-semibold text-text-primary">
            {steps[currentStepIndex].title}
          </h2>
          <p className="text-sm text-text-secondary mt-1">
            Step {currentStepIndex + 1} of {steps.length}
          </p>
        </div>
      </div>

      {/* Step Content */}
      <motion.div
        key={currentStep}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
        className="bg-surface rounded-lg shadow-card p-8"
      >
        {currentStep === 'welcome' && <WelcomeStep />}
        {currentStep === 'personal' && (
          <PersonalInfoStep
            formData={formData}
            onChange={(data) => setFormData(prev => ({ ...prev, ...data }))}
          />
        )}
        {currentStep === 'preferences' && (
          <PreferencesStep
            formData={formData}
            onChange={(data) => setFormData(prev => ({ ...prev, ...data }))}
          />
        )}
        {currentStep === 'subscription' && <SubscriptionStep />}
      </motion.div>

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        {currentStep !== 'welcome' && (
          <PrimaryButton variant="outline" onClick={handleBack}>
            Back
          </PrimaryButton>
        )}
        <div className={currentStep === 'welcome' ? 'ml-auto' : ''}>
          <PrimaryButton onClick={handleNext}>
            {currentStep === 'subscription' ? 'Get Started' : 'Next'}
          </PrimaryButton>
        </div>
      </div>
    </div>
  )
}

function WelcomeStep() {
  return (
    <div className="text-center space-y-6">
      <div className="text-6xl">✨</div>
      <div>
        <h3 className="text-2xl font-bold text-primary mb-4">
          Your Personal Beauty Concierge
        </h3>
        <p className="text-text-secondary text-lg leading-relaxed">
          Discover your perfect stylist, get personalized beauty recommendations,
          and book appointments with confidence. Our AI-powered platform learns
          your preferences to deliver exceptional beauty experiences.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        <div className="text-center">
          <div className="text-2xl mb-2">🎯</div>
          <h4 className="font-semibold text-text-primary">Personalized Matching</h4>
          <p className="text-sm text-text-secondary">AI finds your ideal stylist</p>
        </div>
        <div className="text-center">
          <div className="text-2xl mb-2">📅</div>
          <h4 className="font-semibold text-text-primary">Easy Booking</h4>
          <p className="text-sm text-text-secondary">Book in-salon or at-home</p>
        </div>
        <div className="text-center">
          <div className="text-2xl mb-2">💡</div>
          <h4 className="font-semibold text-text-primary">Smart Recommendations</h4>
          <p className="text-sm text-text-secondary">Discover new styles & products</p>
        </div>
      </div>
    </div>
  )
}

function PersonalInfoStep({
  formData,
  onChange
}: {
  formData: Partial<OnboardingFormData>
  onChange: (data: Partial<OnboardingFormData>) => void
}) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-text-primary mb-2">
          Let's get to know you
        </h3>
        <p className="text-text-secondary">
          This information helps us personalize your beauty experience.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TextInput
          placeholder="Your full name"
          value={formData.name || ''}
          onChange={(value) => onChange({ name: value })}
          required
        />

        <TextInput
          type="email"
          placeholder="Email address"
          value={formData.email || ''}
          onChange={(value) => onChange({ email: value })}
          required
        />

        <TextInput
          type="tel"
          placeholder="Phone number (optional)"
          value={formData.phone || ''}
          onChange={(value) => onChange({ phone: value })}
        />
      </div>
    </div>
  )
}

function PreferencesStep({
  formData,
  onChange
}: {
  formData: Partial<OnboardingFormData>
  onChange: (data: Partial<OnboardingFormData>) => void
}) {
  const hairTypes = ['Straight', 'Wavy', 'Curly', 'Coily']
  const hairLengths = ['Short', 'Medium', 'Long', 'Very Long']
  const skinTypes = ['Dry', 'Oily', 'Combination', 'Sensitive', 'Normal']
  const styleOptions = ['Modern', 'Classic', 'Edgy', 'Natural', 'Glamorous']

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-text-primary mb-2">
          Your beauty profile
        </h3>
        <p className="text-text-secondary">
          Tell us about your hair, skin, and style preferences.
        </p>
      </div>

      <div className="space-y-6">
        {/* Hair Type */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-3">
            Hair Type
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {hairTypes.map((type) => (
              <button
                key={type}
                onClick={() => onChange({ hairType: type.toLowerCase() })}
                className={`p-3 border rounded-lg text-center transition-colors ${
                  formData.hairType === type.toLowerCase()
                    ? 'border-primary bg-primary-50 text-primary'
                    : 'border-gray-200 hover:border-primary'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Hair Length */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-3">
            Hair Length
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {hairLengths.map((length) => (
              <button
                key={length}
                onClick={() => onChange({ hairLength: length.toLowerCase() })}
                className={`p-3 border rounded-lg text-center transition-colors ${
                  formData.hairLength === length.toLowerCase()
                    ? 'border-primary bg-primary-50 text-primary'
                    : 'border-gray-200 hover:border-primary'
                }`}
              >
                {length}
              </button>
            ))}
          </div>
        </div>

        {/* Skin Type */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-3">
            Skin Type
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {skinTypes.map((type) => (
              <button
                key={type}
                onClick={() => onChange({ skinType: type.toLowerCase() })}
                className={`p-3 border rounded-lg text-center transition-colors ${
                  formData.skinType === type.toLowerCase()
                    ? 'border-primary bg-primary-50 text-primary'
                    : 'border-gray-200 hover:border-primary'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Preferred Styles */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-3">
            Preferred Styles (select multiple)
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {styleOptions.map((style) => {
              const isSelected = formData.preferredStyles?.includes(style.toLowerCase()) || false
              return (
                <button
                  key={style}
                  onClick={() => {
                    const current = formData.preferredStyles || []
                    const updated = isSelected
                      ? current.filter(s => s !== style.toLowerCase())
                      : [...current, style.toLowerCase()]
                    onChange({ preferredStyles: updated })
                  }}
                  className={`p-3 border rounded-lg text-center transition-colors ${
                    isSelected
                      ? 'border-primary bg-primary-50 text-primary'
                      : 'border-gray-200 hover:border-primary'
                  }`}
                >
                  {style}
                </button>
              )
            })}
          </div>
        </div>

        {/* Location Preference */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-3">
            Preferred Service Location
          </label>
          <div className="grid grid-cols-3 gap-3">
            {[
              { value: 'in-salon', label: 'In-Salon' },
              { value: 'at-home', label: 'At-Home' },
              { value: 'both', label: 'Both' }
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => onChange({ preferredLocationType: option.value as any })}
                className={`p-3 border rounded-lg text-center transition-colors ${
                  formData.preferredLocationType === option.value
                    ? 'border-primary bg-primary-50 text-primary'
                    : 'border-gray-200 hover:border-primary'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Allergies */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-3">
            Any allergies or sensitivities? (optional)
          </label>
          <TextInput
            placeholder="e.g., latex, certain chemicals, fragrances"
            value={formData.allergies?.join(', ') || ''}
            onChange={(value) => onChange({
              allergies: value.split(',').map(s => s.trim()).filter(Boolean)
            })}
          />
        </div>
      </div>
    </div>
  )
}

function SubscriptionStep() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-xl font-semibold text-text-primary mb-2">
          Choose your GlowUp experience
        </h3>
        <p className="text-text-secondary">
          Start with our free tier and upgrade anytime for premium features.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="border border-gray-200 rounded-lg p-6 text-center">
          <h4 className="text-lg font-semibold text-text-primary mb-2">Basic</h4>
          <div className="text-3xl font-bold text-primary mb-2">Free</div>
          <ul className="text-sm text-text-secondary space-y-1 mb-4">
            <li>• Basic AI recommendations</li>
            <li>• Standard booking</li>
            <li>• Limited stylist matching</li>
          </ul>
          <div className="text-xs text-green-600 font-medium">✓ Currently selected</div>
        </div>

        <div className="border-2 border-primary rounded-lg p-6 text-center relative">
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
            <span className="bg-primary text-white text-xs px-3 py-1 rounded-full">
              Most Popular
            </span>
          </div>
          <h4 className="text-lg font-semibold text-text-primary mb-2">Pro</h4>
          <div className="text-3xl font-bold text-primary mb-2">$15<span className="text-base">/mo</span></div>
          <ul className="text-sm text-text-secondary space-y-1 mb-4">
            <li>• Advanced AI insights</li>
            <li>• Priority booking</li>
            <li>• Unlimited recommendations</li>
            <li>• Style history tracking</li>
          </ul>
        </div>

        <div className="border border-gray-200 rounded-lg p-6 text-center">
          <h4 className="text-lg font-semibold text-text-primary mb-2">Premium</h4>
          <div className="text-3xl font-bold text-primary mb-2">$30<span className="text-base">/mo</span></div>
          <ul className="text-sm text-text-secondary space-y-1 mb-4">
            <li>• Everything in Pro</li>
            <li>• Exclusive stylist access</li>
            <li>• Bespoke consultations</li>
            <li>• VIP support</li>
          </ul>
        </div>
      </div>

      <div className="text-center text-sm text-text-secondary">
        You can upgrade or change your plan anytime from your profile settings.
      </div>
    </div>
  )
}

