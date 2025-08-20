'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useQuery } from '@tanstack/react-query'
import api from '@/lib/api'
import { TrendingUp, TrendingDown, Minus, Activity, Target, Calendar } from 'lucide-react'

export function CampaignSummary() {
  const { data } = useQuery({
    queryKey: ['admin', 'dashboard-stats'],
    queryFn: async () => (await api.get('/api/v1/admin/dashboard-stats')).data as {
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

  const lifetime = data?.charts.campaign_breakdown.lifetime
  const thisMonth = data?.charts.campaign_breakdown.this_month

  const getTrendIcon = (current: number, previous: number) => {
    if (current > previous) return <TrendingUp className="h-4 w-4 text-green-500" />
    if (current < previous) return <TrendingDown className="h-4 w-4 text-red-500" />
    return <Minus className="h-4 w-4 text-gray-500" />
  }

  const getTrendColor = (current: number, previous: number) => {
    if (current > previous) return 'text-green-600'
    if (current < previous) return 'text-red-600'
    return 'text-gray-600'
  }

  const summaryCards = [
    {
      title: 'Total Handoffs',
      lifetime: lifetime?.handoffs ?? 0,
      current: thisMonth?.handoffs ?? 0,
      icon: Activity,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Total Recovered',
      lifetime: lifetime?.recovered ?? 0,
      current: thisMonth?.recovered ?? 0,
      icon: Target,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Total Failed',
      lifetime: lifetime?.failed ?? 0,
      current: thisMonth?.failed ?? 0,
      icon: TrendingDown,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      title: 'Total Declined',
      lifetime: lifetime?.declined ?? 0,
      current: thisMonth?.declined ?? 0,
      icon: Minus,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Campaign Performance Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {summaryCards.map((card, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow border-0 shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {card.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${card.bgColor}`}>
                  <card.icon className={`h-4 w-4 ${card.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <div className="text-2xl font-bold text-gray-900">
                      {card.lifetime.toLocaleString()}
                    </div>
                    <div className="text-xs text-gray-500">Lifetime Total</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className={`text-lg font-semibold ${getTrendColor(card.current, card.lifetime / 12)}`}>
                        {card.current.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-500">This Month</div>
                    </div>
                    <div className="flex items-center gap-1">
                      {getTrendIcon(card.current, card.lifetime / 12)}
                      <span className="text-xs text-gray-500">
                        {card.lifetime > 0 ? ((card.current / (card.lifetime / 12)) * 100).toFixed(1) : 0}%
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Detailed Comparison Table */}
      <Card>
        <CardHeader>
          <CardTitle>Lifetime vs Current Month Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Metric</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-600">Lifetime Total</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-600">This Month</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-600">Monthly Average</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-600">Performance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="py-3 px-4 font-medium">Handoffs</td>
                  <td className="py-3 px-4 text-center">{lifetime?.handoffs.toLocaleString() ?? 0}</td>
                  <td className="py-3 px-4 text-center">{thisMonth?.handoffs.toLocaleString() ?? 0}</td>
                  <td className="py-3 px-4 text-center">
                    {lifetime?.handoffs ? Math.round(lifetime.handoffs / 12).toLocaleString() : 0}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center">
                      {getTrendIcon(thisMonth?.handoffs ?? 0, lifetime?.handoffs ? lifetime.handoffs / 12 : 0)}
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium">Recovered</td>
                  <td className="py-3 px-4 text-center text-green-600 font-semibold">
                    {lifetime?.recovered.toLocaleString() ?? 0}
                  </td>
                  <td className="py-3 px-4 text-center text-green-600 font-semibold">
                    {thisMonth?.recovered.toLocaleString() ?? 0}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {lifetime?.recovered ? Math.round(lifetime.recovered / 12).toLocaleString() : 0}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center">
                      {getTrendIcon(thisMonth?.recovered ?? 0, lifetime?.recovered ? lifetime.recovered / 12 : 0)}
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium">Failed</td>
                  <td className="py-3 px-4 text-center text-red-600 font-semibold">
                    {lifetime?.failed.toLocaleString() ?? 0}
                  </td>
                  <td className="py-3 px-4 text-center text-red-600 font-semibold">
                    {thisMonth?.failed.toLocaleString() ?? 0}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {lifetime?.failed ? Math.round(lifetime.failed / 12).toLocaleString() : 0}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center">
                      {getTrendIcon(thisMonth?.failed ?? 0, lifetime?.failed ? lifetime.failed / 12 : 0)}
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium">Declined</td>
                  <td className="py-3 px-4 text-center text-orange-600 font-semibold">
                    {lifetime?.declined.toLocaleString() ?? 0}
                  </td>
                  <td className="py-3 px-4 text-center text-orange-600 font-semibold">
                    {thisMonth?.declined.toLocaleString() ?? 0}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {lifetime?.declined ? Math.round(lifetime.declined / 12).toLocaleString() : 0}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center">
                      {getTrendIcon(thisMonth?.declined ?? 0, lifetime?.declined ? lifetime.declined / 12 : 0)}
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
