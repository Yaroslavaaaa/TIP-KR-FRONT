import React from 'react'
import '../../styles/TaskDetailsPage.css'

const TaskPriorityBadge = ({ priority }) => {
  const priorityConfig = {
    low: {
      label: 'Низкий',
      className: 'priority-low',
    },
    medium: {
      label: 'Средний',
      className: 'priority-medium',
    },
    high: {
      label: 'Высокий',
      className: 'priority-high',
    },
    critical: {
      label: 'Критический',
      className: 'priority-critical',
    },
  }

  const config = priorityConfig[priority]

  if (!config) return null

  return (
    <span className={`task-badge ${config.className}`}>
      {config.label}
    </span>
  )
}

export default TaskPriorityBadge