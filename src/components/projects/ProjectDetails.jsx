import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { projectsAPI } from '../../api/projects'

import TaskList from '../tasks/TaskList'
import ProjectMembers from './ProjectMembers'
import ProjectForm from './ProjectForm'

import '../../styles/ProjectDetailPage.css'

const ProjectDetails = ({
  project,
  tasks,
  onTaskUpdate,
  onProjectUpdate,
  onDelete,
}) => {
  const [activeTab, setActiveTab] = useState('tasks')
  const [showEditForm, setShowEditForm] = useState(false)
  const [userRole, setUserRole] = useState(null)
  const [loading, setLoading] = useState(true)
  
  const navigate = useNavigate()
  const { user } = useAuth()

  const isOwner = userRole === 'owner'
  const isManager = userRole === 'manager' || userRole === 'owner'

  useEffect(() => {
    if (project && user) {
      fetchUserRole()
    }
  }, [project, user])

  const fetchUserRole = async () => {
    try {
      const response = await projectsAPI.getMembers(project.id)
      const members = response.data || []
      const currentMember = members.find(m => m.user_id === user?.id)
      setUserRole(currentMember?.role || 'member')
    } catch (error) {
      console.error('Error fetching user role:', error)
      setUserRole('member')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="text-center py-8">Загрузка...</div>
  }

  return (
    <div className="project-details-wrapper">
      <div className="project-details-card">
        <div className="project-hero">
          <div className="project-hero-left">
            <div className="project-badge">
              Deadline Tracker
            </div>
            <h1 className="project-title">
              {project.title}
            </h1>
            <p className="project-description">
              {project.description || 'Описание проекта отсутствует'}
            </p>
            <div className="project-meta">
              <div className="project-meta-card">
                <span className="project-meta-label">Создан</span>
                <span className="project-meta-value">
                  {new Date(project.created_at).toLocaleDateString()}
                </span>
              </div>
              <div className="project-meta-card">
                <span className="project-meta-label">Роль</span>
                <span className="project-meta-value">
                  {userRole === 'owner' ? 'Владелец' : userRole === 'manager' ? 'Менеджер' : 'Участник'}
                </span>
              </div>
              <div className="project-meta-card">
                <span className="project-meta-label">Задач</span>
                <span className="project-meta-value">
                  {tasks?.length || 0}
                </span>
              </div>
            </div>
          </div>

          <div className="project-actions">
            {/* Кнопка редактирования только для owner и manager */}
            {(isOwner) && (
              <button
                onClick={() => setShowEditForm(true)}
                className="project-btn project-btn-primary"
              >
                Редактировать
              </button>
            )}
            <button
              onClick={() => navigate('/projects')}
              className="project-btn project-btn-secondary"
            >
              Назад
            </button>
          </div>
        </div>

        <div className="project-tabs">
          <button
            onClick={() => setActiveTab('tasks')}
            className={activeTab === 'tasks' ? 'project-tab active' : 'project-tab'}
          >
            Задачи
          </button>
          <button
            onClick={() => setActiveTab('members')}
            className={activeTab === 'members' ? 'project-tab active' : 'project-tab'}
          >
            Участники
          </button>
          
          {/* Вкладка Настройки только для owner */}
          {isOwner && (
            <button
              onClick={() => setActiveTab('settings')}
              className={activeTab === 'settings' ? 'project-tab active' : 'project-tab'}
            >
              Настройки
            </button>
          )}
        </div>

        <div className="project-content">
          {activeTab === 'tasks' && (
            <TaskList
              tasks={tasks}
              onTaskUpdate={onTaskUpdate}
              projectId={project?.id}
              userRole={userRole}
              canCreateTasks={isOwner || isManager}
            />
          )}

          {activeTab === 'members' && (
            <div className="project-inner-card">
              <ProjectMembers projectId={project.id} userRole={userRole} />
            </div>
          )}

          {activeTab === 'settings' && isOwner && (
            <div className="project-settings">
              <div className="project-settings-card">
                <h3>Информация о проекте</h3>
                <div className="project-settings-grid">
                  <div>
                    <span>ID проекта</span>
                    <strong>{project.id}</strong>
                  </div>
                  <div>
                    <span>Создан</span>
                    <strong>{new Date(project.created_at).toLocaleDateString()}</strong>
                  </div>
                </div>
              </div>
              <div className="project-danger-zone">
                <h3>Опасная зона</h3>
                <p>Удаление проекта необратимо.</p>
                <button
                  onClick={() => onDelete(project.id)}
                  className="project-delete-btn"
                >
                  Удалить проект
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {showEditForm && (isOwner || isManager) && (
        <ProjectForm
          project={project}
          onClose={() => setShowEditForm(false)}
          onSuccess={() => {
            setShowEditForm(false)
            onProjectUpdate()
          }}
        />
      )}
    </div>
  )
}

export default ProjectDetails