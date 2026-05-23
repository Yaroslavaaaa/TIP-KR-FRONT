import api from './axios'

export const invitesAPI = {
  create: (projectId, data) => api.post(`/projects/${projectId}/invites`, data),
  getProjectInvites: (projectId) => api.get(`/projects/${projectId}/invites`),
  revoke: (projectId, inviteId) => api.delete(`/projects/${projectId}/invites/${inviteId}`),
  accept: (token) => api.post(`/invites/accept?token=${token}`),
}