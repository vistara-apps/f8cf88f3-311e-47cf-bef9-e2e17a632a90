'use client'

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { User, Booking, AIRecommendation, Stylist, Service, Salon, AppState, AppActions } from './types'
import { mockData } from './data'

interface AppStore extends AppState, AppActions {}

const createStore = () => create<AppStore>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      isOnboarded: false,
      bookings: [],
      recommendations: [],
      stylists: mockData.stylists,
      services: mockData.services,
      salons: mockData.salons,
      loading: false,
      error: null,

      // Actions
      setUser: (user) => set({ user }),
      setOnboarded: (onboarded) => set({ isOnboarded: onboarded }),

      addBooking: (booking) => set((state) => ({
        bookings: [...state.bookings, booking]
      })),

      updateBooking: (bookingId, updates) => set((state) => ({
        bookings: state.bookings.map(booking =>
          booking.bookingId === bookingId
            ? { ...booking, ...updates }
            : booking
        )
      })),

      addRecommendation: (recommendation) => set((state) => ({
        recommendations: [...state.recommendations, recommendation]
      })),

      markRecommendationViewed: (recommendationId) => set((state) => ({
        recommendations: state.recommendations.map(rec =>
          rec.recommendationId === recommendationId
            ? { ...rec, isViewed: true }
            : rec
        )
      })),

      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),
    }),
    {
      name: 'glowup-ai-store',
      storage: createJSONStorage(() => {
        // Check if we're in the browser
        if (typeof window !== 'undefined') {
          return localStorage
        }
        // Return a no-op storage for SSR
        return {
          getItem: () => null,
          setItem: () => null,
          removeItem: () => null,
        }
      }),
      partialize: (state) => ({
        user: state.user,
        isOnboarded: state.isOnboarded,
        bookings: state.bookings,
        recommendations: state.recommendations,
      }),
    }
  )
)

export const useStore = createStore()

// Helper hooks
export const useUser = () => useStore((state) => state.user)
export const useBookings = () => useStore((state) => state.bookings)
export const useRecommendations = () => useStore((state) => state.recommendations)
export const useStylists = () => useStore((state) => state.stylists)
export const useServices = () => useStore((state) => state.services)
export const useSalons = () => useStore((state) => state.salons)
export const useLoading = () => useStore((state) => state.loading)
export const useError = () => useStore((state) => state.error)

