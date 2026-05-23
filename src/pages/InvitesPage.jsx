import React, { useState, useEffect } from 'react'
import { useProjects } from '../hooks/useProjects'
import InviteForm from '../components/invites/InviteForm'
import InviteList from '../components/invites/InviteList'
import LoadingSpinner from '../components/common/LoadingSpinner'

import '../styles/InvitesPage.css'

const InvitesPage = () => {
  const {
    ownedProjects,
    memberProjects,
    fetchProjects,
    loading: projectsLoading
  } = useProjects()

  const [selectedProjectId, setSelectedProjectId] = useState('')
  const [showInviteForm, setShowInviteForm] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  const allProjects = [
    ...(ownedProjects || []),
    ...(memberProjects || [])
  ]

  useEffect(() => {
    fetchProjects()
  }, [])

  useEffect(() => {
    if (allProjects.length > 0 && !selectedProjectId) {
      setSelectedProjectId(allProjects[0].id)
    }
  }, [allProjects])

  const handleInviteSuccess = () => {
    setShowInviteForm(false)
    setRefreshKey(prev => prev + 1)
  }

  if (projectsLoading) {
    return <LoadingSpinner />
  }

  if (allProjects.length === 0) {
    return (
      <div className="invites-empty-page">
        <h2 className="invites-empty-title">
          Нет проектов
        </h2>

        <p className="invites-empty-text">
          Сначала создайте проект, чтобы отправлять приглашения
        </p>
      </div>
    )
  }

  return (
    <div className="invites-page">

      <div className="invites-header">
        <h1 className="invites-title">
          Приглашения
        </h1>

        <p className="invites-subtitle">
          Управление приглашениями участников в проекты
        </p>
      </div>

      <div className="invites-card">
        <div className="invites-card-body">

          <div className="invites-toolbar">

            <div className="invites-select-block">

              <label className="invites-label">
                Выберите проект
              </label>

              <select
                value={selectedProjectId}
                onChange={(e) => setSelectedProjectId(e.target.value)}
                className="invites-select"
              >
                {allProjects.map(project => (
                  <option
                    key={project.id}
                    value={project.id}
                  >
                    {project.title}
                    {' '}
                    {project.user_role === 'owner'
                      ? '(Владелец)'
                      : project.user_role === 'manager'
                      ? '(Менеджер)'
                      : '(Участник)'}
                  </option>
                ))}
              </select>

            </div>

            <button
              onClick={() => setShowInviteForm(true)}
              className="invite-primary-btn"
            >
              + Создать приглашение
            </button>

          </div>

        </div>
      </div>

      {selectedProjectId && (
        <div className="invites-card">

          <div className="invites-card-header">
            Список приглашений
          </div>

          <div className="invites-card-body">

            <InviteList
              key={refreshKey}
              projectId={selectedProjectId}
            />

          </div>

        </div>
      )}

      {showInviteForm && (
        <InviteForm
          projectId={selectedProjectId}
          onClose={() => setShowInviteForm(false)}
          onSuccess={handleInviteSuccess}
        />
      )}

    </div>
  )
}

export default InvitesPage