import React, { useState, useEffect } from 'react'
import { tasksAPI } from '../../api/tasks'
import { projectsAPI } from '../../api/projects'
import { useNotification } from '../../hooks/useNotifications'

import '../../styles/TaskForm.css'

const TaskForm = ({ projectId, task, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false)
  const [members, setMembers] = useState([])
  const [formData, setFormData] = useState({
    title: task?.title || '',
    description: task?.description || '',
    assigned_to_id: task?.assigned_to_id || '',
    priority: task?.priority || 'medium',
    deadline: task?.deadline ? task.deadline.slice(0, 16) : '',
    estimated_hours: task?.estimated_hours || '',
  })
  const { showError, showSuccess } = useNotification()

  useEffect(() => {
    if (projectId) {
      fetchMembers()
    }
  }, [projectId])

  const fetchMembers = async () => {
    try {
      const response = await projectsAPI.getMembers(projectId)
      console.log('Members response:', response.data)
      
      if (response.data && Array.isArray(response.data)) {
        setMembers(response.data)
      } else if (response.data && response.data.members) {
        setMembers(response.data.members)
      } else {
        setMembers([])
      }
    } catch (error) {
      console.error('Error fetching members:', error)
      showError('Ошибка загрузки участников проекта')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const dataToSend = {
        title: formData.title,
        description: formData.description || '',
        priority: formData.priority,
        estimated_hours: formData.estimated_hours ? parseInt(formData.estimated_hours, 10) : null,
      }
      
      if (formData.assigned_to_id) {
        dataToSend.assigned_to_id = formData.assigned_to_id
      }
      
      if (formData.deadline) {
        dataToSend.deadline = new Date(formData.deadline).toISOString()
      }
      
      console.log('Sending task data:', dataToSend)
      
      if (task) {
        await tasksAPI.update(task.id, dataToSend)
        showSuccess('Задача успешно обновлена')
      } else {
        await tasksAPI.create(projectId, dataToSend)
        showSuccess('Задача успешно создана')
      }
      onSuccess()
    } catch (error) {
      console.error('Error saving task:', error)
      console.error('Error response:', error.response?.data)
      showError(error.response?.data?.error || 'Ошибка сохранения задачи')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const getUserDisplayName = (member) => {
    if (member.user) {
      return member.user.username || member.user.email || member.user_id
    }
    if (member.username) {
      return member.username
    }
    if (member.email) {
      return member.email
    }
    return member.user_id || 'Неизвестный пользователь'
  }

  const getUserId = (member) => {
    return member.user_id || member.user?.id || member.id
  }

  return (
    <div className="task-modal-overlay">
      <div className="task-modal">
        <button
          onClick={onClose}
          className="task-modal-close"
        >
          ✕
        </button>
        <h2 className="task-modal-title">
          {task ? 'Редактировать задачу' : 'Создать задачу'}
        </h2>
        <form onSubmit={handleSubmit} className="task-form">
          <div className="task-form-group">
            <label className="task-label">
              Название *
            </label>
            <input
              type="text"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              className="task-input"
              placeholder="Введите название задачи"
            />
          </div>
          
          <div className="task-form-group">
            <label className="task-label">
              Описание
            </label>
            <textarea
              name="description"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              className="task-textarea"
              placeholder="Введите описание задачи"
            />
          </div>

          <div className="task-form-group">
            <label className="task-label">
              Исполнитель
            </label>
            <select
              name="assigned_to_id"
              value={formData.assigned_to_id}
              onChange={handleChange}
              className="task-input"
            >
              <option value="">Не назначен</option>
              {members.map((member) => (
                <option key={getUserId(member)} value={getUserId(member)}>
                  {getUserDisplayName(member)} ({member.role || 'участник'})
                </option>
              ))}
            </select>
            {members.length === 0 && (
              <p className="task-warning-text">
                Нет участников в проекте. Добавьте участников через раздел "Участники".
              </p>
            )}
          </div>

          <div>
            <label className="task-label">
              Приоритет
            </label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="task-input"
            >
              <option value="low">Низкий</option>
              <option value="medium">Средний</option>
              <option value="high">Высокий</option>
              <option value="critical">Критический</option>
            </select>
          </div>

          <div className="task-form-group">
            <label className="task-label">
              Дедлайн
            </label>
            <input
              type="datetime-local"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
              className="task-input"
            />
          </div>

          <div className="task-form-group">
            <label className="task-label">
              Оценка времени (часы)
            </label>
            <input
              type="number"
              name="estimated_hours"
              value={formData.estimated_hours}
              onChange={handleChange}
              className="task-input"
              placeholder="Например: 8"
              min="0"
              step="1"
            />
          </div>

          <div className="task-form-actions">
            <button
              type="button"
              onClick={onClose}
              className="task-cancel-btn"
            >
              Отмена
            </button>
            <button
              type="submit"
              disabled={loading}
              className="task-submit-btn"
            >
              {loading ? 'Сохранение...' : (task ? 'Обновить' : 'Создать')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TaskForm