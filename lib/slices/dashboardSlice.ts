import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface DashboardState {
  dateFilter: string
  metrics: {
    activeRecoveryCampaigns: number
    activeRecallCampaigns: number
    engagedLeads: number
    humanHandoffQueue: number
    recoveries: number
    recoveryRate: number
    recallRate: number
    totalPatients: number
    appointmentsToday: number
    missedAppointments: number
    revenue: number
    conversionRate: number
    avgResponseTime: number
    patientSatisfaction: number
    campaignSuccess: number
  }
}

const initialState: DashboardState = {
  dateFilter: 'This Month',
  metrics: {
    activeRecoveryCampaigns: 24,
    activeRecallCampaigns: 18,
    engagedLeads: 156,
    humanHandoffQueue: 7,
    recoveries: 42,
    recoveryRate: 68,
    recallRate: 72,
    totalPatients: 1247,
    appointmentsToday: 12,
    missedAppointments: 8,
    revenue: 45680,
    conversionRate: 34.5,
    avgResponseTime: 2.3,
    patientSatisfaction: 4.7,
    campaignSuccess: 78.2,
  },
}

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setDateFilter: (state, action: PayloadAction<string>) => {
      state.dateFilter = action.payload
    },
  },
})

export const { setDateFilter } = dashboardSlice.actions
export default dashboardSlice.reducer
