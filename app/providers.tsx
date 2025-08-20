'use client'

import { Provider } from 'react-redux'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { store } from '@/lib/store'
import { useEffect, useState } from 'react'
import { Toaster } from 'sonner'
import { useDispatch } from 'react-redux'
import { login } from '@/lib/slices/authSlice'
import api from '@/lib/api'

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient())
  const AuthBootstrap = () => {
    const dispatch = useDispatch()
    useEffect(() => {
      const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null
      if (!token) return
      ;(async () => {
        try {
          const me = await api.get('/api/v1/users/me')
          const user = me.data
          dispatch(
            login({
              email: user.email,
              name: user.name,
              role: user.role,
              clinicName: user.clinicName ?? 'Clinic',
            })
          )
        } catch {
          // If token invalid, clear it
          try { localStorage.removeItem('authToken') } catch {}
        }
      })()
    }, [dispatch])
    return null
  }

  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <AuthBootstrap />
        {children}
        {/* Explicitly setting position and closeButton, and attempting to justify content to the end */}
        <Toaster 
          richColors 
          position="top-right" 
          closeButton 
          // This class targets the direct children (individual toasts) and tries to justify their content to the end.
          // This is an attempt to override potential default alignment issues for the close button.
          className="[&>div]:justify-end" 
        />
      </QueryClientProvider>
    </Provider>
  )
}
