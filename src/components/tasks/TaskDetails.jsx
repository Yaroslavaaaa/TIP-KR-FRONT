import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

import TaskStatusBadge from './TaskStatusBadge'
import TaskPriorityBadge from './TaskPriorityBadge'
import TaskRiskBadge from './TaskRiskBadge'
import TaskForm from './TaskForm'
import ConfirmDialog from '../common/ConfirmDialog'
import TaskComments from './TaskComments'

import { tasksAPI } from '../../api/tasks'
import { useNotification } from '../../hooks/useNotifications'

import '../../styles/TaskDetailsPage.css'

const TaskDetails = ({ task, onTaskUpdate, onDelete }) => {
  const [showEditForm, setShowEditForm] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const [history, setHistory] = useState([])
  const [showHistory, setShowHistory] = useState(false)

  const [risk, setRisk] = useState(null)

  const navigate = useNavigate()

  const { showSuccess } = useNotification()
  const [activeTab, setActiveTab] = useState('details')

  useEffect(() => {
    if (task) {
      fetchRisk()
      fetchHistory()
    }
  }, [task])

  const fetchRisk = async () => {
    try {
      const response = await tasksAPI.getRisk(task.id)
      setRisk(response.data)
    } catch (error) {
      console.error(error)
    }
  }

  const fetchHistory = async () => {
    try {
      const response = await tasksAPI.getHistory(task.id)
      setHistory(response.data)
    } catch (error) {
      console.error(error)
    }
  }

  const handleStatusChange = async (newStatus) => {
    try {
      await tasksAPI.updateStatus(task.id, newStatus)

      showSuccess('Статус обновлен')

      onTaskUpdate()
    } catch (error) {
      console.error(error)
    }
  }

  const formatDate = (date) => {
    if (!date) return 'Не указан'

    return new Date(date).toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="task-details-wrapper">

      <div className="task-details-card">

        <div className="task-details-header">

          <div>
            <div className="task-details-top-row">
              <TaskStatusBadge status={task.status} />
              <TaskPriorityBadge priority={task.priority} />
              {risk && <TaskRiskBadge risk={risk.risk} />}
            </div>

            <h1 className="task-details-title">
              {task.title}
            </h1>
          </div>

          <div className="task-details-actions">
                    

            <button
              onClick={() => setShowEditForm(true)}
              className="task-btn task-btn-primary"
            >
              Редактировать
            </button>

            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="task-btn task-btn-danger"
            >
              Удалить
            </button>

            <button
              onClick={() => navigate(-1)}
              className="task-btn task-btn-secondary"
            >
              Назад
            </button>
          </div>
        </div>

        <div className="task-section">
          <h3 className="task-section-title">
            Описание
          </h3>

          <div className="task-description">
            {task.description || 'Описание отсутствует'}
          </div>
        </div>

        <div className="task-info-grid">

          <div className="task-info-card">
            <span className="task-info-label">
              Исполнитель
            </span>

            <span className="task-info-value">
              {task.assigned_to?.username || 'Не назначен'}
            </span>
          </div>

          <div className="task-info-card">
            <span className="task-info-label">
              Создатель
            </span>

            <span className="task-info-value">
              {task.created_by?.username}
            </span>
          </div>

          <div className="task-info-card">
            <span className="task-info-label">
              Дедлайн
            </span>

            <span className="task-info-value">
              {formatDate(task.deadline)}
            </span>
          </div>

          <div className="task-info-card">
            <span className="task-info-label">
              Оценка времени
            </span>

            <span className="task-info-value">
              {task.estimated_hours
                ? `${task.estimated_hours} часов`
                : 'Не указана'}
            </span>
          </div>

          <div className="task-info-card">
            <span className="task-info-label">
              Создана
            </span>

            <span className="task-info-value">
              {formatDate(task.created_at)}
            </span>
          </div>

          {task.completed_at && (
            <div className="task-info-card">
              <span className="task-info-label">
                Завершена
              </span>

              <span className="task-info-value">
                {formatDate(task.completed_at)}
              </span>
            </div>
          )}
        </div>

        <div className="task-section">
          <h3 className="task-section-title">
            Изменить статус
          </h3>

          <div className="task-status-actions">

            {task.status !== 'todo' && (
              <button
                onClick={() => handleStatusChange('todo')}
                className="task-status-btn"
              >
                К выполнению
              </button>
            )}

            {task.status !== 'in_progress' &&
              task.status !== 'done' && (
              <button
                onClick={() => handleStatusChange('in_progress')}
                className="task-status-btn task-status-blue"
              >
                В работу
              </button>
            )}

            {task.status !== 'done' && (
              <button
                onClick={() => handleStatusChange('done')}
                className="task-status-btn task-status-green"
              >
                Завершить
              </button>
            )}
          </div>
        </div>

        <div className="task-history-section">

          <button
            onClick={() => setShowHistory(!showHistory)}
            className="task-history-toggle"
          >
            {showHistory
              ? 'Скрыть историю'
              : 'Показать историю'}
          </button>

          {showHistory && (
            <div className="task-history-list">

              {history.length === 0 && (
                <div className="task-empty-history">
                  История изменений пуста
                </div>
              )}

              {history.map(record => (
                <div
                  key={record.id}
                  className="task-history-item"
                >
                  <div className="task-history-meta">
                    {record.changed_by?.username} •{' '}
                    {formatDate(record.changed_at)}
                  </div>

                  <div className="task-history-content">

                    {record.old_status &&
                      record.new_status && (
                      <div>
                        Статус: {record.old_status} → {record.new_status}
                      </div>
                    )}

                    {record.old_deadline &&
                      record.new_deadline && (
                      <div>
                        Дедлайн: {formatDate(record.old_deadline)}
                        {' → '}
                        {formatDate(record.new_deadline)}
                      </div>
                    )}

                  </div>
                </div>
              ))}

            </div>
          )}
        </div>

      </div>

      {showEditForm && (
        <TaskForm
          projectId={task.project_id}
          task={task}
          onClose={() => setShowEditForm(false)}
          onSuccess={() => {
            setShowEditForm(false)
            onTaskUpdate()
          }}
        />
      )}

      <ConfirmDialog
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={() => {
          onDelete(task.id)
          setShowDeleteConfirm(false)
        }}
        title="Удаление задачи"
        message={`Удалить задачу "${task.title}"?`}
        confirmText="Удалить"
      />

  <TaskComments taskId={task.id} />
    </div>
  )
}

export default TaskDetails