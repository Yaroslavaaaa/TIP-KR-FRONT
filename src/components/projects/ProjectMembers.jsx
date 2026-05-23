import React, { useState, useEffect } from 'react'
import { projectsAPI } from '../../api/projects'
import { useNotification } from '../../hooks/useNotifications'
import ConfirmDialog from '../common/ConfirmDialog'


const ProjectMembers = ({ projectId, userRole }) => {
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('member')
  const [memberToRemove, setMemberToRemove] = useState(null)
  const [changingRole, setChangingRole] = useState(null)

  const { showSuccess, showError } = useNotification()
  
  const isOwner = userRole === 'owner'

  useEffect(() => {
    fetchMembers()
  }, [projectId])

  const fetchMembers = async () => {
    try {
      const response = await projectsAPI.getMembers(projectId)
      setMembers(response.data)
    } catch (error) {
      showError('Ошибка загрузки участников')
    } finally {
      setLoading(false)
    }
  }

  const handleAddMember = async (e) => {
    e.preventDefault()

    try {
      await projectsAPI.addMember(projectId, { email, role })

      showSuccess('Приглашение отправлено')

      setShowAddForm(false)
      setEmail('')
      setRole('member')

      fetchMembers()
    } catch (error) {
      showError(error.response?.data?.error || 'Ошибка добавления участника')
    }
  }

  const handleRemoveMember = async () => {
    try {
      await projectsAPI.removeMember(projectId, memberToRemove.user_id)

      showSuccess('Участник удален')

      setMemberToRemove(null)

      fetchMembers()
    } catch (error) {
      showError('Ошибка удаления участника')
    }
  }

  const handleRoleChange = async (userId, newRole) => {
    setChangingRole(userId)
    try {
      await projectsAPI.updateMemberRole(projectId, userId, newRole)
      showSuccess('Роль участника изменена')
      fetchMembers()
    } catch (error) {
      showError(error.response?.data?.error || 'Ошибка изменения роли')
    } finally {
      setChangingRole(null)
    }
  }

  const getRoleLabel = (role) => {
    const labels = {
      owner: 'Владелец',
      manager: 'Менеджер',
      member: 'Участник'
    }
    return labels[role] || role
  }

  const getRoleClass = (role) => {
    const classes = {
      owner: 'project-members-role-owner',
      manager: 'project-members-role-manager',
      member: 'project-members-role-member'
    }
    return classes[role] || ''
  }

  const availableRoles = [
    { value: 'manager', label: 'Менеджер' },
    { value: 'member', label: 'Участник' }
  ]

  if (loading) {
    return (
      <div className="project-members-loading">
        <div className="project-members-loading-spinner"></div>
        <span>Загрузка участников...</span>
      </div>
    )
  }

  return (
    <div className="project-members-page">
      <div className="project-members-header">
        <div>
          <h2 className="project-members-title">
            Участники проекта
          </h2>
          <p className="project-members-subtitle">
            Управление ролями и составом команды
          </p>
        </div>

        {isOwner && (
          <button
            onClick={() => setShowAddForm(true)}
            className="project-members-add-btn"
          >
            <svg
              className="project-members-btn-icon"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Добавить участника
          </button>
        )}
      </div>

      {members.length === 0 ? (
        <div className="project-members-empty">
          <div className="project-members-empty-icon">👥</div>
          <h3>Нет участников</h3>
          <p>Добавьте участников в проект для совместной работы</p>
        </div>
      ) : (
        <div className="project-members-grid">
          {members.map((member) => (
            <div key={member.id} className="project-members-card">
              <div className="project-members-user">
                <div className="project-members-avatar">
                  {(member.user?.username || 'U').charAt(0).toUpperCase()}
                </div>
                <div className="project-members-user-info">
                  <h3 className="project-members-username">
                    {member.user?.username || member.user_id}
                  </h3>
                  <p className="project-members-email">
                    {member.user?.email || 'Email не указан'}
                  </p>
                </div>
              </div>

              <div className="project-members-actions">
                {/* Выпадающий список для изменения роли*/}
                {isOwner && member.role !== 'owner' ? (
                  <select
                    value={member.role}
                    onChange={(e) => handleRoleChange(member.user_id, e.target.value)}
                    disabled={changingRole === member.user_id}
                    className="project-members-role-select"
                  >
                    {availableRoles.map(r => (
                      <option key={r.value} value={r.value}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span className={`project-members-role ${getRoleClass(member.role)}`}>
                    {getRoleLabel(member.role)}
                  </span>
                )}

                {/* Кнопка удаления только для владельца*/}
                {isOwner && member.role !== 'owner' && (
                  <button
                    onClick={() =>
                      setMemberToRemove({
                        user_id: member.user_id,
                        username: member.user?.username
                      })
                    }
                    className="project-members-remove-btn"
                  >
                    <svg
                      className="project-members-remove-icon"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M1 7h22"
                      />
                    </svg>
                    Удалить
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Форма добавления участника */}
      {showAddForm && isOwner && (
        <div className="project-members-modal-overlay">
          <div className="project-members-modal">
            <div className="project-members-modal-header">
              <div>
                <h2 className="project-members-modal-title">Добавить участника</h2>
                <p className="project-members-modal-subtitle">
                  Пригласите пользователя в проект
                </p>
              </div>
              <button
                onClick={() => setShowAddForm(false)}
                className="project-members-modal-close"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddMember} className="project-members-form">
              <div className="project-members-field">
                <label className="project-members-label">
                  Email пользователя
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="project-members-input"
                  placeholder="user@example.com"
                />
              </div>

              <div className="project-members-field">
                <label className="project-members-label">
                  Роль
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="project-members-select"
                >
                  <option value="member">Участник</option>
                  <option value="manager">Менеджер</option>
                </select>
              </div>

              <div className="project-members-form-actions">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="project-members-cancel-btn"
                >
                  Отмена
                </button>
                <button type="submit" className="project-members-submit-btn">
                  Отправить приглашение
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={!!memberToRemove}
        onClose={() => setMemberToRemove(null)}
        onConfirm={handleRemoveMember}
        title="Удаление участника"
        message={`Вы уверены, что хотите удалить пользователя "${memberToRemove?.username}" из проекта?`}
        confirmText="Удалить"
      />
    </div>
  )
}

export default ProjectMembers