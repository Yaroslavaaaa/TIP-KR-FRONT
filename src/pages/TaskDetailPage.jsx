import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { tasksAPI } from '../api/tasks'
import TaskDetails from '../components/tasks/TaskDetails'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorMessage from '../components/common/ErrorMessage'
import { useNotification } from '../hooks/useNotifications'
import '../styles/TaskDetailsPage.css'

const TaskDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [task, setTask] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const { showSuccess } = useNotification()

  useEffect(() => {
    loadTask()
  }, [id])

  const loadTask = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await tasksAPI.getById(id)

      setTask(response.data)
    } catch (err) {
      setError('Ошибка загрузки задачи')
    } finally {
      setLoading(false)
    }
  }

  const handleTaskUpdate = () => {
    loadTask()
  }

  const handleDeleteTask = async (taskId) => {
    try {
      await tasksAPI.delete(taskId)

      showSuccess('Задача удалена')

      navigate(-1)
    } catch (err) {
      console.error(err)
    }
  }

  if (loading) return <LoadingSpinner />
  if (error) return <ErrorMessage message={error} onRetry={loadTask} />
  if (!task) return <ErrorMessage message="Задача не найдена" />

  return (
    <div className="task-detail-page">
      <TaskDetails
        task={task}
        onTaskUpdate={handleTaskUpdate}
        onDelete={handleDeleteTask}
      />
    </div>
  )
}

export default TaskDetailPage