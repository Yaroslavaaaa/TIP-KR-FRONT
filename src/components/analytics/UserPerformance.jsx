import React, { useEffect, useState } from 'react'
import { analyticsAPI } from '../../api/analytics'
import { useNotification } from '../../hooks/useNotifications'

const UserPerformance = ({ projectId, userId }) => {
  const [performance, setPerformance] = useState(null)
  const [loading, setLoading] = useState(true)
  const { showError } = useNotification()

  useEffect(() => {
    if (projectId && userId) fetchPerformance()
  }, [projectId, userId])

  const fetchPerformance = async () => {
    try {
      const res = await analyticsAPI.getUserPerformance(projectId, userId)
      setPerformance(res.data)
    } catch {
      showError('Ошибка загрузки эффективности')
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="analytics-card-inner">Загрузка...</div>
  if (!performance) return null

  const rate = performance.completion_rate

  const rateColor =
    rate >= 80 ? '#10b981' :
    rate >= 50 ? '#f59e0b' : '#ef4444'

  return (
    <div className="analytics-card">
      <div className="analytics-card-inner">

        <div className="analytics-section-title">
          Эффективность: {performance.username}
        </div>

        <div className="performance-grid">

          <div className="performance-card">
            <div className="performance-value">{performance.total_tasks}</div>
            <div className="performance-label">Всего</div>
          </div>

          <div className="performance-card">
            <div className="performance-value" style={{ color: '#10b981' }}>
              {performance.completed_tasks}
            </div>
            <div className="performance-label">Выполнено</div>
          </div>

          <div className="performance-card">
            <div className="performance-value" style={{ color: '#ef4444' }}>
              {performance.overdue_tasks}
            </div>
            <div className="performance-label">Просрочено</div>
          </div>

          <div className="performance-card">
            <div className="performance-value" style={{ color: rateColor }}>
              {rate.toFixed(1)}%
            </div>
            <div className="performance-label">Выполняемость</div>
          </div>

        </div>

      </div>
    </div>
  )
}

export default UserPerformance