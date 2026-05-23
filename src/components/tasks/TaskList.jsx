import React, { useState } from 'react'
import TaskCard from './TaskCard'
import TaskForm from './TaskForm'

import '../../styles/TaskList.css'

const TaskList = ({
  tasks,
  onTaskUpdate,
  projectId,
  userRole,
  canCreateTasks,
}) => {
  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter] = useState('all')
  const [sortBy, setSortBy] = useState('deadline')

  const safeTasks = Array.isArray(tasks) ? tasks : []

  const getFilteredTasks = () => {
    if (filter === 'all') return safeTasks
    return safeTasks.filter(
      t => t.status === filter
    )
  }

  const getSortedTasks = (list) => {
    if (!Array.isArray(list)) return []

    return [...list].sort((a, b) => {
      if (sortBy === 'deadline') {
        if (!a.deadline) return 1
        if (!b.deadline) return -1
        return (
          new Date(a.deadline) -
          new Date(b.deadline)
        )
      }

      if (sortBy === 'priority') {
        const order = {
          critical: 0,
          high: 1,
          medium: 2,
          low: 3,
        }

        return (
          (order[a.priority] || 4) -
          (order[b.priority] || 4)
        )
      }

      return 0
    })
  }

  const filtered = getFilteredTasks()
  const sorted = getSortedTasks(filtered)

  React.useEffect(() => {
    const handler = (e) => {
      if (
        e.detail?.projectId === projectId
      ) {
        setShowForm(true)
      }
    }

    window.addEventListener(
      'openTaskForm',
      handler
    )

    return () =>
      window.removeEventListener(
        'openTaskForm',
        handler
      )
  }, [projectId])

  return (
    <div className="tasklist">

      {/* TOOLBAR */}
      <div className="tasklist-toolbar">

        <div className="tasklist-filters">

          <button
            onClick={() =>
              setFilter('all')
            }
            className={
              filter === 'all'
                ? 'tasklist-chip active'
                : 'tasklist-chip'
            }
          >
            Все
            <span>
              {safeTasks.length}
            </span>
          </button>

          <button
            onClick={() =>
              setFilter('todo')
            }
            className={
              filter === 'todo'
                ? 'tasklist-chip active'
                : 'tasklist-chip'
            }
          >
            К выполнению
          </button>

          <button
            onClick={() =>
              setFilter('in_progress')
            }
            className={
              filter === 'in_progress'
                ? 'tasklist-chip active'
                : 'tasklist-chip'
            }
          >
            В работе
          </button>

          <button
            onClick={() =>
              setFilter('done')
            }
            className={
              filter === 'done'
                ? 'tasklist-chip active'
                : 'tasklist-chip'
            }
          >
            Выполненные
          </button>

          <button
            onClick={() =>
              setFilter('overdue')
            }
            className={
              filter === 'overdue'
                ? 'tasklist-chip danger'
                : 'tasklist-chip'
            }
          >
            Просроченные
          </button>

        </div>

        <div className="tasklist-controls">

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value)
            }
            className="tasklist-select"
          >
            <option value="deadline">
              По дедлайну
            </option>
            <option value="priority">
              По приоритету
            </option>
          </select>

          {canCreateTasks && (
            <button
              onClick={() =>
                setShowForm(true)
              }
              className="tasklist-create-btn"
            >
              + Задача
            </button>
          )}

        </div>

      </div>

      {/* CONTENT */}
      <div className="tasklist-content">

        {sorted.length === 0 ? (
          <div className="tasklist-empty">
            Задач нет
          </div>
        ) : (
          <div className="tasklist-grid">
            {sorted.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onTaskUpdate={
                  onTaskUpdate
                }
              />
            ))}
          </div>
        )}

      </div>

      {/* FORM */}
      {showForm && (
        <TaskForm
          projectId={projectId}
          onClose={() =>
            setShowForm(false)
          }
          onSuccess={() => {
            setShowForm(false)
            onTaskUpdate()
          }}
        />
      )}

    </div>
  )
}

export default TaskList