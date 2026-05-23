export const riskLevels = {
  low: { label: 'Низкий риск', color: 'green', severity: 1 },
  medium: { label: 'Средний риск', color: 'yellow', severity: 2 },
  high: { label: 'Высокий риск', color: 'orange', severity: 3 },
  critical: { label: 'Критический риск', color: 'red', severity: 4 }
}

export const getRiskLevel = (risk) => {
  return riskLevels[risk] || { label: risk, color: 'gray', severity: 0 }
}

export const calculateRisk = (task) => {
  if (!task.deadline || task.status === 'done') {
    return 'low'
  }

  const now = new Date()
  const deadline = new Date(task.deadline)
  const hoursUntilDeadline = (deadline - now) / (1000 * 60 * 60)

  if (hoursUntilDeadline <= 6) {
    return 'critical'
  }
  
  if (hoursUntilDeadline <= 24 && task.status !== 'in_progress') {
    return 'high'
  }
  
  if ((task.priority === 'high' || task.priority === 'critical') && 
      hoursUntilDeadline <= 48 && task.status !== 'in_progress') {
    return 'high'
  }
  
  if (hoursUntilDeadline <= 48) {
    return 'medium'
  }
  
  return 'low'
}

export const getRiskColor = (risk) => {
  const colors = {
    low: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-orange-100 text-orange-800',
    critical: 'bg-red-100 text-red-800'
  }
  return colors[risk] || 'bg-gray-100 text-gray-800'
}