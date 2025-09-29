import { User, Stylist, Service, Salon, Booking, AIRecommendation } from './types'

// Mock data for development
export const mockData = {
  users: [] as User[],

  stylists: [
    {
      stylistId: 'stylist-1',
      name: 'Sarah Johnson',
      email: 'sarah@glowup.com',
      phone: '+1-555-0101',
      specialty: ['hair-coloring', 'hair-styling', 'haircut'],
      availability: [
        { day: 'monday', startTime: '09:00', endTime: '17:00', isAvailable: true },
        { day: 'tuesday', startTime: '09:00', endTime: '17:00', isAvailable: true },
        { day: 'wednesday', startTime: '09:00', endTime: '17:00', isAvailable: true },
        { day: 'thursday', startTime: '09:00', endTime: '17:00', isAvailable: true },
        { day: 'friday', startTime: '09:00', endTime: '17:00', isAvailable: true },
        { day: 'saturday', startTime: '10:00', endTime: '16:00', isAvailable: true },
        { day: 'sunday', startTime: '00:00', endTime: '00:00', isAvailable: false },
      ],
      salonId: 'salon-1',
      rating: 4.8,
      reviewCount: 127,
      bio: 'Specializing in modern hair transformations with 8 years of experience. Expert in balayage and contemporary cuts.',
      portfolioImages: ['/images/sarah-1.jpg', '/images/sarah-2.jpg'],
      certifications: ['Licensed Cosmetologist', 'Advanced Color Specialist'],
      languages: ['English', 'Spanish'],
      location: {
        latitude: 40.7128,
        longitude: -74.0060,
        address: {
          street: '123 Beauty St',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'USA'
        }
      },
      services: ['service-1', 'service-2', 'service-3'],
      pricing: {
        'service-1': 85,
        'service-2': 120,
        'service-3': 65
      }
    },
    {
      stylistId: 'stylist-2',
      name: 'Michael Chen',
      email: 'michael@glowup.com',
      phone: '+1-555-0102',
      specialty: ['facial', 'makeup', 'hair-styling'],
      availability: [
        { day: 'monday', startTime: '10:00', endTime: '18:00', isAvailable: true },
        { day: 'tuesday', startTime: '10:00', endTime: '18:00', isAvailable: true },
        { day: 'wednesday', startTime: '10:00', endTime: '18:00', isAvailable: true },
        { day: 'thursday', startTime: '10:00', endTime: '18:00', isAvailable: true },
        { day: 'friday', startTime: '10:00', endTime: '18:00', isAvailable: true },
        { day: 'saturday', startTime: '09:00', endTime: '15:00', isAvailable: true },
        { day: 'sunday', startTime: '00:00', endTime: '00:00', isAvailable: false },
      ],
      salonId: 'salon-1',
      rating: 4.9,
      reviewCount: 89,
      bio: 'Passionate about holistic beauty treatments. Combining traditional techniques with modern innovations.',
      portfolioImages: ['/images/michael-1.jpg', '/images/michael-2.jpg'],
      certifications: ['Licensed Esthetician', 'Certified Makeup Artist'],
      languages: ['English', 'Mandarin'],
      location: {
        latitude: 40.7128,
        longitude: -74.0060,
        address: {
          street: '123 Beauty St',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'USA'
        }
      },
      services: ['service-4', 'service-5', 'service-6'],
      pricing: {
        'service-4': 95,
        'service-5': 75,
        'service-6': 150
      }
    }
  ] as Stylist[],

  services: [
    {
      serviceId: 'service-1',
      name: 'Balayage Hair Coloring',
      description: 'Natural-looking hair coloring technique that creates beautiful, sun-kissed highlights',
      duration: 180,
      price: 120,
      category: 'hair-coloring' as const,
      tags: ['coloring', 'highlights', 'natural'],
      requiredSkills: ['color-specialist'],
      imageUrl: '/images/balayage.jpg',
      isActive: true
    },
    {
      serviceId: 'service-2',
      name: 'Modern Haircut & Styling',
      description: 'Contemporary haircut tailored to your face shape and lifestyle',
      duration: 60,
      price: 65,
      category: 'haircut' as const,
      tags: ['cut', 'styling', 'modern'],
      requiredSkills: ['cutting'],
      imageUrl: '/images/haircut.jpg',
      isActive: true
    },
    {
      serviceId: 'service-3',
      name: 'Special Occasion Styling',
      description: 'Elegant styling for weddings, events, or special occasions',
      duration: 90,
      price: 85,
      category: 'hair-styling' as const,
      tags: ['styling', 'special-occasion', 'elegant'],
      requiredSkills: ['styling'],
      imageUrl: '/images/occasion.jpg',
      isActive: true
    },
    {
      serviceId: 'service-4',
      name: 'Hydrating Facial Treatment',
      description: 'Deep cleansing and hydrating facial treatment for all skin types',
      duration: 60,
      price: 95,
      category: 'facial' as const,
      tags: ['facial', 'hydration', 'cleansing'],
      requiredSkills: ['facial-specialist'],
      imageUrl: '/images/facial.jpg',
      isActive: true
    },
    {
      serviceId: 'service-5',
      name: 'Professional Makeup Application',
      description: 'Flawless makeup application for any occasion',
      duration: 45,
      price: 75,
      category: 'makeup' as const,
      tags: ['makeup', 'professional', 'flawless'],
      requiredSkills: ['makeup-artist'],
      imageUrl: '/images/makeup.jpg',
      isActive: true
    },
    {
      serviceId: 'service-6',
      name: 'Bridal Hair & Makeup Package',
      description: 'Complete bridal preparation including hair styling and makeup',
      duration: 120,
      price: 150,
      category: 'hair-styling' as const,
      tags: ['bridal', 'hair', 'makeup', 'package'],
      requiredSkills: ['bridal-specialist'],
      imageUrl: '/images/bridal.jpg',
      isActive: true
    }
  ] as Service[],

  salons: [
    {
      salonId: 'salon-1',
      name: 'GlowUp Beauty Studio',
      description: 'Premier beauty destination offering cutting-edge treatments and personalized service',
      address: {
        street: '123 Beauty Street',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA'
      },
      phone: '+1-555-0123',
      email: 'info@glowup.com',
      website: 'https://glowup.com',
      hours: {
        monday: { open: '09:00', close: '19:00' },
        tuesday: { open: '09:00', close: '19:00' },
        wednesday: { open: '09:00', close: '19:00' },
        thursday: { open: '09:00', close: '19:00' },
        friday: { open: '09:00', close: '19:00' },
        saturday: { open: '10:00', close: '17:00' },
        sunday: { open: '00:00', close: '00:00' }
      },
      services: ['service-1', 'service-2', 'service-3', 'service-4', 'service-5', 'service-6'],
      stylists: ['stylist-1', 'stylist-2'],
      rating: 4.7,
      reviewCount: 342,
      images: ['/images/salon-1.jpg', '/images/salon-2.jpg'],
      amenities: ['Free WiFi', 'Complimentary Beverages', 'Private Rooms', 'Parking'],
      location: {
        latitude: 40.7128,
        longitude: -74.0060,
        address: {
          street: '123 Beauty Street',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'USA'
        }
      }
    }
  ] as Salon[],

  bookings: [] as Booking[],

  recommendations: [] as AIRecommendation[]
}

// Helper functions for mock data
export const getStylistById = (id: string): Stylist | undefined => {
  return mockData.stylists.find(stylist => stylist.stylistId === id)
}

export const getServiceById = (id: string): Service | undefined => {
  return mockData.services.find(service => service.serviceId === id)
}

export const getSalonById = (id: string): Salon | undefined => {
  return mockData.salons.find(salon => salon.salonId === id)
}

export const getStylistsByService = (serviceId: string): Stylist[] => {
  return mockData.stylists.filter(stylist =>
    stylist.services.includes(serviceId)
  )
}

export const getServicesByCategory = (category: string): Service[] => {
  return mockData.services.filter(service =>
    service.category === category && service.isActive
  )
}

