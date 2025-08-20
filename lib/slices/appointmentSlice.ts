import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface Appointment {
  id: string
  patientName: string
  email: string
  phone: string
  serviceName: string
  date: string
  time: string
  doctor: string
  completed: boolean
  followUpDate?: string | null // Added optional followUpDate
}

interface AppointmentState {
  appointments: Appointment[]
}

const initialState: AppointmentState = {
  appointments: [
    {
      id: '1',
      patientName: 'John Smith',
      email: 'john.smith@email.com',
      phone: '(555) 123-4567',
      serviceName: 'General Checkup',
      date: '2025-08-08', // Today's date
      time: '09:00',
      doctor: 'Dr. Johnson',
      completed: false,
    },
    {
      id: '2',
      patientName: 'Sarah Wilson',
      email: 'sarah.wilson@email.com',
      phone: '(555) 234-5678',
      serviceName: 'Dental Cleaning',
      date: '2025-08-08', // Today's date
      time: '10:30',
      doctor: 'Dr. Davis',
      completed: true,
    },
    {
      id: '3',
      patientName: 'Mike Brown',
      email: 'mike.brown@email.com',
      phone: '(555) 345-6789',
      serviceName: 'Physical Therapy',
      date: '2025-08-08', // Today's date
      time: '14:00',
      doctor: 'Dr. Martinez',
      completed: false,
    },
    {
      id: '4',
      patientName: 'Emily White',
      email: 'emily.white@email.com',
      phone: '(555) 456-7890',
      serviceName: 'Consultation',
      date: '2025-08-08', // Today's date
      time: '11:00',
      doctor: 'Dr. Wilson',
      completed: false,
    },
    {
      id: '5',
      patientName: 'David Green',
      email: 'david.green@email.com',
      phone: '(555) 567-8901',
      serviceName: 'Follow-up',
      date: '2025-08-08', // Today's date
      time: '15:30',
      doctor: 'Dr. Johnson',
      completed: false,
    },
    {
      id: '6',
      patientName: 'Olivia Black',
      email: 'olivia.black@email.com',
      phone: '(555) 678-9012',
      serviceName: 'Vaccination',
      date: '2025-08-09', // Tomorrow's date
      time: '09:30',
      doctor: 'Dr. Davis',
      completed: false,
    },
  ],
}

const appointmentSlice = createSlice({
  name: 'appointments',
  initialState,
  reducers: {
    addAppointment: (state, action: PayloadAction<Omit<Appointment, 'id' | 'completed' | 'followUpDate'>>) => {
      const newAppointment: Appointment = {
        ...action.payload,
        id: Date.now().toString(),
        completed: false,
        followUpDate: null, // Initialize followUpDate as null
      }
      state.appointments.push(newAppointment)
    },
    toggleAppointmentComplete: (state, action: PayloadAction<{ id: string; followUpDate?: string | null }>) => {
      const { id, followUpDate } = action.payload
      const appointment = state.appointments.find(apt => apt.id === id)
      if (appointment) {
        appointment.completed = !appointment.completed
        // Only update followUpDate if marking as completed and a date is provided
        if (appointment.completed && followUpDate) {
          appointment.followUpDate = followUpDate
        } else if (!appointment.completed) {
          // Clear followUpDate if reopening
          appointment.followUpDate = null
        }
      }
    },
    deleteAppointment: (state, action: PayloadAction<string>) => {
      state.appointments = state.appointments.filter(apt => apt.id !== action.payload)
    },
  },
})

export const { addAppointment, toggleAppointmentComplete, deleteAppointment } = appointmentSlice.actions
export default appointmentSlice.reducer
