'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Activity } from 'lucide-react'

export function LandingNavbar() {
  return (
    <nav className="bg-white/95 backdrop-blur-sm border-b border-gray-200 fixed top-0 left-0 right-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
              <div className="bg-gradient-to-br from-primary to-primary/80 rounded-xl p-2 shadow-sm">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-gray-900">MedCampaign</span>
                <div className="text-xs text-gray-500 -mt-1">Lead Recovery & Patient Recall</div>
              </div>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <Link href="#features" className="text-gray-600 hover:text-primary transition-colors font-medium">
              Features
            </Link>
            <Link href="#stats" className="text-gray-600 hover:text-primary transition-colors font-medium">
              Results
            </Link>
            <Link href="#pricing" className="text-gray-600 hover:text-primary transition-colors font-medium">
              Pricing
            </Link>
            <Link href="#contact" className="text-gray-600 hover:text-primary transition-colors font-medium">
              Contact
            </Link>
          </div>

          <div className="flex items-center space-x-3">
            <Link href="/signin">
              <Button variant="ghost" className="font-medium text-gray-600 hover:text-primary hover:bg-primary/5">
                Sign In
              </Button>
            </Link>
            <Link href="/signin">
              <Button className="font-medium shadow-sm bg-primary hover:bg-primary/90">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
