import axios from 'axios'

// Use absolute paths like "/api/v1/..." in callers. If NEXT_PUBLIC_API_URL is set, it should be
// a full origin (e.g., https://api.example.com) so absolute paths still work.
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || '',
  timeout: 10000,
})

// Request interceptor for auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken')
      window.location.href = '/signin'
    }
    return Promise.reject(error)
  }
)

export default api
