import React, { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { invitesAPI } from '../api/invites'
import { useAuth } from '../hooks/useAuth'
import { useNotification } from '../hooks/useNotifications'
import LoadingSpinner from '../components/common/LoadingSpinner'

const InviteAcceptPage = () => {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const { showSuccess, showError } = useNotification()
  const [loading, setLoading] = useState(true)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const acceptInvite = async () => {
      if (!token) {
        setError('Неверная ссылка приглашения')
        setLoading(false)
        return
      }

      if (!isAuthenticated) {
        localStorage.setItem('pendingInviteToken', token)
        navigate('/login')
        return
      }

      try {
        const response = await invitesAPI.accept(token)
        
        // Успешное принятие
        setSuccess(true)
        showSuccess('Вы успешно присоединились к проекту!')
        
        setTimeout(() => {
          navigate('/projects')
        }, 2000)
      } catch (err) {
        console.error('Error accepting invite:', err)
        console.error('Error response:', err.response)
        
        // Проверяем, возможно приглашение уже было принято
        if (err.response?.status === 500 && err.response?.data?.error?.includes('duplicate')) {
          setSuccess(true)
          showSuccess('Вы уже являетесь участником проекта!')
          setTimeout(() => {
            navigate('/projects')
          }, 2000)
        } else {
          const errorMsg = err.response?.data?.error || 'Ошибка принятия приглашения'
          setError(errorMsg)
          showError(errorMsg)
          setTimeout(() => {
            navigate('/')
          }, 3000)
        }
      } finally {
        setLoading(false)
      }
    }

    acceptInvite()
  }, [token, isAuthenticated, navigate, showSuccess, showError])

  // Проверяем отложенное приглашение после логина
  useEffect(() => {
    const pendingToken = localStorage.getItem('pendingInviteToken')
    if (isAuthenticated && pendingToken && !loading && !success) {
      localStorage.removeItem('pendingInviteToken')
      const acceptAfterLogin = async () => {
        try {
          setLoading(true)
          await invitesAPI.accept(pendingToken)
          setSuccess(true)
          showSuccess('Вы успешно присоединились к проекту!')
          setTimeout(() => {
            navigate('/projects')
          }, 2000)
        } catch (err) {
          if (err.response?.status === 500 && err.response?.data?.error?.includes('duplicate')) {
            setSuccess(true)
            showSuccess('Вы уже являетесь участником проекта!')
            setTimeout(() => {
              navigate('/projects')
            }, 2000)
          } else {
            showError(err.response?.data?.error || 'Ошибка принятия приглашения')
            navigate('/')
          }
        } finally {
          setLoading(false)
        }
      }
      acceptAfterLogin()
    }
  }, [isAuthenticated, loading, success, navigate, showSuccess, showError])

  if (loading) return <LoadingSpinner />
  
  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Приглашение принято!
          </h2>
          <p className="text-gray-600">
            Вы добавлены в проект. Перенаправление...
          </p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Ошибка</h2>
          <p className="text-gray-600">{error}</p>
          <button
            onClick={() => navigate('/')}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            На главную
          </button>
        </div>
      </div>
    )
  }

  return <LoadingSpinner />
}

export default InviteAcceptPage