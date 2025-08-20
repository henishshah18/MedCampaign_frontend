import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface ChatMessage {
  id: string
  sender: 'AI' | 'Patient'
  message: string
  timestamp: string
}

interface HandoffCampaign {
  id: string
  patientName: string
  campaignType: 'Recovery' | 'Recall'
  phone: string
  email: string
  source: string
  aiSummary: string
  chatHistory: ChatMessage[]
  handoffTime: string
}

interface HandoffState {
  campaigns: HandoffCampaign[]
  selectedCampaignId: string | null
}

const initialState: HandoffState = {
  campaigns: [
    {
      id: '1',
      patientName: 'Emily Johnson',
      campaignType: 'Recovery',
      phone: '(555) 987-6543',
      email: 'emily.johnson@email.com',
      source: 'Web Form',
      aiSummary: 'Patient expressed interest in rescheduling a missed appointment but has concerns about insurance coverage. AI attempted to address insurance questions but patient requested to speak with a human representative.',
      chatHistory: [
        {
          id: '1',
          sender: 'AI',
          message: 'Hi Emily! I noticed you missed your appointment last week. Would you like to reschedule?',
          timestamp: '2024-01-15T09:00:00Z'
        },
        {
          id: '2',
          sender: 'Patient',
          message: 'Yes, I would like to reschedule, but I have questions about my insurance coverage.',
          timestamp: '2024-01-15T09:05:00Z'
        },
        {
          id: '3',
          sender: 'AI',
          message: 'I can help with basic insurance questions. What specific concerns do you have?',
          timestamp: '2024-01-15T09:06:00Z'
        },
        {
          id: '4',
          sender: 'Patient',
          message: 'I need to speak with someone who can verify my benefits and explain my copay.',
          timestamp: '2024-01-15T09:10:00Z'
        }
      ],
      handoffTime: '2 hours ago'
    },
    {
      id: '2',
      patientName: 'Robert Chen',
      campaignType: 'Recall',
      phone: '(555) 456-7890',
      email: 'robert.chen@email.com',
      source: 'Facebook Ad',
      aiSummary: 'Patient is interested in annual checkup but has scheduling conflicts with current available slots. Requires flexible scheduling options that may need manual coordination.',
      chatHistory: [
        {
          id: '1',
          sender: 'AI',
          message: 'Hello Robert! It\'s time for your annual checkup. Would you like to schedule an appointment?',
          timestamp: '2024-01-15T10:00:00Z'
        },
        {
          id: '2',
          sender: 'Patient',
          message: 'Yes, but I work unusual hours. Do you have evening or weekend appointments?',
          timestamp: '2024-01-15T10:15:00Z'
        },
        {
          id: '3',
          sender: 'AI',
          message: 'Our regular hours are Monday-Friday 8AM-6PM. Let me check for any special arrangements.',
          timestamp: '2024-01-15T10:16:00Z'
        },
        {
          id: '4',
          sender: 'Patient',
          message: 'I really need weekend availability. Can someone call me to discuss options?',
          timestamp: '2024-01-15T10:20:00Z'
        }
      ],
      handoffTime: '4 hours ago'
    }
  ],
  selectedCampaignId: null,
}

const handoffSlice = createSlice({
  name: 'handoffs',
  initialState,
  reducers: {
    selectCampaign: (state, action: PayloadAction<string>) => {
      state.selectedCampaignId = action.payload
    },
  },
})

export const { selectCampaign } = handoffSlice.actions
export default handoffSlice.reducer
