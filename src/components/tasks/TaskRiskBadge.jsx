import React from 'react'
import '../../styles/TaskDetailsPage.css'

const TaskRiskBadge = ({ risk }) => {
  const riskConfig = {
    low: {
      label: 'Низкий риск',
      className: 'risk-low',
    },
    medium: {
      label: 'Средний риск',
      className: 'risk-medium',
    },
    high: {
      label: 'Высокий риск',
      className: 'risk-high',
    },
    critical: {
      label: 'Критический риск',
      className: 'risk-critical',
    },
  }

  if (!risk) return null

  const config = riskConfig[risk]

  return (
    <span className={`task-badge ${config.className}`}>
      {config.label}
    </span>
  )
}

export default TaskRiskBadge