'use client'

import { useSelector } from 'react-redux'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { RootState } from '@/lib/store'
import { TrendingUp, TrendingDown, Activity, Phone, Users, AlertTriangle, CheckCircle, Calendar, Target, BarChart3 } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import api from '@/lib/api'

export function MetricsGrid() {
  const fallback = useSelector((state: RootState) => state.dashboard.metrics)
  const { data } = useQuery({
    queryKey: ['admin', 'dashboard-stats'],
    queryFn: async () => (await api.get('/api/v1/admin/dashboard-stats')).data as {
      kpis: { 
        appointments_booked_month: number; 
        handoffs_requiring_action: number; 
        active_recovery_campaigns: number;
        active_recall_campaigns: number;
        engaged_leads_month: number;
        recoveries_month: number;
        lifetime_recoveries: number;
        lifetime_recall_recoveries: number;
      }
      conversion_rates: { 
        recovery_rate_percent: number; 
        recall_rate_percent: number;
        lifetime_recovery_rate_percent: number;
        lifetime_recall_rate_percent: number;
      }
      charts: {
        campaign_breakdown: {
          lifetime: {
            handoffs: number;
            active_recovery: number;
            active_recall: number;
            recovered: number;
            failed: number;
            declined: number;
          };
          this_month: {
            handoffs: number;
            active_recovery: number;
            active_recall: number;
            recovered: number;
            failed: number;
            declined: number;
          };
        };
      };
    },
  })

  const metrics = {
    // Current month metrics
    activeRecoveryCampaigns: data?.kpis.active_recovery_campaigns ?? fallback.activeRecoveryCampaigns,
    activeRecallCampaigns: data?.kpis.active_recall_campaigns ?? 0,
    engagedLeads: data?.kpis.engaged_leads_month ?? 0,
    humanHandoffQueue: data?.kpis.handoffs_requiring_action ?? fallback.humanHandoffQueue,
    recoveries: data?.kpis.recoveries_month ?? 0,
    appointmentsBooked: data?.kpis.appointments_booked_month ?? 0,
    
    // Lifetime metrics
    lifetimeRecoveries: data?.kpis.lifetime_recoveries ?? 0,
    lifetimeRecallRecoveries: data?.kpis.lifetime_recall_recoveries ?? 0,
    
    // Current month rates
    recoveryRate: data?.conversion_rates.recovery_rate_percent ?? fallback.recoveryRate,
    recallRate: data?.conversion_rates.recall_rate_percent ?? fallback.recallRate,
    
    // Lifetime rates
    lifetimeRecoveryRate: data?.conversion_rates.lifetime_recovery_rate_percent ?? 0,
    lifetimeRecallRate: data?.conversion_rates.lifetime_recall_rate_percent ?? 0,
    
    // Campaign breakdown
    lifetimeHandoffs: data?.charts.campaign_breakdown.lifetime.handoffs ?? 0,
    lifetimeRecovered: data?.charts.campaign_breakdown.lifetime.recovered ?? 0,
    lifetimeFailed: data?.charts.campaign_breakdown.lifetime.failed ?? 0,
    lifetimeDeclined: data?.charts.campaign_breakdown.lifetime.declined ?? 0,
    
    thisMonthHandoffs: data?.charts.campaign_breakdown.this_month.handoffs ?? 0,
    thisMonthRecovered: data?.charts.campaign_breakdown.this_month.recovered ?? 0,
    thisMonthFailed: data?.charts.campaign_breakdown.this_month.failed ?? 0,
    thisMonthDeclined: data?.charts.campaign_breakdown.this_month.declined ?? 0,
  }

  const metricCards = [
    // Current Month Performance
    {
      title: 'Active Recovery Campaigns',
      value: metrics.activeRecoveryCampaigns,
      description: 'Currently running',
      icon: Activity,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Active Recall Campaigns',
      value: metrics.activeRecallCampaigns,
      description: 'Currently running',
      icon: Phone,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Engaged Leads',
      value: metrics.engagedLeads,
      description: 'This month',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Human Handoff Queue',
      value: metrics.humanHandoffQueue,
      description: 'Requiring attention',
      icon: AlertTriangle,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50'
    },
    {
      title: 'Recoveries This Month',
      value: metrics.recoveries,
      description: 'Current month',
      icon: CheckCircle,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50'
    },
    {
      title: 'Appointments Booked',
      value: metrics.appointmentsBooked,
      description: 'This month',
      icon: Calendar,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50'
    },
    
    // Lifetime Performance
    {
      title: 'Lifetime Recoveries',
      value: metrics.lifetimeRecoveries,
      description: 'Total all time',
      icon: Target,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      title: 'Lifetime Recall Recoveries',
      value: metrics.lifetimeRecallRecoveries,
      description: 'Total all time',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    
    // Conversion Rates
    {
      title: 'Current Recovery Rate',
      value: `${metrics.recoveryRate}%`,
      description: 'This month',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Current Recall Rate',
      value: `${metrics.recallRate}%`,
      description: 'This month',
      icon: TrendingUp,
      color: 'text-teal-600',
      bgColor: 'bg-teal-50'
    },
    {
      title: 'Lifetime Recovery Rate',
      value: `${metrics.lifetimeRecoveryRate}%`,
      description: 'All time average',
      icon: BarChart3,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Lifetime Recall Rate',
      value: `${metrics.lifetimeRecallRate}%`,
      description: 'All time average',
      icon: BarChart3,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Current Month Metrics */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Month Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-6">
          {metricCards.slice(0, 6).map((metric, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow border-0 shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {metric.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                  <metric.icon className={`h-4 w-4 ${metric.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {metric.value}
                </div>
                <div className="flex items-center justify-start">
                  <p className="text-xs text-gray-500">
                    {metric.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Lifetime Performance */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Lifetime Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-6">
          {metricCards.slice(6, 8).map((metric, index) => (
            <Card key={index + 6} className="hover:shadow-md transition-shadow border-0 shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {metric.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                  <metric.icon className={`h-4 w-4 ${metric.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {metric.value}
                </div>
                <div className="flex items-center justify-start">
                  <p className="text-xs text-gray-500">
                    {metric.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Conversion Rates */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Conversion Rates</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {metricCards.slice(8).map((metric, index) => (
            <Card key={index + 8} className="hover:shadow-md transition-shadow border-0 shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {metric.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                  <metric.icon className={`h-4 w-4 ${metric.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {metric.value}
                </div>
                <div className="flex items-center justify-start">
                  <p className="text-xs text-gray-500">
                    {metric.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
