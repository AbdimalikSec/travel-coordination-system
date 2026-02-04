export const API_BASE = "http://localhost:3000/api";

export const endpoints = {
  auth: {
    register: `${API_BASE}/auth/register`,
    login: `${API_BASE}/auth/login`,
    me: `${API_BASE}/auth/me`
  },
  destinations: `${API_BASE}/destinations`,
  trips: `${API_BASE}/trips`,
  users: `${API_BASE}/users`,
  dashboardStats: `${API_BASE}/dashboard/stats`
};