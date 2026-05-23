import React, { useState, useEffect } from 'react'
import { commentsAPI } from '../../api/comments'
import { useAuth } from '../../hooks/useAuth'
import { useNotification } from '../../hooks/useNotifications'
import { formatDate } from '../../utils/dateFormatter'
import '../../styles/TaskComments.css'

const TaskComments = ({ taskId }) => {
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const { user } = useAuth()
  const { showSuccess, showError } = useNotification()

  useEffect(() => {
    if (taskId) {
      fetchComments()
    }
  }, [taskId])

  const fetchComments = async () => {
    try {
      const response = await commentsAPI.getByTask(taskId)
      setComments(response.data || [])
    } catch (error) {
      console.error('Error fetching comments:', error)
      showError('Ошибка загрузки комментариев')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!newComment.trim()) return

    setSubmitting(true)
    try {
      const response = await commentsAPI.create(taskId, { content: newComment })
      setComments([...comments, response.data])
      setNewComment('')
      showSuccess('Комментарий добавлен')
    } catch (error) {
      console.error('Error adding comment:', error)
      showError('Ошибка добавления комментария')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (commentId) => {
    if (!window.confirm('Удалить комментарий?')) return
    
    try {
      await commentsAPI.delete(commentId)
      setComments(comments.filter(c => c.id !== commentId))
      showSuccess('Комментарий удален')
    } catch (error) {
      console.error('Error deleting comment:', error)
      showError('Ошибка удаления комментария')
    }
  }

  if (loading) {
    return <div className="task-comments-loading">Загрузка комментариев...</div>
  }

  return (
    <div className="task-comments">
      <h3 className="task-comments-title">Комментарии ({comments.length})</h3>
      
      {/* Форма добавления комментария */}
      <form onSubmit={handleSubmit} className="task-comments-form">
        <input
          type="text"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Написать комментарий..."
          className="task-comments-input"
        />
        <button
          type="submit"
          disabled={submitting || !newComment.trim()}
          className="task-comments-submit"
        >
          Отправить
        </button>
      </form>
      
      {/* Список комментариев */}
      <div className="task-comments-list">
        {comments.length === 0 ? (
          <p className="task-comments-empty">Нет комментариев</p>
        ) : (
          comments.map(comment => (
            <div key={comment.id} className="task-comment-card">
              <div className="task-comment-header">
                <div className="task-comment-user">
                  <span className="task-comment-name">
                    {comment.user?.username || 'Пользователь'}
                  </span>
                  <span className="task-comment-date">
                    {formatDate(comment.created_at)}
                  </span>
                </div>
                {(comment.user_id === user?.id) && (
                  <button
                    onClick={() => handleDelete(comment.id)}
                    className="task-comment-delete"
                  >
                    Удалить
                  </button>
                )}
              </div>
              <p className="task-comment-content">
                {comment.content}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default TaskComments