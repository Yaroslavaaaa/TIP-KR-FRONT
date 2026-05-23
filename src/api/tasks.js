import api from './axios'

export const tasksAPI = {
  getUserTasks: (params) => api.get('/tasks/my', { params }),
  
  getProjectTasksWithRole: (projectId) => api.get(`/projects/${projectId}/tasks`),
  
  getAllTasksWithContext: () => api.get('/tasks/context'),
  
  getById: (id) => api.get(`/tasks/${id}`),
  create: (projectId, data) => api.post(`/projects/${projectId}/tasks`, data),
  getProjectTasksWithRole: (projectId) => api.get(`/projects/${projectId}/tasks`),
  update: (id, data) => api.put(`/tasks/${id}`, data),
  delete: (id) => api.delete(`/tasks/${id}`),
  updateStatus: (id, status) => api.put(`/tasks/${id}/status`, { status }),
  getRisk: (id) => api.get(`/tasks/${id}/risk`),
  getHistory: (id) => api.get(`/tasks/${id}/history`),
}