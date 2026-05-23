import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import RegisterForm from '../components/auth/RegisterForm'

const RegisterPage = () => {
  const navigate = useNavigate()

  return (
    <div className="auth-page min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Регистрация
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Или{' '}
            <Link to="/login" className="font-medium text-blue-600 hover:text-blue-500">
              войдите в существующий аккаунт
            </Link>
          </p>
        </div>
        <RegisterForm onSuccess={() => navigate('/dashboard')} />
      </div>
    </div>
  )
}

export default RegisterPage