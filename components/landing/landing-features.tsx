import { Card, CardContent } from '@/components/ui/card'
import { MessageSquare, Phone, BarChart3, Shield, Users, Zap, Clock, RefreshCw } from 'lucide-react'

const features = [
  {
    icon: MessageSquare,
    title: 'AI-Powered Cold Lead Recovery',
    description: 'Intelligent outreach campaigns that re-engage dormant leads with personalized messaging'
  },
  {
    icon: RefreshCw,
    title: 'Patient Recall Optimization',
    description: 'Automated follow-up sequences that maximize patient return rates and appointment bookings'
  },
  {
    icon: Phone,
    title: 'Smart Handoff System',
    description: 'Seamless transition from AI conversations to human agents when personal touch is needed'
  },
  {
    icon: Shield,
    title: 'HIPAA Compliant & Secure',
    description: 'Enterprise-grade security ensuring patient data protection and regulatory compliance'
  },
  {
    icon: BarChart3,
    title: 'Campaign Performance Analytics',
    description: 'Track recovery rates, recall success, and ROI with detailed metrics and insights'
  },
  {
    icon: Zap,
    title: 'Real-time Lead Qualification',
    description: 'Instant scoring and prioritization of cold leads based on engagement potential'
  },
  {
    icon: Clock,
    title: 'Automated Follow-up Sequences',
    description: 'Never miss a follow-up with intelligent timing and multi-channel outreach'
  },
  {
    icon: Users,
    title: 'Multi-Practice Campaign Management',
    description: 'Scale your recovery and recall efforts across multiple locations and specialties'
  }
]

export function LandingFeatures() {
  return (
    <div className="py-24 bg-gradient-to-b from-white to-secondary/30" id="features">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-secondary border border-primary/20 rounded-full text-sm font-medium mb-6">
            <RefreshCw className="h-4 w-4 mr-2 text-primary" />
            Built for Lead Recovery & Patient Recall
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Everything You Need to
            <span className="text-primary block">Recover Leads & Retain Patients</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From cold lead reactivation to patient recall optimization, our comprehensive platform 
            handles every aspect of medical campaign management with AI-powered automation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white group">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary rounded-full mb-4 group-hover:bg-primary/10 transition-colors">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 text-gray-600">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <span className="text-sm">Trusted by 500+ medical practices for lead recovery</span>
            <div className="w-2 h-2 bg-primary rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  )
}
