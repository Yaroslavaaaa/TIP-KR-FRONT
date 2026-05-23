import React, { useState, useEffect } from 'react'
import { useProjects } from '../hooks/useProjects'
import ProjectAnalytics from '../components/analytics/ProjectAnalytics'
import UserPerformance from '../components/analytics/UserPerformance'
import DeadlineReport from '../components/analytics/DeadlineReport'
import LoadingSpinner from '../components/common/LoadingSpinner'

import '../styles/AnalyticsPage.css'

const AnalyticsPage = () => {
  const { ownedProjects, memberProjects, fetchProjects, loading } = useProjects()

  const [selectedProjectId, setSelectedProjectId] = useState('')
  const [selectedUserId, setSelectedUserId] = useState('')
  const [activeTab, setActiveTab] = useState('overview')
  const [projectMembers, setProjectMembers] = useState([])

  const allProjects = [...(ownedProjects || []), ...(memberProjects || [])]

  useEffect(() => {
    fetchProjects()
  }, [])

  useEffect(() => {
    if (allProjects.length && !selectedProjectId) {
      setSelectedProjectId(allProjects[0].id)
    }
  }, [allProjects])

  useEffect(() => {
    if (selectedProjectId) fetchProjectMembers(selectedProjectId)
  }, [selectedProjectId])

  const fetchProjectMembers = async (projectId) => {
    try {
      const { projectsAPI } = await import('../api/projects')
      const res = await projectsAPI.getMembers(projectId)
      setProjectMembers(res.data || [])
    } catch {
      setProjectMembers([])
    }
  }

  if (loading) return <LoadingSpinner />

  if (!allProjects.length) {
    return (
      <div className="analytics-empty">
        <h2>Нет проектов</h2>
        <p>Создайте проект, чтобы увидеть аналитику</p>
      </div>
    )
  }

  return (
    <div className="analytics-page">

      <div className="analytics-header">
        <h1>Аналитика</h1>
        <p>Статистика и отчёты</p>
      </div>

      <div className="analytics-select-block">
        <label>Выберите проект</label>
        <select
          value={selectedProjectId}
          onChange={(e) => setSelectedProjectId(e.target.value)}
        >
          {allProjects.map(p => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </select>
      </div>

      {selectedProjectId && (
        <div className="analytics-card">

          <div className="analytics-tabs">
            {[
              { key: 'overview', label: 'Обзор' },
              { key: 'performance', label: 'Эффективность' },
              { key: 'deadlines', label: 'Дедлайны' }
            ].map(tab => (
              <button
                key={tab.key}
                className={activeTab === tab.key ? 'tab active' : 'tab'}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="analytics-body">

            {activeTab === 'overview' && (
              <ProjectAnalytics projectId={selectedProjectId} />
            )}

            {activeTab === 'performance' && (
              <div className="analytics-performance">

                <select
                  value={selectedUserId}
                  onChange={(e) => setSelectedUserId(e.target.value)}
                >
                  <option value="">Выберите пользователя</option>
                  {projectMembers.map(m => (
                    <option key={m.user_id} value={m.user_id}>
                      {m.user?.username || m.username}
                    </option>
                  ))}
                </select>

                {selectedUserId && (
                  <UserPerformance
                    projectId={selectedProjectId}
                    userId={selectedUserId}
                  />
                )}

              </div>
            )}

            {activeTab === 'deadlines' && (
              <DeadlineReport projectId={selectedProjectId} />
            )}

          </div>
        </div>
      )}
    </div>
  )
}

export default AnalyticsPage