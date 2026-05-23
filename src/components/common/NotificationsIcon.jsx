import React, { useState, useEffect, useRef } from 'react'
import { notificationsAPI } from '../../api/notifications' 
import { useAuth } from '../../hooks/useAuth' 
import './Notifications.css'

const NotificationsIcon = () => {
  const [unreadCount, setUnreadCount] = useState(0)
  const [notifications, setNotifications] = useState([])
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const dropdownRef = useRef(null)
  const { user } = useAuth()

  // Загружаем уведомления
  const loadNotifications = async () => {
    if (!user) return
    try {
      const [countRes, listRes] = await Promise.all([
        notificationsAPI.getUnreadCount(),
        notificationsAPI.getAll()
      ])
      setUnreadCount(countRes.data?.count || 0)
      setNotifications(listRes.data || [])
    } catch (error) {
      console.error('Error loading notifications:', error)
    }
  }

  // Загружаем при монтировании и каждые 30 секунд
  useEffect(() => {
    loadNotifications()
    const interval = setInterval(loadNotifications, 30000)
    return () => clearInterval(interval)
  }, [user])

  // Закрываем dropdown при клике вне
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Отметить как прочитанное
  const handleMarkAsRead = async (id) => {
    try {
      await notificationsAPI.markAsRead(id)
      await loadNotifications()
    } catch (error) {
      console.error('Error marking notification as read:', error)
    }
  }

  // Отметить все как прочитанные
  const handleMarkAllAsRead = async () => {
    try {
      await notificationsAPI.markAllAsRead()
      await loadNotifications()
    } catch (error) {
      console.error('Error marking all as read:', error)
    }
  }

  // Удалить уведомление
  const handleDelete = async (id) => {
    try {
      await notificationsAPI.delete(id)
      await loadNotifications()
    } catch (error) {
      console.error('Error deleting notification:', error)
    }
  }

  // Форматирование даты
  const formatDate = (date) => {
    const now = new Date()
    const notifDate = new Date(date)
    const diffMs = now - notifDate
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'только что'
    if (diffMins < 60) return `${diffMins} мин назад`
    if (diffHours < 24) return `${diffHours} ч назад`
    if (diffDays === 1) return 'вчера'
    return notifDate.toLocaleDateString('ru-RU')
  }

  // Получение иконки для типа уведомления
  const getNotificationIcon = (type) => {
    switch (type) {
      case 'deadline_soon':
        return '⏰'
      case 'deadline_overdue':
        return '⚠️'
      case 'assignment':
        return '📋'
      case 'status_change':
        return '🔄'
      case 'comment':
        return '💬'
      case 'high_risk':
        return '🔥'
      default:
        return '🔔'
    }
  }

  // Получение цвета для типа уведомления
  const getNotificationColor = (type) => {
    switch (type) {
      case 'deadline_soon':
        return '#f59e0b'
      case 'deadline_overdue':
        return '#ef4444'
      case 'high_risk':
        return '#dc2626'
      default:
        return '#3b82f6'
    }
  }

  return (
    <div className="notifications-container" ref={dropdownRef}>
      {/* Иконка уведомлений */}
      <button 
        className="notifications-icon"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="icon">🔔</span>
        {unreadCount > 0 && (
          <span className="badge">{unreadCount > 99 ? '99+' : unreadCount}</span>
        )}
      </button>

      {/* Выпадающее окно */}
      {isOpen && (
        <div className="notifications-dropdown">
          <div className="dropdown-header">
            <h3>Уведомления</h3>
            {unreadCount > 0 && (
              <button 
                className="mark-all-read"
                onClick={handleMarkAllAsRead}
              >
                Отметить все прочитанными
              </button>
            )}
          </div>

          <div className="dropdown-content">
            {loading ? (
              <div className="loading">Загрузка...</div>
            ) : notifications.length === 0 ? (
              <div className="empty">
                <span className="empty-icon">🔔</span>
                <p>Нет уведомлений</p>
              </div>
            ) : (
              notifications.map(notif => (
                <div 
                  key={notif.id} 
                  className={`notification-item ${!notif.is_read ? 'unread' : ''}`}
                  style={{ borderLeftColor: getNotificationColor(notif.type) }}
                >
                  <div className="notification-icon">
                    {getNotificationIcon(notif.type)}
                  </div>
                  <div className="notification-content">
                    <div className="notification-message">{notif.message}</div>
                    <div className="notification-time">{formatDate(notif.created_at)}</div>
                  </div>
                  <div className="notification-actions">
                    {!notif.is_read && (
                      <button 
                        className="mark-read"
                        onClick={() => handleMarkAsRead(notif.id)}
                        title="Отметить как прочитанное"
                      >
                        ✓
                      </button>
                    )}
                    <button 
                      className="delete"
                      onClick={() => handleDelete(notif.id)}
                      title="Удалить"
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default NotificationsIcon