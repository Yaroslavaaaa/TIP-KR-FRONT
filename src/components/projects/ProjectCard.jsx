import React from 'react'
import { useNavigate } from 'react-router-dom'

const ProjectCard = ({
  project,
  onDelete,
  userRole,
  isMember
}) => {

  const navigate = useNavigate()

  const getRoleBadge = () => {

    if (userRole === 'owner') {
      return (
        <span className="project-role-badge role-owner">
          👑 Владелец
        </span>
      )
    }

    if (userRole === 'manager') {
      return (
        <span className="project-role-badge role-manager">
          📋 Менеджер
        </span>
      )
    }

    return (
      <span className="project-role-badge role-member">
        👤 Участник
      </span>
    )
  }

  return (
    <div className="project-card">

      <div className="project-card-top">

        <div>
          <h3 className="project-card-title">
            {project.title}
          </h3>

          <p className="project-card-description">
            {project.description || 'Нет описания'}
          </p>
        </div>

        {getRoleBadge()}

      </div>

      <div className="project-card-footer">

        <button
          onClick={() => navigate(`/projects/${project.id}`)}
          className="project-link-btn"
        >
          Подробнее →
        </button>

        {userRole === 'owner' && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              onDelete(project.id)
            }}
            className="project-delete-btn"
          >
            Удалить
          </button>
        )}

      </div>

    </div>
  )
}

export default ProjectCard