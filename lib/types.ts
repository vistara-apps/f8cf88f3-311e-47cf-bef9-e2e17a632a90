// User entity
export interface User {
  userId: string
  name: string
  email: string
  phone?: string
  preferences: UserPreferences
  paymentInfo?: PaymentInfo
  bookingHistory: string[] // booking IDs
  styleProfile: StyleProfile
  subscriptionTier: SubscriptionTier
  walletAddress?: string
  createdAt: Date
  updatedAt: Date
}

// User preferences
export interface UserPreferences {
  preferredServices: string[] // service IDs
  preferredStylists: string[] // stylist IDs
  locationPreferences: LocationPreferences
  budgetRange: [number, number]
  availabilityPreferences: AvailabilityPreferences
}

// Location preferences
export interface LocationPreferences {
  preferredLocationType: 'in-salon' | 'at-home' | 'both'
  maxTravelDistance: number // in miles
  preferredAreas: string[]
}

// Availability preferences
export interface AvailabilityPreferences {
  preferredDays: string[] // ['monday', 'tuesday', etc.]
  preferredTimes: string[] // ['morning', 'afternoon', 'evening']
}

// Style profile
export interface StyleProfile {
  hairType: string
  hairLength: string
  skinType: string
  preferredStyles: string[]
  colorPreferences: string[]
  allergies: string[]
  specialNotes: string
}

// Payment info
export interface PaymentInfo {
  stripeCustomerId: string
  defaultPaymentMethod: string
  billingAddress: Address
}

// Address
export interface Address {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

// Subscription tiers
export type SubscriptionTier = 'free' | 'basic' | 'pro' | 'premium'

// Stylist entity
export interface Stylist {
  stylistId: string
  name: string
  email: string
  phone: string
  specialty: string[]
  availability: Availability[]
  salonId: string
  rating: number
  reviewCount: number
  bio: string
  portfolioImages: string[]
  certifications: string[]
  languages: string[]
  location: Location
  services: string[] // service IDs
  pricing: { [serviceId: string]: number }
}

// Availability
export interface Availability {
  day: string // 'monday', 'tuesday', etc.
  startTime: string // '09:00'
  endTime: string // '17:00'
  isAvailable: boolean
}

// Location
export interface Location {
  latitude: number
  longitude: number
  address: Address
}

// Booking entity
export interface Booking {
  bookingId: string
  userId: string
  stylistId: string
  serviceId: string
  dateTime: Date
  status: BookingStatus
  locationType: 'in-salon' | 'at-home'
  location?: Location // for at-home bookings
  notes?: string
  price: number
  duration: number // in minutes
  createdAt: Date
  updatedAt: Date
}

// Booking status
export type BookingStatus = 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled' | 'no-show'

// Service entity
export interface Service {
  serviceId: string
  name: string
  description: string
  duration: number // in minutes
  price: number
  category: ServiceCategory
  tags: string[]
  requiredSkills: string[]
  imageUrl?: string
  isActive: boolean
}

// Service categories
export type ServiceCategory =
  | 'haircut'
  | 'hair-coloring'
  | 'hair-styling'
  | 'facial'
  | 'makeup'
  | 'nails'
  | 'massage'
  | 'waxing'
  | 'other'

// Salon entity
export interface Salon {
  salonId: string
  name: string
  description: string
  address: Address
  phone: string
  email: string
  website?: string
  hours: { [day: string]: { open: string; close: string } }
  services: string[] // service IDs
  stylists: string[] // stylist IDs
  rating: number
  reviewCount: number
  images: string[]
  amenities: string[]
  location: Location
}

// AI Recommendation entity
export interface AIRecommendation {
  recommendationId: string
  userId: string
  type: RecommendationType
  content: RecommendationContent
  confidence: number // 0-1
  timestamp: Date
  isViewed: boolean
  isActioned: boolean
}

// Recommendation types
export type RecommendationType = 'stylist' | 'service' | 'style' | 'product' | 'treatment'

// Recommendation content
export interface RecommendationContent {
  title: string
  description: string
  imageUrl?: string
  actionUrl?: string
  metadata: { [key: string]: any }
}

// API Response types
export interface APIResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// Form types
export interface OnboardingFormData {
  name: string
  email: string
  phone?: string
  hairType: string
  hairLength: string
  skinType: string
  preferredStyles: string[]
  allergies: string[]
  budgetRange: [number, number]
  preferredLocationType: 'in-salon' | 'at-home' | 'both'
}

export interface BookingFormData {
  serviceId: string
  stylistId: string
  dateTime: Date
  locationType: 'in-salon' | 'at-home'
  location?: Location
  notes?: string
}

// Component props types
export interface BaseComponentProps {
  className?: string
  children?: React.ReactNode
}

export interface ButtonProps extends BaseComponentProps {
  variant?: 'default' | 'outline' | 'disabled'
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
  disabled?: boolean
  loading?: boolean
}

export interface InputProps extends BaseComponentProps {
  type?: string
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  error?: string
  required?: boolean
}

// Store types
export interface AppState {
  user: User | null
  isOnboarded: boolean
  bookings: Booking[]
  recommendations: AIRecommendation[]
  stylists: Stylist[]
  services: Service[]
  salons: Salon[]
  loading: boolean
  error: string | null
}

export interface AppActions {
  setUser: (user: User | null) => void
  setOnboarded: (onboarded: boolean) => void
  addBooking: (booking: Booking) => void
  updateBooking: (bookingId: string, updates: Partial<Booking>) => void
  addRecommendation: (recommendation: AIRecommendation) => void
  markRecommendationViewed: (recommendationId: string) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
}

