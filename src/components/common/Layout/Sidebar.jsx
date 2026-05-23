import React from 'react'
import { NavLink } from 'react-router-dom'
import styles from './Layout.module.css'

const Sidebar = () => {
  const menuItems = [
    { path: '/dashboard', label: 'Дашборд', icon: '📊' },
    { path: '/projects', label: 'Проекты', icon: '📁' },
    { path: '/tasks', label: 'Задачи', icon: '✅' },
    { path: '/analytics', label: 'Аналитика', icon: '📈' },
    { path: '/invites', label: 'Приглашения', icon: '✉️' },
  ]

  return (
    <aside className={styles.sidebar}>
      <nav className={styles.nav}>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
            }
          >
            <span className={styles.navIcon}>{item.icon}</span>
            <span className={styles.navLabel}>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar