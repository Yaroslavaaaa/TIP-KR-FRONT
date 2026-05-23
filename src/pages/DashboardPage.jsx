import React, { useEffect, useState } from 'react'
import { useProjects } from '../hooks/useProjects'
import { useTasks } from '../hooks/useTasks'
import { useAuth } from '../hooks/useAuth'
import '../styles/DashboardPage.css'

const DashboardPage = () => {
  const { ownedProjects, memberProjects, fetchProjects, loading: projectsLoading } = useProjects()
  const { tasks, fetchUserTasks, loading: tasksLoading } = useTasks()
  const { user } = useAuth()

  const [stats, setStats] = useState({
    totalProjects: 0,
    totalTasks: 0,
    completedTasks: 0,
    overdueTasks: 0,
  })

  useEffect(() => {
    fetchProjects()
    fetchUserTasks()
  }, [])

  useEffect(() => {
    const allProjects = [...(ownedProjects || []), ...(memberProjects || [])]

    setStats({
      totalProjects: allProjects.length,
      totalTasks: tasks?.length || 0,
      completedTasks: tasks?.filter(t => t.status === 'done').length || 0,
      overdueTasks: tasks?.filter(t => t.status === 'overdue').length || 0,
    })
  }, [ownedProjects, memberProjects, tasks])

  if (projectsLoading || tasksLoading) {
    return (
      <div className="dashboard-loading">
        <div className="dashboard-spinner"></div>
        <p>Загрузка dashboard...</p>
      </div>
    )
  }

  const allProjects = [...(ownedProjects || []), ...(memberProjects || [])]

  return (
    <div className="dashboard-page">
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <div className="dashboard-badge">
            Deadline Tracker
          </div>

          <h1 className="dashboard-title">
            Добро пожаловать,
            <span className="dashboard-username">
              {' '}
              {user?.first_name || user?.username || user?.email}
            </span>
          </h1>

          <p className="dashboard-subtitle">
            Контролируйте задачи, дедлайны и проекты в одном месте
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="dashboard-stats-grid">
        <div className="dashboard-stat-card dashboard-stat-blue">
          <div className="dashboard-stat-icon">📁</div>

          <div>
            <div className="dashboard-stat-value">
              {stats.totalProjects}
            </div>

            <div className="dashboard-stat-label">
              Проектов
            </div>
          </div>
        </div>

        <div className="dashboard-stat-card dashboard-stat-green">
          <div className="dashboard-stat-icon">✅</div>

          <div>
            <div className="dashboard-stat-value">
              {stats.totalTasks}
            </div>

            <div className="dashboard-stat-label">
              Всего задач
            </div>
          </div>
        </div>

        <div className="dashboard-stat-card dashboard-stat-purple">
          <div className="dashboard-stat-icon">🚀</div>

          <div>
            <div className="dashboard-stat-value">
              {stats.completedTasks}
            </div>

            <div className="dashboard-stat-label">
              Выполнено
            </div>
          </div>
        </div>

        <div className="dashboard-stat-card dashboard-stat-red">
          <div className="dashboard-stat-icon">⏰</div>

          <div>
            <div className="dashboard-stat-value">
              {stats.overdueTasks}
            </div>

            <div className="dashboard-stat-label">
              Просрочено
            </div>
          </div>
        </div>
      </div>

      {/* Projects */}
      <div className="dashboard-projects-card">
        <div className="dashboard-section-header">
          <div>
            <h2 className="dashboard-section-title">
              Ваши проекты
            </h2>

            <p className="dashboard-section-subtitle">
              Последние активные проекты
            </p>
          </div>

          <button className="dashboard-add-btn">
            + Новый проект
          </button>
        </div>

        {allProjects.length === 0 ? (
          <div className="dashboard-empty">
            <div className="dashboard-empty-icon">
              📂
            </div>

            <h3>Проектов пока нет</h3>

            <p>
              Создайте первый проект и начните управлять дедлайнами
            </p>
          </div>
        ) : (
          <div className="dashboard-project-list">
            {allProjects.slice(0, 5).map(project => (
              <div
                key={project.id}
                className="dashboard-project-item"
              >
                <div className="dashboard-project-top">
                  <div>
                    <div className="dashboard-project-title">
                      {project.title}
                    </div>

                    <div className="dashboard-project-description">
                      {project.description || 'Нет описания'}
                    </div>
                  </div>

                  <div className={`dashboard-role-badge ${
                    project.user_role === 'owner'
                      ? 'role-owner'
                      : project.user_role === 'manager'
                      ? 'role-manager'
                      : 'role-member'
                  }`}>
                    {project.user_role === 'owner'
                      ? 'Владелец'
                      : project.user_role === 'manager'
                      ? 'Менеджер'
                      : 'Участник'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default DashboardPage