const BASE_URL = 'https://mock-backend-hintro.vercel.app'

const fetchWithUser = async (endpoint, userId) => {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: { 'x-user-id': userId }
  })
  if (!res.ok) throw new Error(`API error: ${res.status}`)
  return res.json()
}

export const api = {
  getProfile:    (userId) => fetchWithUser('/api/auth/profile', userId),
  getDashboard:  (userId) => fetchWithUser('/api/auth/dashboard', userId),
  getStats:      (userId) => fetchWithUser('/api/call-sessions/stats', userId),
  getCallHistory:(userId, limit = 10) => fetchWithUser(`/api/call-sessions?limit=${limit}`, userId),
}
