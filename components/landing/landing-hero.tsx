'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Shield, Clock, Star, Phone, MessageSquare, RefreshCw } from 'lucide-react'
import Link from 'next/link'

export function LandingHero() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-50 via-white to-secondary overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl opacity-60"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-secondary to-transparent rounded-full blur-3xl opacity-60"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary border border-primary/20 rounded-full">
              <Shield className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">HIPAA Compliant & Secure</span>
            </div>
            
            {/* Main Headline */}
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
                Streamline Your
                <span className="block text-primary">Medical Campaigns</span>
                <span className="text-4xl lg:text-5xl text-gray-700">
                  with AI-Powered Lead Recovery
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed max-w-2xl">
                Automate patient recovery and recall campaigns with AI-powered conversations, 
                intelligent handoffs, and comprehensive appointment management. Transform dormant 
                leads into active patients.
              </p>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/signin">
                <Button size="lg" className="text-lg px-8 py-4 bg-primary hover:bg-primary/90 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="text-lg px-8 py-4 border-2 border-gray-300 hover:border-primary hover:bg-secondary transition-all duration-300">
                <Phone className="mr-2 h-5 w-5" />
                Book Demo
              </Button>
            </div>
            
            {/* Social Proof */}
            <div className="flex items-center gap-8 pt-4">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-medium text-gray-700">4.9/5 (500+ reviews)</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Shield className="h-4 w-4 text-primary" />
                <span>Trusted by 500+ practices</span>
              </div>
            </div>
          </div>
          
          {/* Right Content - Lead Capture Form */}
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100 relative -z-10">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-2">Get Started Today</h3>
                <p className="text-gray-600">Join successful practices growing with AI</p>
              </div>
              
              <form className="space-y-5">
                <div>
                  <input
                    type="text"
                    placeholder="Practice Name"
                    className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500"
                  />
                </div>
                <div>
                  <select className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-gray-900">
                    <option>Practice Size</option>
                    <option>Solo Practice</option>
                    <option>2-5 Providers</option>
                    <option>6-10 Providers</option>
                    <option>10+ Providers</option>
                  </select>
                </div>
                <Button className="w-full py-4 bg-primary hover:bg-primary/90 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                  Start Free Trial
                </Button>
              </form>
              
              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Shield className="h-3 w-3 text-primary" />
                    <span>No credit card</span>
                  </div>
                  <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div className="flex items-center gap-1">
                    <Shield className="h-3 w-3 text-primary" />
                    <span>14-day trial</span>
                  </div>
                  <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div className="flex items-center gap-1">
                    <Shield className="h-3 w-3 text-primary" />
                    <span>Cancel anytime</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -top-6 -left-6 bg-white rounded-2xl shadow-lg p-4 border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                  <MessageSquare className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">73%</div>
                  <div className="text-xs text-gray-600">Recovery Rate</div>
                </div>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-lg p-4 border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                  <RefreshCw className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">2.8x</div>
                  <div className="text-xs text-gray-600">Recall Success</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
