"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { useQuery } from '@tanstack/react-query'
import api from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { MoreHorizontal, Phone, Mail, MessageSquare } from 'lucide-react'

type CampaignRow = {
  campaign_id: string
  patient_name: string
  campaign_type: string
  status: string
  last_updated?: string
}

function useRecentCampaigns() {
  return useQuery({
    queryKey: ['admin', 'campaigns', 'recent'],
    queryFn: async () => {
      const res = await api.get('/api/v1/admin/campaigns')
      return res.data as { campaigns: CampaignRow[] }
    },
  })
}

function getCampaignStatusColor(status: string) {
  switch (status) {
    case 'recovered':
      return 'bg-green-100 text-green-800 border-green-200'
    case 're_engaged':
    case 'booking_initiated':
      return 'bg-blue-100 text-blue-800 border-blue-200'
    case 'handoff_required':
      return 'bg-amber-100 text-amber-800 border-amber-200'
    case 'recovery_declined':
    case 'recovery_failed':
      return 'bg-red-100 text-red-800 border-red-200'
    case 'attempting_recovery':
      return 'bg-purple-100 text-purple-800 border-purple-200'
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200'
  }
}

function getCampaignStatusLabel(status: string) {
  switch (status) {
    case 'attempting_recovery':
      return 'Attempting Recovery'
    case 're_engaged':
      return 'Re-engaged'
    case 'booking_initiated':
      return 'Booking Initiated'
    case 'handoff_required':
      return 'Handoff Required'
    case 'recovered':
      return 'Recovered'
    case 'recovery_failed':
      return 'Recovery Failed'
    case 'recovery_declined':
      return 'Recovery Declined'
    default:
      return status
  }
}

function getMethodIcon(method: string) {
  switch (method) {
    case 'Phone':
      return <Phone className="h-4 w-4" />
    case 'Email':
      return <Mail className="h-4 w-4" />
    case 'SMS':
      return <MessageSquare className="h-4 w-4" />
    default:
      return <MessageSquare className="h-4 w-4" />
  }
}

export function ActivityTables() {
  const { data } = useRecentCampaigns()
  const recentActivity = data?.campaigns ?? []
  return (
    <div className="grid grid-cols-1 xl:grid-cols-1 gap-6 mb-8">
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader>
          <CardTitle>Recent Campaign Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Campaign</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Updated</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentActivity.map((activity, idx) => (
                <TableRow key={activity.campaign_id ?? idx} className="hover:bg-gray-50">
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">
                          {activity.patient_name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{activity.patient_name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{activity.campaign_type}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={getCampaignStatusColor(activity.status)}>
                      {getCampaignStatusLabel(activity.status)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-500 text-sm">
                    {activity.last_updated
                      ? new Date(activity.last_updated).toLocaleString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })
                      : ''}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
