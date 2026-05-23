import { useState, useCallback } from 'react'
import { projectsAPI } from '../api/projects'
import { useNotification } from './useNotifications'

export const useProjects = () => {
  const [ownedProjects, setOwnedProjects] = useState([])
  const [memberProjects, setMemberProjects] = useState([])
  const [allProjects, setAllProjects] = useState([])
  const [loading, setLoading] = useState(false)
  const { showSuccess, showError } = useNotification()

  const fetchProjects = useCallback(async () => {
    setLoading(true)
    try {
      const response = await projectsAPI.getAll()
      const projects = response.data
      setAllProjects(projects)
      
      // Разделяем проекты на "Мои" (owner) и "Участие" (manager/member)
      const owned = projects.filter(project => 
        project.user_role === 'owner' || project.role === 'owner'
      )
      const member = projects.filter(project => 
        (project.user_role === 'manager' || project.user_role === 'member') ||
        (project.role === 'manager' || project.role === 'member')
      )
      
      setOwnedProjects(owned)
      setMemberProjects(member)
    } catch (error) {
      showError('Ошибка загрузки проектов')
    } finally {
      setLoading(false)
    }
  }, [showError])

  const createProject = useCallback(async (data) => {
    try {
      const response = await projectsAPI.create(data)
      showSuccess('Проект успешно создан')
      await fetchProjects()
      return response.data
    } catch (error) {
      showError('Ошибка создания проекта')
      throw error
    }
  }, [fetchProjects, showSuccess, showError])

  const updateProject = useCallback(async (id, data) => {
    try {
      const response = await projectsAPI.update(id, data)
      showSuccess('Проект успешно обновлен')
      await fetchProjects()
      return response.data
    } catch (error) {
      showError('Ошибка обновления проекта')
      throw error
    }
  }, [fetchProjects, showSuccess, showError])

  const deleteProject = useCallback(async (id) => {
    try {
      await projectsAPI.delete(id)
      showSuccess('Проект успешно удален')
      await fetchProjects()
    } catch (error) {
      showError('Ошибка удаления проекта')
      throw error
    }
  }, [fetchProjects, showSuccess, showError])

  return {
    ownedProjects,
    memberProjects,
    allProjects,
    loading,
    fetchProjects,
    createProject,
    updateProject,
    deleteProject,
  }
}