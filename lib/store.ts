import { configureStore } from '@reduxjs/toolkit'
import authSlice from './slices/authSlice'
import dashboardSlice from './slices/dashboardSlice'
import appointmentSlice from './slices/appointmentSlice'
import handoffSlice from './slices/handoffSlice'

export const store = configureStore({
  reducer: {
    auth: authSlice,
    dashboard: dashboardSlice,
    appointments: appointmentSlice,
    handoffs: handoffSlice,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
