import React, { useState } from 'react'
import { invitesAPI } from '../../api/invites'
import { useNotification } from '../../hooks/useNotifications'

const InviteForm = ({
  projectId,
  onSuccess,
  onClose
}) => {

  const [loading, setLoading] = useState(false)

  const [inviteType, setInviteType] =
    useState('personal')

  const [generatedLink, setGeneratedLink] =
    useState('')

  const [formData, setFormData] = useState({
    email: '',
    role: 'member',
    expires_at: '',
  })

  const {
    showSuccess,
    showError
  } = useNotification()

  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading(true)

    try {
      let formattedExpiresAt = null

      if (formData.expires_at) {
        formattedExpiresAt =
          new Date(formData.expires_at)
            .toISOString()
      }

      const response =
        await invitesAPI.create(projectId, {
          email: formData.email,
          role: formData.role,
          type: inviteType,
          expires_at: formattedExpiresAt,
          max_uses:
            inviteType === 'public'
              ? 100
              : 1
        })

      if (inviteType === 'public') {

        const inviteLink =
          `${window.location.origin}/invite/accept?token=${response.data.token}`

        setGeneratedLink(inviteLink)

        showSuccess(
          'Ссылка-приглашение создана!'
        )

      } else {

        showSuccess(
          'Приглашение отправлено'
        )

        onSuccess()
      }

    } catch (error) {

      showError(
        error.response?.data?.error ||
        'Ошибка создания приглашения'
      )

    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink)

    showSuccess('Ссылка скопирована!')
  }

  return (
    <div className="invite-modal-overlay">

      <div className="invite-modal">

        <div className="invite-modal-header">

          <h2 className="invite-modal-title">
            Создать приглашение
          </h2>

          <button
            onClick={onClose}
            className="invite-close-btn"
          >
            ×
          </button>

        </div>

        {generatedLink ? (

          <div className="invite-generated-box">

            <div className="invite-generated-title">
              Ссылка создана
            </div>

            <div className="invite-generated-subtitle">
              Отправьте эту ссылку пользователю
            </div>

            <div className="invite-link-copy">

              <input
                type="text"
                value={generatedLink}
                readOnly
                className="invite-input"
              />

              <button
                onClick={copyToClipboard}
                className="invite-primary-btn"
              >
                Копировать
              </button>

            </div>

          </div>

        ) : (

          <form
            onSubmit={handleSubmit}
            className="invite-form"
          >

            <div>

              <label className="invite-label">
                Тип приглашения
              </label>

              <div className="invite-radio-group">

                <label className="invite-radio">
                  <input
                    type="radio"
                    value="personal"
                    checked={inviteType === 'personal'}
                    onChange={(e) =>
                      setInviteType(e.target.value)
                    }
                  />
                  По email
                </label>

                <label className="invite-radio">
                  <input
                    type="radio"
                    value="public"
                    checked={inviteType === 'public'}
                    onChange={(e) =>
                      setInviteType(e.target.value)
                    }
                  />
                  По ссылке
                </label>

              </div>

            </div>

            {inviteType === 'personal' && (
              <div>

                <label className="invite-label">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="invite-input"
                  placeholder="user@example.com"
                />

              </div>
            )}

            <div>

              <label className="invite-label">
                Роль
              </label>

              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="invite-select"
              >
                <option value="member">
                  Участник
                </option>

                <option value="manager">
                  Менеджер
                </option>
              </select>

            </div>

            <div>

              <label className="invite-label">
                Срок действия
              </label>

              <input
                type="datetime-local"
                name="expires_at"
                value={formData.expires_at}
                onChange={handleChange}
                className="invite-input"
              />

            </div>

            <div className="invite-actions">

              <button
                type="button"
                onClick={onClose}
                className="invite-secondary-btn"
              >
                Отмена
              </button>

              <button
                type="submit"
                disabled={loading}
                className="invite-primary-btn"
              >
                {loading
                  ? 'Создание...'
                  : 'Создать'}
              </button>

            </div>

          </form>

        )}

      </div>

    </div>
  )
}

export default InviteForm