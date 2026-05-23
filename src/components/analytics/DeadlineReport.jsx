import React, { useEffect, useState } from 'react'
import { analyticsAPI } from '../../api/analytics'
import TaskCard from '../tasks/TaskCard'

import '../../styles/AnalyticsPage.css'

const DeadlineReport = ({ projectId }) => {
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const [active, setActive] = useState('today')

  useEffect(() => {
    if (projectId) fetchReport()
  }, [projectId])

  const fetchReport = async () => {
    const res = await analyticsAPI.getDeadlineReport(projectId)
    setReport(res.data)
    setLoading(false)
  }

  if (loading) return <div className="dl-loading">Загрузка...</div>
  if (!report) return null

  const tabs = [
    ['overdue', 'Просрочено'],
    ['today', 'Сегодня'],
    ['tomorrow', 'Завтра'],
    ['this_week', 'Неделя']
  ]

  const data = {
    overdue: report.overdue,
    today: report.today,
    tomorrow: report.tomorrow,
    this_week: report.this_week
  }

  return (
    <div className="dl">

      <div className="dl-tabs">
        {tabs.map(([key, label]) => (
          <button
            key={key}
            className={active === key ? 'active' : ''}
            onClick={() => setActive(key)}
          >
            {label} ({data[key]?.length || 0})
          </button>
        ))}
      </div>

      <div className="dl-body">
        {!data[active]?.length ? (
          <div className="dl-empty">Нет задач</div>
        ) : (
          data[active].map(t => (
            <TaskCard key={t.id} task={t} />
          ))
        )}
      </div>
    </div>
  )
}

export default DeadlineReport