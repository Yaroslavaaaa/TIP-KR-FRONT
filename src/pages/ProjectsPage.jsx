import React, { useEffect, useState } from 'react'
import { useProjects } from '../hooks/useProjects'
import ProjectCard from '../components/projects/ProjectCard'
import ProjectForm from '../components/projects/ProjectForm'

import '../styles/ProjectsPage.css'

const ProjectsPage = () => {
  const {
    ownedProjects,
    memberProjects,
    loading,
    fetchProjects,
    deleteProject
  } = useProjects()

  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    fetchProjects()
  }, [])

  const handleDelete = async (id) => {
    if (window.confirm('Вы уверены, что хотите удалить этот проект?')) {
      await deleteProject(id)
    }
  }

  if (loading) {
    return (
      <div className="projects-loading">
        <div className="projects-spinner"></div>
      </div>
    )
  }

  return (
    <div className="projects-page">

      {/* Header */}
      <div className="projects-header">
        <div>
          <div className="projects-badge">
            🚀 Workspace
          </div>

          <h1 className="projects-title">
            Проекты
          </h1>

          <p className="projects-subtitle">
            Управление проектами, задачами и дедлайнами
          </p>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="projects-create-btn"
        >
          + Создать проект
        </button>
      </div>

      {/* Owned Projects */}
      <section className="projects-section">

        <div className="projects-section-header">
          <div className="projects-section-title-wrap">
            <h2 className="projects-section-title">
              Мои проекты
            </h2>

            <span className="projects-count projects-count-blue">
              {ownedProjects.length}
            </span>
          </div>
        </div>

        {ownedProjects.length === 0 ? (
          <div className="projects-empty-card">

            <div className="projects-empty-icon">
              📂
            </div>

            <h3>
              У вас пока нет проектов
            </h3>

            <p>
              Создайте первый проект и начните управлять дедлайнами
            </p>

            <button
              onClick={() => setShowForm(true)}
              className="projects-create-btn"
            >
              Создать проект
            </button>

          </div>
        ) : (
          <div className="projects-grid">
            {ownedProjects.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                onDelete={handleDelete}
                userRole="owner"
              />
            ))}
          </div>
        )}

      </section>

      {/* Member Projects */}
      {memberProjects.length > 0 && (
        <section className="projects-section">

          <div className="projects-section-header">
            <div className="projects-section-title-wrap">

              <h2 className="projects-section-title">
                Проекты участия
              </h2>

              <span className="projects-count projects-count-green">
                {memberProjects.length}
              </span>

            </div>
          </div>

          <div className="projects-grid">
            {memberProjects.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                onDelete={handleDelete}
                userRole={project.user_role || project.role}
                isMember={true}
              />
            ))}
          </div>

        </section>
      )}

      {showForm && (
        <ProjectForm
          onClose={() => setShowForm(false)}
          onSuccess={() => {
            setShowForm(false)
            fetchProjects()
          }}
        />
      )}
    </div>
  )
}

export default ProjectsPage