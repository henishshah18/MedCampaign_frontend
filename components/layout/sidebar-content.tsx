'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { useQuery } from '@tanstack/react-query'
import { BarChart3, Calendar, Users } from 'lucide-react'

import { cn } from '@/lib/utils'
import api from '@/lib/api'
import { Button } from '@/components/ui/button'

const sidebarItems = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: BarChart3,
    description: 'Overview & Analytics',
  },
  {
    title: 'Scheduling',
    href: '/scheduling',
    icon: Calendar,
    description: 'Manage Appointments',
  },
  {
    title: 'Handoffs',
    href: '/handoffs',
    icon: Users,
    description: 'Human Interventions',
  },
]

export function SidebarContent(): JSX.Element {
  const pathname = usePathname()

  const { data } = useQuery({
    queryKey: ['admin', 'dashboard-stats'],
    queryFn: async () =>
      (await api.get('/api/v1/admin/dashboard-stats')).data as {
        kpis: {
          appointments_booked_month: number
          handoffs_requiring_action: number
          active_recovery_campaigns: number
        }
        conversion_rates: { recovery_rate_percent: number; recall_rate_percent: number }
      },
  })

  const todayRange = (() => {
    const start = new Date()
    start.setHours(0, 0, 0, 0)
    const end = new Date()
    end.setHours(23, 59, 59, 999)
    return { start: start.toISOString(), end: end.toISOString() }
  })()

  const { data: todayAppointments } = useQuery({
    queryKey: ['admin', 'appointments', 'today-count', todayRange.start, todayRange.end],
    queryFn: async () => {
      const res = await api.get('/api/v1/admin/appointments', {
        params: { start_date: todayRange.start, end_date: todayRange.end },
      })
      return res.data as { appointments: unknown[] }
    },
  })

  const todays = todayAppointments?.appointments?.length ?? 0
  const handoffs = data?.kpis.handoffs_requiring_action ?? 0
  const campaigns = data?.kpis.active_recovery_campaigns ?? 0

  return (
    <div className="space-y-4 py-6">
      <div className="px-4 py-2">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">Navigation</h2>
        <div className="space-y-2">
          {sidebarItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant="ghost"
                  className={cn(
                    'w-full justify-start h-auto p-3 text-left hover:bg-gray-50 transition-all duration-200',
                    isActive && 'bg-primary/10 text-primary hover:bg-primary/15 border-r-2 border-primary',
                  )}
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center space-x-3">
                      <item.icon className={cn('h-5 w-5', isActive ? 'text-primary' : 'text-gray-500')} />
                      <div>
                        <div className={cn('font-medium', isActive ? 'text-primary' : 'text-gray-700')}>{item.title}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{item.description}</div>
                      </div>
                    </div>
                    {/* No badges on mobile or desktop */}
                  </div>
                </Button>
              </Link>
            )
          })}
        </div>
      </div>

      <div className="px-4">
        <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg p-4 border border-primary/20">
          <h3 className="font-semibold text-primary mb-2">Quick Stats</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Today's Appointments</span>
              <span className="font-medium">{todays}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Pending Handoffs</span>
              <span className="font-medium">{handoffs}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Active Campaigns</span>
              <span className="font-medium">{campaigns}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


