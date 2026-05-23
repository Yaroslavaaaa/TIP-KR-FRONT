import React, { useState } from 'react'
import { useProjects } from '../../hooks/useProjects'
import { useNotification } from '../../hooks/useNotifications'

const ProjectForm = ({ onClose, onSuccess, project }) => {

  const { createProject, updateProject } = useProjects()
  const { showError } = useNotification()

  const [loading, setLoading] = useState(false)

  const [formData, setFormData] = useState({
    title: project?.title || '',
    description: project?.description || '',
    start_date: project?.start_date
      ? project.start_date.slice(0, 16)
      : '',

    end_date: project?.end_date
      ? project.end_date.slice(0, 16)
      : '',

    deadline_check_interval_minutes:
      project?.deadline_check_interval_minutes || 360,

    deadline_warning_hours:
      project?.deadline_warning_hours || 24,
  })

  const handleSubmit = async (e) => {

    e.preventDefault()

    setLoading(true)

    const dataToSend = {
      title: formData.title,
      description: formData.description || '',

      deadline_check_interval_minutes:
        parseInt(formData.deadline_check_interval_minutes, 10),

      deadline_warning_hours:
        parseInt(formData.deadline_warning_hours, 10),
    }

    if (formData.start_date) {
      dataToSend.start_date =
        new Date(formData.start_date).toISOString()
    }

    if (formData.end_date) {
      dataToSend.end_date =
        new Date(formData.end_date).toISOString()
    }

    try {

      if (project) {
        await updateProject(project.id, dataToSend)
      } else {
        await createProject(dataToSend)
      }

      onSuccess()

    } catch (error) {

      console.error(error)

      showError(
        error.response?.data?.error ||
        'Ошибка сохранения проекта'
      )

    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {

    const { name, value } = e.target

    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  return (
    <div className="project-modal-overlay">

      <div className="project-modal">

        {/* Header */}

        <div className="project-modal-header">

          <div>
            <div className="project-modal-badge">
              {project ? 'Редактирование' : 'Новый проект'}
            </div>

            <h2 className="project-modal-title">
              {project
                ? 'Редактировать проект'
                : 'Создать проект'}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="project-modal-close"
          >
            ✕
          </button>

        </div>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="project-form"
        >

          {/* Title */}

          <div className="project-form-group">

            <label className="project-label">
              Название проекта *
            </label>

            <input
              type="text"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              className="project-input"
              placeholder="Введите название проекта"
            />

          </div>

          {/* Description */}

          <div className="project-form-group">

            <label className="project-label">
              Описание
            </label>

            <textarea
              name="description"
              rows="4"
              value={formData.description}
              onChange={handleChange}
              className="project-textarea"
              placeholder="Введите описание проекта"
            />

          </div>

          {/* Dates */}

          <div className="project-form-grid">

            <div className="project-form-group">

              <label className="project-label">
                Дата начала
              </label>

              <input
                type="datetime-local"
                name="start_date"
                value={formData.start_date}
                onChange={handleChange}
                className="project-input"
              />

            </div>

            <div className="project-form-group">

              <label className="project-label">
                Дата окончания
              </label>

              <input
                type="datetime-local"
                name="end_date"
                value={formData.end_date}
                onChange={handleChange}
                className="project-input"
              />

            </div>

          </div>

          {/* Settings */}

          <div className="project-settings">

            <div className="project-settings-title">
              ⚙ Настройки дедлайнов
            </div>

            <div className="project-form-grid">

              <div className="project-form-group">

                <label className="project-label">
                  Интервал проверки
                </label>

                <input
                  type="number"
                  name="deadline_check_interval_minutes"
                  value={formData.deadline_check_interval_minutes}
                  onChange={handleChange}
                  min="360"
                  step="60"
                  className="project-input"
                />

                <p className="project-helper-text">
                  Минимум 360 минут (6 часов)
                </p>

              </div>

              <div className="project-form-group">

                <label className="project-label">
                  Предупреждение
                </label>

                <input
                  type="number"
                  name="deadline_warning_hours"
                  value={formData.deadline_warning_hours}
                  onChange={handleChange}
                  min="1"
                  step="1"
                  className="project-input"
                />

                <p className="project-helper-text">
                  Минимум 1 час
                </p>

              </div>

            </div>

          </div>

          {/* Actions */}

          <div className="project-form-actions">

            <button
              type="button"
              onClick={onClose}
              className="project-cancel-btn"
            >
              Отмена
            </button>

            <button
              type="submit"
              disabled={loading}
              className="project-submit-btn"
            >
              {loading
                ? 'Сохранение...'
                : project
                  ? 'Обновить'
                  : 'Создать'}
            </button>

          </div>

        </form>

      </div>

    </div>
  )
}

export default ProjectForm