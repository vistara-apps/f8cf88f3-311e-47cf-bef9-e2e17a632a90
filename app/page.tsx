'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Sparkles, Calendar, MapPin, Star, ArrowRight, Wallet } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { WalletConnect } from '@/components/base/WalletConnect'
import { useWallet } from '@/lib/base/hooks'

export default function HomePage() {
  const { isConnected } = useWallet()
  const [currentFeature, setCurrentFeature] = useState(0)

  const features = [
    {
      icon: Sparkles,
      title: 'AI-Powered Recommendations',
      description: 'Get personalized beauty suggestions based on your style preferences and booking history.',
      color: 'text-purple-500'
    },
    {
      icon: Calendar,
      title: 'Seamless Booking',
      description: 'Book appointments instantly with real-time availability for in-salon or at-home services.',
      color: 'text-blue-500'
    },
    {
      icon: MapPin,
      title: 'Location Flexibility',
      description: 'Choose between professional salon visits or convenient at-home beauty services.',
      color: 'text-green-500'
    },
    {
      icon: Star,
      title: 'Premium Experience',
      description: 'Access exclusive stylists and premium treatments with our subscription tiers.',
      color: 'text-yellow-500'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold">GlowUp AI</h1>
            </div>

            <div className="flex items-center gap-4">
              {!isConnected ? (
                <WalletConnect />
              ) : (
                <div className="flex items-center gap-2">
                  <Link href="/dashboard">
                    <Button variant="outline">Dashboard</Button>
                  </Link>
                  <Link href="/book">
                    <Button>Book Now</Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Your AI Beauty Concierge
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Experience personalized beauty recommendations powered by AI.
            Book with confidence, discover new styles, and unlock your best look.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {!isConnected ? (
              <>
                <WalletConnect />
                <span className="text-sm text-muted-foreground">Connect to get started</span>
              </>
            ) : (
              <>
                <Link href="/onboarding">
                  <Button size="lg" className="text-lg px-8">
                    Get Started
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/book">
                  <Button variant="outline" size="lg" className="text-lg px-8">
                    Book Appointment
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Choose GlowUp AI?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our AI-powered platform revolutionizes your beauty experience with personalized recommendations and seamless booking.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => setCurrentFeature(index)}
              >
                <CardHeader>
                  <div className={`w-12 h-12 ${feature.color} mx-auto mb-4 rounded-lg bg-primary/10 flex items-center justify-center`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Subscription Tiers */}
      <section className="container mx-auto px-4 py-16 bg-muted/30 rounded-lg mx-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Choose Your Experience</h2>
          <p className="text-lg text-muted-foreground">
            Unlock premium features with our flexible subscription tiers
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-2xl">Basic</CardTitle>
              <div className="text-3xl font-bold text-primary">Free</div>
            </CardHeader>
            <CardContent className="space-y-2">
              <p>• 3 AI recommendations/month</p>
              <p>• Basic booking features</p>
              <p>• Standard stylist access</p>
              <Button variant="outline" className="w-full mt-4">
                Current Plan
              </Button>
            </CardContent>
          </Card>

          <Card className="text-center border-primary shadow-lg scale-105">
            <CardHeader>
              <CardTitle className="text-2xl">Pro</CardTitle>
              <div className="text-3xl font-bold text-primary">$15<span className="text-lg">/mo</span></div>
            </CardHeader>
            <CardContent className="space-y-2">
              <p>• 20 AI recommendations/month</p>
              <p>• Priority booking</p>
              <p>• Premium stylist access</p>
              <p>• Advanced analytics</p>
              <Button className="w-full mt-4">
                Upgrade to Pro
              </Button>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-2xl">Premium</CardTitle>
              <div className="text-3xl font-bold text-primary">$30<span className="text-lg">/mo</span></div>
            </CardHeader>
            <CardContent className="space-y-2">
              <p>• Unlimited AI recommendations</p>
              <p>• Exclusive stylist access</p>
              <p>• Bespoke consultations</p>
              <p>• VIP customer support</p>
              <Button variant="outline" className="w-full mt-4">
                Go Premium
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Ready to Glow Up?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of satisfied customers who have transformed their beauty routine with AI-powered personalization.
          </p>

          {!isConnected ? (
            <div className="space-y-4">
              <WalletConnect />
              <p className="text-sm text-muted-foreground">
                Connect your wallet to start your beauty journey
              </p>
            </div>
          ) : (
            <Link href="/onboarding">
              <Button size="lg" className="text-lg px-8">
                Start Your Journey
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-semibold">GlowUp AI</span>
            </div>

            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground">Privacy</a>
              <a href="#" className="hover:text-foreground">Terms</a>
              <a href="#" className="hover:text-foreground">Support</a>
            </div>
          </div>

          <div className="text-center text-sm text-muted-foreground mt-4">
            © 2024 GlowUp AI. Powered by Base and AI.
          </div>
        </div>
      </footer>
    </div>
  )
}

