import React from 'react'
import { useAuth } from '../../../hooks/useAuth' 
import NotificationsIcon from '../NotificationsIcon'
import styles from './Layout.module.css'

const Header = () => {
  const { user, logout } = useAuth()

  return (
    <header className={styles.header}>
      <div className={styles.headerLeft}>
        <h1>Deadline Tracker</h1>
      </div>
      <div className={styles.headerRight}>
        <NotificationsIcon />
        <span className={styles.userName}>{user?.username || user?.email}</span>
        <button onClick={logout} className={styles.logoutBtn}>
          Выйти
        </button>
      </div>
    </header>
  )
}

export default Header