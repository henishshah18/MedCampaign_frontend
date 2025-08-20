import { MessageSquare, RefreshCw, TrendingUp, Clock } from 'lucide-react'

const stats = [
  { 
    value: '73%', 
    label: 'Cold Lead Recovery Rate',
    icon: MessageSquare,
    description: 'Average success rate in reactivating dormant leads'
  },
  { 
    value: '2.8x', 
    label: 'Patient Recall Success',
    icon: RefreshCw,
    description: 'Improved return rates with automated follow-ups'
  },
  { 
    value: '89%', 
    label: 'Campaign Conversion Rate',
    icon: TrendingUp,
    description: 'Leads that convert after recovery campaigns'
  },
  { 
    value: '24/7', 
    label: 'Automated Campaign Monitoring',
    icon: Clock,
    description: 'Continuous optimization and performance tracking'
  }
]

export function LandingStats() {
  return (
    <div className="py-24 bg-gradient-to-r from-primary via-primary/90 to-primary relative overflow-hidden" id="stats">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-white/5"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Real Results from
            <span className="text-secondary block">Real Medical Campaigns</span>
          </h2>
          <p className="text-xl text-secondary/90 max-w-3xl mx-auto leading-relaxed">
            Join hundreds of medical practices that have transformed their lead recovery 
            and patient recall campaigns with our AI-powered automation platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6 group-hover:bg-white/30 transition-colors">
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-5xl md:text-6xl font-bold text-white mb-3">
                  {stat.value}
                </div>
                <div className="text-secondary text-lg font-semibold mb-2">
                  {stat.label}
                </div>
                <div className="text-secondary/80 text-sm">
                  {stat.description}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 text-secondary/90">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm">Live data from active campaigns</span>
            </div>
            <div className="w-px h-4 bg-secondary/50"></div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-secondary rounded-full animate-pulse"></div>
              <span className="text-sm">Updated in real-time</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
