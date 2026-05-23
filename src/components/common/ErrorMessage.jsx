import React from 'react'
import '../../styles/TasksPage.css'

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="tasks-error">

      <div className="tasks-error-icon">
        ⚠
      </div>

      <div className="tasks-error-content">
        <p>{message || 'Произошла ошибка'}</p>
      </div>

      {onRetry && (
        <button
          onClick={onRetry}
          className="tasks-retry-btn"
        >
          Повторить
        </button>
      )}

    </div>
  )
}

export default ErrorMessage