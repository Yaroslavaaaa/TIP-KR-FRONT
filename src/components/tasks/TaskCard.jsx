import React from 'react'
import { useNavigate } from 'react-router-dom'

import TaskStatusBadge from './TaskStatusBadge'
import TaskPriorityBadge from './TaskPriorityBadge'
import TaskRiskBadge from './TaskRiskBadge'

import '../../styles/TaskList.css'

const TaskCard = ({ task }) => {
  const navigate = useNavigate()

  const getDeadlineClass = () => {
    if (!task.deadline) return 'taskcard-deadline-neutral'

    const daysLeft = Math.ceil(
      (new Date(task.deadline) - new Date()) /
        (1000 * 60 * 60 * 24)
    )

    if (daysLeft < 0) return 'taskcard-deadline-danger'
    if (daysLeft < 3) return 'taskcard-deadline-warning'

    return 'taskcard-deadline-neutral'
  }

  const formatDate = (date) => {
    if (!date) return 'Не указан'

    return new Date(date).toLocaleString(
      'ru-RU',
      {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }
    )
  }

  return (
    <div
      className="taskcard"
      onClick={() =>
        navigate(`/tasks/${task.id}`)
      }
    >

      <div className="taskcard-header">

        <h4 className="taskcard-title">
          {task.title}
        </h4>

        <TaskStatusBadge
          status={task.status}
        />

      </div>

      {task.description && (
        <p className="taskcard-description">
          {task.description}
        </p>
      )}

      <div className="taskcard-badges">

        <TaskPriorityBadge
          priority={task.priority}
        />

        <TaskRiskBadge
          risk={task.risk_level}
        />

      </div>

      <div className="taskcard-footer">

        <div
          className={`taskcard-deadline ${getDeadlineClass()}`}
        >
          📅 {formatDate(task.deadline)}
        </div>

        {task.assigned_to && (
          <div className="taskcard-assignee">
            👤 {task.assigned_to.username}
          </div>
        )}

      </div>

    </div>
  )
}

export default TaskCard