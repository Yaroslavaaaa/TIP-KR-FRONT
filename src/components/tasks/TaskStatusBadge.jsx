import React from 'react'
import '../../styles/TaskDetailsPage.css'

const TaskStatusBadge = ({ status }) => {
  const statusConfig = {
    todo: {
      label: 'К выполнению',
      className: 'status-todo',
    },
    in_progress: {
      label: 'В работе',
      className: 'status-progress',
    },
    done: {
      label: 'Завершено',
      className: 'status-done',
    },
    overdue: {
      label: 'Просрочено',
      className: 'status-overdue',
    },
  }

  const config = statusConfig[status]

  if (!config) return null

  return (
    <span className={`task-badge ${config.className}`}>
      {config.label}
    </span>
  )
}

export default TaskStatusBadge