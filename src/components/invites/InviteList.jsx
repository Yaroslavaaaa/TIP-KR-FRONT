import React, { useState, useEffect } from 'react'
import { invitesAPI } from '../../api/invites'
import { useNotification } from '../../hooks/useNotifications'
import ConfirmDialog from '../common/ConfirmDialog'

const InviteList = ({ projectId }) => {
  const [invites, setInvites] = useState([])
  const [loading, setLoading] = useState(true)
  const [inviteToRevoke, setInviteToRevoke] = useState(null)

  const {
    showSuccess,
    showError
  } = useNotification()

  useEffect(() => {
    if (projectId) {
      fetchInvites()
    }
  }, [projectId])

  const fetchInvites = async () => {
    try {
      const response =
        await invitesAPI.getProjectInvites(projectId)

      setInvites(response.data)
    } catch (error) {
      showError(
        error.response?.data?.error ||
        'Ошибка загрузки приглашений'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleRevoke = async () => {
    try {
      await invitesAPI.revoke(
        projectId,
        inviteToRevoke.id
      )

      showSuccess('Приглашение отозвано')

      setInviteToRevoke(null)

      fetchInvites()
    } catch (error) {
      showError(
        error.response?.data?.error ||
        'Ошибка отзыва приглашения'
      )
    }
  }

  const getStatusText = (status) => {
    const statuses = {
      pending: 'Ожидает',
      accepted: 'Принято',
      expired: 'Истекло',
      revoked: 'Отозвано'
    }

    return statuses[status] || status
  }

  const copyInviteLink = (token) => {
    const link =
      `${window.location.origin}/invite/accept?token=${token}`

    navigator.clipboard.writeText(link)

    showSuccess('Ссылка скопирована!')
  }

  if (loading) {
    return (
      <div className="invites-loading">
        Загрузка...
      </div>
    )
  }

  if (invites.length === 0) {
    return (
      <div className="invites-empty">
        Нет активных приглашений
      </div>
    )
  }

  return (
    <div className="invites-list">

      {invites.map(invite => (

        <div
          key={invite.id}
          className="invite-item"
        >

          <div className="invite-item-left">

            <div className="invite-main-row">

              <div className="invite-email">
                {invite.type === 'public'
                  ? 'Публичная ссылка'
                  : (invite.email || 'Email не указан')}
              </div>

              <span className={`invite-type-badge ${
                invite.type === 'public'
                  ? 'invite-type-public'
                  : 'invite-type-email'
              }`}>
                {invite.type === 'public'
                  ? 'По ссылке'
                  : 'По email'}
              </span>

            </div>

            <div className="invite-meta">
              Роль: {invite.role}
              {' • '}
              Создано:
              {' '}
              {new Date(invite.created_at)
                .toLocaleDateString()}
            </div>

            {invite.expires_at && (
              <div className="invite-extra">
                Действует до:
                {' '}
                {new Date(invite.expires_at)
                  .toLocaleDateString()}
              </div>
            )}

            {invite.type === 'public' && (
              <div className="invite-extra">
                Использовано:
                {' '}
                {invite.used_count}
                {' / '}
                {invite.max_uses}
              </div>
            )}

          </div>

          <div className="invite-item-right">

            <span className={`invite-status-badge invite-status-${invite.status}`}>
              {getStatusText(invite.status)}
            </span>

            {invite.status === 'pending' &&
              invite.type === 'public' && (
              <button
                onClick={() => copyInviteLink(invite.token)}
                className="invite-link-btn"
              >
                Копировать ссылку
              </button>
            )}

            {invite.status === 'pending' && (
              <button
                onClick={() =>
                  setInviteToRevoke({
                    id: invite.id,
                    email: invite.email
                  })
                }
                className="invite-danger-btn"
              >
                Отозвать
              </button>
            )}

          </div>

        </div>

      ))}

      <ConfirmDialog
        isOpen={!!inviteToRevoke}
        onClose={() => setInviteToRevoke(null)}
        onConfirm={handleRevoke}
        title="Отзыв приглашения"
        message={`Вы уверены, что хотите отозвать приглашение${
          inviteToRevoke?.email
            ? ` для "${inviteToRevoke.email}"`
            : '?'
        }`}
        confirmText="Отозвать"
      />

    </div>
  )
}

export default InviteList