import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default api

export const authApi = {
  login: (mobile, password) => api.post('/auth/login/json', { mobile, password }),
  me: () => api.get('/auth/me'),
}

export const servicesApi = {
  list: () => api.get('/services/'),
}

export const barbersApi = {
  list: () => api.get('/barbers/'),
}

export const appointmentsApi = {
  book: (data) => api.post('/appointments/book', data),
  list: (params) => api.get('/appointments/', { params }),
  update: (id, data) => api.patch(`/appointments/${id}`, data),
}

export const dashboardApi = {
  kpis: () => api.get('/dashboard/kpis'),
  revenue: (period = 'weekly') => api.get('/dashboard/revenue', { params: { period } }),
  payments: () => api.get('/dashboard/payments'),
}

export const walkInsApi = {
  list: () => api.get('/walk-ins'),
  create: (data) => api.post('/walk-ins', data),
}

export const paymentsApi = {
  list: () => api.get('/payments'),
  create: (data) => api.post('/payments', data),
}

export const customersApi = {
  list: () => api.get('/customers/'),
}

export const inventoryApi = {
  list: () => api.get('/inventory'),
}
