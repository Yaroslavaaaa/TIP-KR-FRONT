export const taskStatuses = {
  todo: { label: 'К выполнению', color: 'gray', icon: '📋' },
  in_progress: { label: 'В работе', color: 'blue', icon: '⚙️' },
  done: { label: 'Выполнена', color: 'green', icon: '✅' },
  overdue: { label: 'Просрочена', color: 'red', icon: '⚠️' }
}

export const getTaskStatus = (status) => {
  return taskStatuses[status] || { label: status, color: 'gray', icon: '📌' }
}

export const projectStatuses = {
  active: { label: 'Активный', color: 'green' },
  completed: { label: 'Завершен', color: 'blue' },
  onHold: { label: 'Приостановлен', color: 'yellow' },
  cancelled: { label: 'Отменен', color: 'red' }
}

export const getProjectStatus = (status) => {
  return projectStatuses[status] || { label: status, color: 'gray' }
}

export const inviteStatuses = {
  pending: { label: 'Ожидает', color: 'yellow' },
  accepted: { label: 'Принято', color: 'green' },
  expired: { label: 'Истекло', color: 'gray' },
  revoked: { label: 'Отозвано', color: 'red' }
}

export const getInviteStatus = (status) => {
  return inviteStatuses[status] || { label: status, color: 'gray' }
}