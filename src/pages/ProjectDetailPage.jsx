import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

import { useProjects } from '../hooks/useProjects'
import { useTasks } from '../hooks/useTasks'

import ProjectDetails from '../components/projects/ProjectDetails'

import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorMessage from '../components/common/ErrorMessage'

import '../styles/ProjectDetailPage.css'

const ProjectDetailPage = () => {
  const { id } = useParams()

  const navigate = useNavigate()

  const {
    ownedProjects,
    memberProjects,
    fetchProjects,
    deleteProject,
    loading: projectsLoading,
  } = useProjects()

  const { fetchProjectTasksWithRole } = useTasks()

  const [project, setProject] = useState(null)
  const [localTasks, setLocalTasks] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [isDataLoaded, setIsDataLoaded] = useState(false)

  useEffect(() => {
    const init = async () => {
      setLoading(true)
      setError(null)

      try {
        await fetchProjects()

        setIsDataLoaded(true)
      } catch (err) {
        console.error(err)

        setError('Ошибка загрузки проектов')
      }
    }

    init()
  }, [])

  useEffect(() => {
    if (!isDataLoaded) return

    const loadProjectData = async () => {
      setLoading(true)

      try {
        const allProjects = [
          ...ownedProjects,
          ...memberProjects,
        ]

        const foundProject = allProjects.find(
          p => p.id === id
        )

        if (!foundProject) {
          setError('Проект не найден')
          return
        }

        setProject(foundProject)

        const userRole =
          foundProject.user_role || 'member'

        const tasksData =
          await fetchProjectTasksWithRole(
            id,
            userRole
          )

        setLocalTasks(tasksData || [])
      } catch (err) {
        console.error(err)

        setError('Ошибка загрузки проекта')
      } finally {
        setLoading(false)
      }
    }

    loadProjectData()
  }, [
    id,
    isDataLoaded,
    ownedProjects,
    memberProjects,
  ])

  const handleTaskUpdate = async () => {
    if (!project) return

    const userRole =
      project.user_role || 'member'

    const tasksData =
      await fetchProjectTasksWithRole(
        id,
        userRole
      )

    setLocalTasks(tasksData || [])
  }

  const handleProjectUpdate = async () => {
    await fetchProjects()
  }

  const handleDeleteProject = async (
    projectId
  ) => {
    await deleteProject(projectId)

    navigate('/projects')
  }

  if (loading || projectsLoading) {
    return <LoadingSpinner />
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={handleProjectUpdate}
      />
    )
  }

  if (!project) {
    return (
      <ErrorMessage
        message="Проект не найден"
        onRetry={handleProjectUpdate}
      />
    )
  }

  return (
    <div className="project-detail-page">
      <ProjectDetails
        project={project}
        tasks={localTasks}
        onTaskUpdate={handleTaskUpdate}
        onProjectUpdate={handleProjectUpdate}
        onDelete={handleDeleteProject}
      />
    </div>
  )
}

export default ProjectDetailPage