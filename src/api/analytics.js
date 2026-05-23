import api from './axios'

export const analyticsAPI = {
  getProjectAnalytics: (projectId) => api.get(`/analytics/projects/${projectId}`),
  getUserPerformance: (projectId, userId) => api.get(`/analytics/projects/${projectId}/users/${userId}`),
  getDeadlineReport: (projectId) => api.get(`/analytics/projects/${projectId}/deadlines`),
}