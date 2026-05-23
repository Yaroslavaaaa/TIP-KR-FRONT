import api from './axios'

export const commentsAPI = {
  getByTask: (taskId) => api.get(`/tasks/${taskId}/comments`),
  
  create: (taskId, data) => api.post(`/tasks/${taskId}/comments`, data),
  
  delete: (commentId) => api.delete(`/comments/${commentId}`),
}