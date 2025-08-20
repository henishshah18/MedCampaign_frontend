'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useQuery } from '@tanstack/react-query'
import api from '@/lib/api'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

export function PerformanceCharts() {
  const { data } = useQuery({
    queryKey: ['admin', 'dashboard-stats'],
    queryFn: async () => (await api.get('/api/v1/admin/dashboard-stats')).data as {
      charts: {
        performance_timeseries: Array<{
          month: string;
          recovery_rate_percent: number;
          recall_rate_percent: number;
          recoveries: number;
          recall_recoveries: number;
        }>;
      };
    },
  })

  // Filter data to only show 2025 onwards, removing any 2024 data
  const performanceData = (data?.charts.performance_timeseries ?? [])
    .filter(item => {
      const year = parseInt(item.month.split('-')[0])
      return year >= 2025
    })
    .sort((a, b) => a.month.localeCompare(b.month))

  return (
    <div className="space-y-8">
      {/* Performance Timeseries Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Trends (2025 onwards)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="recovery_rate_percent" 
                  stroke="#3B82F6" 
                  strokeWidth={2}
                  name="Recovery Rate %"
                />
                <Line 
                  type="monotone" 
                  dataKey="recall_rate_percent" 
                  stroke="#10B981" 
                  strokeWidth={2}
                  name="Recall Rate %"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Recovery Numbers Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Recovery Numbers (2025 onwards)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="recoveries" fill="#3B82F6" name="Recoveries" />
                <Bar dataKey="recall_recoveries" fill="#10B981" name="Recall Recoveries" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
