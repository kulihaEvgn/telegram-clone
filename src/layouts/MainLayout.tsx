import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { logger } from '../lib/logger'
import ChatList from '../features/chat-list/ChatList'
import styles from './MainLayout.module.css'

export default function MainLayout() {
  const location = useLocation()

  useEffect(() => {
    logger.info('Route changed', { pathname: location.pathname })
  }, [location.pathname])

  const viewThread = /^\/chats\/[^/]+$/.test(location.pathname)

  return (
    <div className={`${styles.wrapper} ${viewThread ? styles.viewThread : ''}`}>
      <aside className={styles.sidebar} aria-label="Список чатов">
        <ChatList />
      </aside>
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  )
}
