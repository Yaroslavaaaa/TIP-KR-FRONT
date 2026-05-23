import React, { useEffect, useState } from 'react'
import { analyticsAPI } from '../../api/analytics'
import { useNotification } from '../../hooks/useNotifications'

const ProjectAnalytics = ({ projectId }) => {
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)
  const { showError } = useNotification()

  useEffect(() => {
    if (projectId) fetchAnalytics()
  }, [projectId])

  const fetchAnalytics = async () => {
    try {
      const response = await analyticsAPI.getProjectAnalytics(projectId)
      setAnalytics(response.data)
    } catch {
      showError('Ошибка загрузки аналитики')
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="analytics-card-inner">Загрузка...</div>
  if (!analytics) return null

  const stats = [
    { label: 'Всего задач', value: analytics.total_tasks, cls: 'bar-blue' },
    { label: 'Выполнено', value: analytics.completed_tasks, cls: 'bar-green' },
    { label: 'В работе', value: analytics.in_progress_tasks, cls: 'bar-yellow' },
    { label: 'К выполнению', value: analytics.todo_tasks, cls: 'bar-purple' },
    { label: 'Просрочено', value: analytics.overdue_tasks, cls: 'bar-red' },
    { label: 'Высокий риск', value: analytics.high_risk_tasks, cls: 'bar-orange' },
  ]

  const max = Math.max(...stats.map(s => s.value), 1)

  return (
    <div className="analytics-card">
      <div className="analytics-card-inner">

        <div className="analytics-section-title">
          Статистика задач
        </div>

        <div className="analytics-stats">
          {stats.map(s => (
            <div key={s.label} className="analytics-stat">
              <div className="analytics-stat-row">
                <span>{s.label}</span>
                <span>{s.value}</span>
              </div>

              <div className="analytics-stat-bar">
                <div
                  className={`analytics-stat-fill ${s.cls}`}
                  style={{ width: `${(s.value / max) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default ProjectAnalytics