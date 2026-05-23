// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
  },
  PROJECTS: {
    BASE: '/projects',
    MEMBERS: '/projects/:id/members',
    INVITES: '/projects/:id/invites',
  },
  TASKS: {
    BASE: '/tasks',
    MY: '/tasks/my',
    STATUS: '/tasks/:id/status',
    RISK: '/tasks/:id/risk',
    HISTORY: '/tasks/:id/history',
  },
  ANALYTICS: {
    PROJECT: '/analytics/projects/:id',
    USER: '/analytics/projects/:id/users/:userId',
    DEADLINES: '/analytics/projects/:id/deadlines',
  },
  INVITES: {
    ACCEPT: '/invites/accept',
  }
}

// Task statuses
export const TASK_STATUS = {
  TODO: 'todo',
  IN_PROGRESS: 'in_progress',
  DONE: 'done',
  OVERDUE: 'overdue'
}

// Task priorities
export const TASK_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical'
}

// Member roles
export const MEMBER_ROLE = {
  OWNER: 'owner',
  MANAGER: 'manager',
  MEMBER: 'member'
}

// Invite statuses
export const INVITE_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  EXPIRED: 'expired',
  REVOKED: 'revoked'
}

// Notification types
export const NOTIFICATION_TYPE = {
  DEADLINE_SOON: 'deadline_soon',
  DEADLINE_OVERDUE: 'deadline_overdue',
  ASSIGNMENT: 'assignment',
  STATUS_CHANGE: 'status_change',
  COMMENT: 'comment',
  HIGH_RISK: 'high_risk'
}

// Local storage keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  THEME: 'theme',
  LANGUAGE: 'language'
}

// Default values
export const DEFAULTS = {
  PAGE_SIZE: 10,
  DEADLINE_CHECK_INTERVAL: 360, // minutes
  DEADLINE_WARNING_HOURS: 24,
  INVITE_EXPIRY_DAYS: 7
}

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Ошибка сети. Проверьте подключение к интернету',
  UNAUTHORIZED: 'Не авторизован. Пожалуйста, войдите снова',
  FORBIDDEN: 'Нет доступа к этому ресурсу',
  NOT_FOUND: 'Ресурс не найден',
  SERVER_ERROR: 'Внутренняя ошибка сервера',
  VALIDATION_ERROR: 'Проверьте правильность заполнения полей'
}

// Success messages
export const SUCCESS_MESSAGES = {
  LOGIN: 'Добро пожаловать!',
  LOGOUT: 'До свидания!',
  PROJECT_CREATED: 'Проект успешно создан',
  PROJECT_UPDATED: 'Проект успешно обновлен',
  PROJECT_DELETED: 'Проект успешно удален',
  TASK_CREATED: 'Задача успешно создана',
  TASK_UPDATED: 'Задача успешно обновлена',
  TASK_DELETED: 'Задача успешно удалена',
  TASK_STATUS_UPDATED: 'Статус задачи обновлен',
  INVITE_SENT: 'Приглашение отправлено',
  INVITE_ACCEPTED: 'Приглашение принято',
  INVITE_REVOKED: 'Приглашение отозвано'
}