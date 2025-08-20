'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, CheckCircle, Star, Clock } from 'lucide-react'
import Link from 'next/link'

export function LandingCTA() {
  return (
    <div className="py-24 bg-gradient-to-br from-secondary/30 via-white to-secondary/20" id="pricing">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6">
            <CheckCircle className="h-4 w-4 mr-2" />
            Limited Time Offer
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Ready to Transform Your
            <span className="text-primary block">Lead Recovery Campaigns?</span>
          </h2>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join hundreds of successful medical practices that have increased their cold lead 
            recovery by 73% and improved patient recall rates by 2.8x. Start your free trial 
            today and see the difference AI-powered campaign automation can make.
          </p>
          
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">14 Days</div>
                <div className="text-gray-600">Free Trial</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">$0</div>
                <div className="text-gray-600">Setup Fee</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                <div className="text-gray-600">Campaign Monitoring</div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signin">
                <Button size="lg" className="text-lg px-10 py-4 bg-primary hover:bg-primary/90 shadow-lg">
                  Start Free Trial Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="text-lg px-10 py-4 border-2 border-gray-300 hover:border-primary hover:bg-secondary transition-colors">
                <Clock className="mr-2 h-5 w-5" />
                Schedule Demo
              </Button>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-gray-600 mb-8">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span>Full access to all features</span>
            </div>
          </div>
          
          <div className="bg-gray-100 rounded-xl p-6">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                ))}
              </div>
              <span className="text-gray-700 font-medium">4.9/5 from 500+ reviews</span>
            </div>
            <p className="text-gray-600 text-sm">
              "This platform revolutionized our cold lead recovery. We're converting 73% of 
              dormant leads and our patient recall campaigns are 2.8x more effective." 
              <span className="font-medium text-gray-700">- Dr. Michael Chen, Premier Medical Group</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
