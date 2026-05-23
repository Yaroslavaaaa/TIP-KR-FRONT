import React from 'react'
import { Toaster } from 'react-hot-toast'
import AppRoutes from './AppRoutes'
import { AuthProvider } from './context/AuthContext'
import { NotificationProvider } from './context/NotificationContext'

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <Toaster position="top-right" />
        <AppRoutes />
      </NotificationProvider>
    </AuthProvider>
  )
}

export default App