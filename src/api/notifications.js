import api from './axios'

export const notificationsAPI = {
  getAll: () => api.get('/notifications'),
  
  getUnread: () => api.get('/notifications/unread'),
  
  getUnreadCount: () => api.get('/notifications/unread/count'),
  
  markAsRead: (id) => api.put(`/notifications/${id}/read`),
  
  markAllAsRead: () => api.put('/notifications/read-all'),
  
  delete: (id) => api.delete(`/notifications/${id}`),
}