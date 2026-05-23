import React, { useEffect, useState, useCallback, useMemo } from 'react'
import { useTasks } from '../hooks/useTasks'
import { useProjects } from '../hooks/useProjects'
import TaskList from '../components/tasks/TaskList'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorMessage from '../components/common/ErrorMessage'
import '../styles/TasksPage.css'

const TasksPage = () => {
  const { 
    tasksByProject, 
    fetchUserTasksWithContext, 
    fetchProjectTasksWithRole,
    loading, 
  } = useTasks()
  const { ownedProjects, memberProjects, fetchProjects, loading: projectsLoading } = useProjects()
  const [error, setError] = useState(null)
  const [selectedProjectId, setSelectedProjectId] = useState('all')
  const [projectTasks, setProjectTasks] = useState([])
  const [userRoleInProject, setUserRoleInProject] = useState(null)
  const [isInitialized, setIsInitialized] = useState(false)

  const allProjects = useMemo(() => {
    return [...(ownedProjects || []), ...(memberProjects || [])]
  }, [ownedProjects, memberProjects])

  // Инициализация
  useEffect(() => {
    const init = async () => {
      try {
        await fetchProjects()
        await fetchUserTasksWithContext()
        setIsInitialized(true)
      } catch (err) {
        console.error('Init error:', err)
        setIsInitialized(true)
      }
    }
    init()
  }, [])

  // Загружаем задачи при выборе проекта
  useEffect(() => {
    if (!isInitialized) return
    if (selectedProjectId === 'all') {
      setProjectTasks([])
      setUserRoleInProject(null)
      return
    }
    
    const project = allProjects.find(p => p.id === selectedProjectId)
    if (!project) return
    
    const userRole = project.user_role || 'member'
    setUserRoleInProject(userRole)
    
    const loadTasks = async () => {
      try {
        setError(null)
        const tasks = await fetchProjectTasksWithRole(selectedProjectId, userRole)
        console.log(`Loaded tasks for project ${selectedProjectId}, role ${userRole}:`, tasks)
        setProjectTasks(tasks || [])
      } catch (err) {
        console.error('Error loading tasks:', err)
        setError('Ошибка загрузки задач проекта')
        setProjectTasks([])
      }
    }
    
    loadTasks()
  }, [selectedProjectId, isInitialized])

  const handleTaskUpdate = useCallback(async () => {
    if (selectedProjectId !== 'all') {
      const project = allProjects.find(p => p.id === selectedProjectId)
      const userRole = project?.user_role || 'member'
      try {
        const tasks = await fetchProjectTasksWithRole(selectedProjectId, userRole)
        setProjectTasks(tasks || [])
      } catch (err) {
        setError('Ошибка загрузки задач проекта')
      }
    }
    await fetchUserTasksWithContext()
  }, [selectedProjectId, allProjects, fetchProjectTasksWithRole, fetchUserTasksWithContext])

  // Может ли пользователь создавать задачи в этом проекте
  const canCreateTasks = userRoleInProject === 'owner' || userRoleInProject === 'manager'

  if (loading || projectsLoading || !isInitialized) return <LoadingSpinner />
  if (error) return <ErrorMessage message={error} onRetry={handleTaskUpdate} />

  return (
    <div className="tasks-page">
      <div className="tasks-header">

  <div className="tasks-badge">
    ⚡ Productivity
  </div>

  <h1 className="tasks-title">
    Задачи
  </h1>

  <p className="tasks-subtitle">
    Управление задачами и контроль дедлайнов
  </p>

</div>

      {/* Выбор режима отображения */}
      <div className="tasks-control-panel">
        <label className="tasks-label">
          Режим просмотра
        </label>
        <div className="tasks-toolbar">
          <button
            onClick={() => setSelectedProjectId('all')}
            className={
  selectedProjectId === 'all'
    ? 'tasks-filter-btn active'
    : 'tasks-filter-btn'
}
          >
            Все мои задачи
          </button>
          <select
            value={selectedProjectId === 'all' ? '' : selectedProjectId}
            onChange={(e) => setSelectedProjectId(e.target.value || 'all')}
            className="tasks-select"
          >
            <option value="">-- Выбрать проект --</option>
            {allProjects.map(project => (
              <option key={project.id} value={project.id}>
                {project.title} ({project.user_role === 'owner' ? 'Владелец' : project.user_role === 'manager' ? 'Менеджер' : 'Участник'})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Режим "Все мои задачи" */}
      {selectedProjectId === 'all' && (
        <div className="space-y-8">
          {Object.entries(tasksByProject).length === 0 && (
            <div className="tasks-empty">
              У вас пока нет задач
            </div>
          )}
          {Object.entries(tasksByProject).map(([projectId, projectData]) => (
            <div key={projectId} className="bg-white rounded-lg shadow">
              <div className="p-4 border-b bg-gray-50 rounded-t-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-800">
                      {projectData.project?.title || 'Проект'}
                    </h2>
                    <p className="text-sm text-gray-500">
                      Всего задач: {projectData.tasks.length} • 
                      Ваша роль: {projectData.userRole === 'owner' ? 'Владелец' : projectData.userRole === 'manager' ? 'Менеджер' : 'Исполнитель'}
                    </p>
                  </div>
                  {(projectData.userRole === 'owner' || projectData.userRole === 'manager') && (
                    <button
                      onClick={() => {
                        const event = new CustomEvent('openTaskForm', { detail: { projectId: projectId } })
                        window.dispatchEvent(event)
                      }}
                      className="tasks-create-btn"
                    >
                      + Создать задачу
                    </button>
                  )}
                </div>
              </div>
              <div className="p-4">
                <TaskList
                  tasks={projectData.tasks}
                  onTaskUpdate={handleTaskUpdate}
                  projectId={projectId}
                  userRole={projectData.userRole}
                  canCreateTasks={projectData.userRole === 'owner' || projectData.userRole === 'manager'}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Режим "Выбранный проект" */}
      {selectedProjectId !== 'all' && selectedProjectId && (
        <div className="tasks-project-card">
          <div className="tasks-project-header">
            <div className="tasks-controls">
              <div>
                <h2 className="text-xl font-semibold text-gray-800">
                  Задачи проекта
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {userRoleInProject === 'owner' && 'Вы видите все задачи проекта'}
                  {userRoleInProject === 'manager' && 'Вы видите задачи, назначенные на вас, и созданные вами'}
                  {userRoleInProject === 'member' && 'Вы видите только задачи, назначенные на вас'}
                </p>
              </div>
              {canCreateTasks && (
                <button
                  onClick={() => {
                    const event = new CustomEvent('openTaskForm', { detail: { projectId: selectedProjectId } })
                    window.dispatchEvent(event)
                  }}
                  className="tasks-create-btn"
                >
                  + Создать задачу
                </button>
              )}
            </div>
          </div>
          <div className="p-4">
            <TaskList
              tasks={projectTasks}
              onTaskUpdate={handleTaskUpdate}
              projectId={selectedProjectId}
              userRole={userRoleInProject}
              canCreateTasks={canCreateTasks}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default TasksPage