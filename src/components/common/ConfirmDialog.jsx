import React from 'react'
import '../../styles/TaskDetailsPage.css'

const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Подтвердить',
  cancelText = 'Отмена',
}) => {

  if (!isOpen) return null

  return (
    <div className="confirm-overlay">

      <div className="confirm-dialog">

        <h3 className="confirm-title">
          {title}
        </h3>

        <p className="confirm-message">
          {message}
        </p>

        <div className="confirm-actions">

          <button
            onClick={onClose}
            className="confirm-cancel-btn"
          >
            {cancelText}
          </button>

          <button
            onClick={onConfirm}
            className="confirm-delete-btn"
          >
            {confirmText}
          </button>

        </div>

      </div>

    </div>
  )
}

export default ConfirmDialog