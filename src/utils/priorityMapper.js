export const priorities = {
  low: { label: 'Низкий', color: 'green', order: 4 },
  medium: { label: 'Средний', color: 'yellow', order: 3 },
  high: { label: 'Высокий', color: 'orange', order: 2 },
  critical: { label: 'Критический', color: 'red', order: 1 }
}

export const getPriority = (priority) => {
  return priorities[priority] || { label: priority, color: 'gray', order: 5 }
}

export const getPriorityColor = (priority) => {
  const colors = {
    low: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-orange-100 text-orange-800',
    critical: 'bg-red-100 text-red-800'
  }
  return colors[priority] || 'bg-gray-100 text-gray-800'
}

export const sortByPriority = (tasks) => {
  return [...tasks].sort((a, b) => {
    return (priorities[a.priority]?.order || 5) - (priorities[b.priority]?.order || 5)
  })
}