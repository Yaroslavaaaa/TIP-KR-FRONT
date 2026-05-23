import React from 'react'
import { Link } from 'react-router-dom'

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center">
        <div className="text-9xl font-bold text-gray-300">404</div>
        <h1 className="mt-4 text-3xl font-bold text-gray-900">Страница не найдена</h1>
        <p className="mt-2 text-gray-600">
          Извините, запрашиваемая страница не существует.
        </p>
        <Link
          to="/dashboard"
          className="mt-6 inline-block px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Вернуться на главную
        </Link>
      </div>
    </div>
  )
}

export default NotFoundPage