const rawBase = (import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000').replace(
  /\/+$/,
  '',
)
const API_ORIGIN = rawBase.replace(/\/api(\/v1)?$/, '')

function getStoredToken() {
  try {
    const raw = localStorage.getItem('medislot_auth')
    return raw ? JSON.parse(raw)?.token : null
  } catch {
    return null
  }
}

async function request(path, { body, token, headers = {}, ...options } = {}) {
  const authToken = token ?? getStoredToken()
  const response = await fetch(`${API_ORIGIN}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
    ...options,
  })

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    const message =
      data?.message ||
      (Array.isArray(data?.errors) ? data.errors.join(', ') : null) ||
      `Request failed with status ${response.status}`
    const error = new Error(message)
    error.status = response.status
    error.data = data
    throw error
  }

  return data
}

export const api = {
  login: (credentials) => request('/api/v1/auth/login', { method: 'POST', body: credentials }),

  register: (payload) => request('/api/v1/auth/register', { method: 'POST', body: payload }),

  getDoctors: async () => {
    const data = await request('/api/v1/doctors')
    return Array.isArray(data) ? data : data?.doctors ?? []
  },

  updateDoctorAvailability: async (id, isAvailable, token) => {
    const data = await request(`/api/v1/doctors/${id}`, {
      method: 'PATCH',
      body: { isAvailable },
      token,
    })
    return data?.doctor ?? data
  },

  getMyAppointments: async (token) => {
    const data = await request('/api/v1/appointments/my', { token })
    return Array.isArray(data) ? data : data?.appointments ?? []
  },

  createAppointment: async (payload, token) => {
    const data = await request('/api/v1/appointments', {
      method: 'POST',
      body: payload,
      token,
    })
    return data?.appointment ?? data
  },

  cancelAppointment: async (id, token) => {
    const data = await request(`/api/v1/appointments/${id}/cancel`, {
      method: 'PATCH',
      token,
    })
    return data?.appointment ?? data
  },

  updateAppointmentStatus: async (id, status, token) => {
    const data = await request(`/api/v1/appointments/${id}/status`, {
      method: 'PATCH',
      body: { status },
      token,
    })
    return data?.appointment ?? data
  },
}
