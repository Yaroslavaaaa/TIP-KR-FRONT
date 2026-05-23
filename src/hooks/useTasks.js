import { useState, useCallback } from 'react'
import { tasksAPI } from '../api/tasks'
import { useAuth } from './useAuth'
import { useNotification } from './useNotifications'

export const useTasks = () => {
  const { user } = useAuth()
  const [tasks, setTasks] = useState([]) 
  const [tasksByProject, setTasksByProject] = useState({})
  const [myTasks, setMyTasks] = useState([])
  const [managedTasks, setManagedTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const { showSuccess, showError } = useNotification()

  const fetchUserTasksWithContext = useCallback(async () => {
    setLoading(true)
    try {
      const response = await tasksAPI.getUserTasks()
      const tasksData = response.data || []
      
      setTasks(tasksData) 
      
      const grouped = {}
      tasksData.forEach(task => {
        const projectId = task.project_id
        if (!grouped[projectId]) {
          grouped[projectId] = {
            project: task.project,
            tasks: [],
            userRole: task.user_role || 'member'
          }
        }
        grouped[projectId].tasks.push(task)
      })
      
      setTasksByProject(grouped)
      
      const assignedToMe = tasksData.filter(task => task.assigned_to_id === user?.id)
      const createdByMe = tasksData.filter(task => task.created_by_id === user?.id)
      
      setMyTasks(assignedToMe)
      setManagedTasks(createdByMe)
      
      return tasksData
    } catch (error) {
      console.error('Error fetching tasks:', error)
      showError('Ошибка загрузки задач')
      return []
    } finally {
      setLoading(false)
    }
  }, [user, showError])

  // Получить задачи конкретного проекта с учетом роли
  const fetchProjectTasksWithRole = useCallback(async (projectId, userRole) => {
    setLoading(true)
    try {
      const response = await tasksAPI.getProjectTasksWithRole(projectId)
      let tasksData = response.data || []
      
      console.log(`Raw tasks for project ${projectId}:`, tasksData)
      console.log(`User role in project: ${userRole}, User ID: ${user?.id}`)
      
      let filteredTasks = tasksData
      if (userRole === 'member') {
        // Исполнитель видит только задачи, назначенные на него
        filteredTasks = tasksData.filter(task => task.assigned_to_id === user?.id)
        console.log(`Filtered for member: ${filteredTasks.length} tasks assigned to user`)
      } else if (userRole === 'manager') {
        // Менеджер видит задачи, назначенные на него, и задачи, которые он создал
        filteredTasks = tasksData.filter(task => 
          task.assigned_to_id === user?.id || task.created_by_id === user?.id
        )
        console.log(`Filtered for manager: ${filteredTasks.length} tasks (assigned or created by user)`)
      } else {
        // owner видит все задачи (без фильтрации)
        console.log(`Owner sees all ${tasksData.length} tasks`)
      }
      
      setTasks(filteredTasks)  
      return filteredTasks
    } catch (error) {
      console.error('Error fetching project tasks:', error)
      showError('Ошибка загрузки задач проекта')
      return []
    } finally {
      setLoading(false)
    }
  }, [user, showError])

  const fetchUserTasks = useCallback(async () => {
    setLoading(true)
    try {
      const response = await tasksAPI.getUserTasks()
      const tasksData = response.data || []
      setTasks(tasksData)  
      return tasksData
    } catch (error) {
      showError('Ошибка загрузки задач')
      return []
    } finally {
      setLoading(false)
    }
  }, [showError])

  const fetchProjectTasks = useCallback(async (projectId, filters = {}) => {
    setLoading(true)
    try {
      const response = await tasksAPI.getProjectTasksWithRole(projectId)
      const tasksData = response.data || []
      setTasks(tasksData)  
      return tasksData
    } catch (error) {
      console.error('Error fetching project tasks:', error)
      showError('Ошибка загрузки задач')
      return []
    } finally {
      setLoading(false)
    }
  }, [showError])

  const createTask = useCallback(async (projectId, data) => {
    try {
      const response = await tasksAPI.create(projectId, data)
      showSuccess('Задача успешно создана')
      return response.data
    } catch (error) {
      showError('Ошибка создания задачи')
      throw error
    }
  }, [showSuccess, showError])

  const updateTask = useCallback(async (id, data) => {
    try {
      const response = await tasksAPI.update(id, data)
      showSuccess('Задача успешно обновлена')
      return response.data
    } catch (error) {
      showError('Ошибка обновления задачи')
      throw error
    }
  }, [showSuccess, showError])

  const updateTaskStatus = useCallback(async (id, status) => {
    try {
      const response = await tasksAPI.updateStatus(id, status)
      showSuccess('Статус задачи обновлен')
      return response.data
    } catch (error) {
      showError('Ошибка обновления статуса')
      throw error
    }
  }, [showSuccess, showError])

  const deleteTask = useCallback(async (id) => {
    try {
      await tasksAPI.delete(id)
      showSuccess('Задача успешно удалена')
    } catch (error) {
      showError('Ошибка удаления задачи')
      throw error
    }
  }, [showSuccess, showError])

  return {
    tasks,  
    tasksByProject,
    myTasks,
    managedTasks,
    loading,
    fetchUserTasksWithContext,
    fetchProjectTasksWithRole,
    fetchUserTasks,
    fetchProjectTasks,
    createTask,
    updateTask,
    updateTaskStatus,
    deleteTask,
  }
}