import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useChatsStore } from '../../stores/chatsStore'
import { logger } from '../../lib/logger'
import styles from './ChatList.module.css'

function formatTime(iso: string): string {
  const d = new Date(iso)
  const now = new Date()
  if (d.toDateString() === now.toDateString()) {
    return d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
  }
  return d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' })
}

export default function ChatList() {
  const navigate = useNavigate()
  const { chatId } = useParams()
  const { chats, loading, loadChats } = useChatsStore()
  const [search, setSearch] = useState('')

  useEffect(() => {
    loadChats()
  }, [loadChats])

  const filtered = search.trim()
    ? chats.filter(
        (c) =>
          c.title.toLowerCase().includes(search.toLowerCase()) ||
          (c.lastMessage ?? '').toLowerCase().includes(search.toLowerCase())
      )
    : chats

  const handleSelect = (id: string) => {
    logger.info('Chat selected', { chatId: id })
    navigate(`/chats/${id}`)
  }

  return (
    <div className={styles.root}>
      <input
        type="search"
        className={styles.search}
        placeholder="Поиск"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label="Поиск чатов"
      />
      <div className={styles.list}>
        {loading ? (
          <p className={styles.placeholder}>Загрузка...</p>
        ) : filtered.length === 0 ? (
          <p className={styles.placeholder}>Нет чатов</p>
        ) : (
          filtered.map((chat) => (
            <button
              key={chat.id}
              type="button"
              className={`${styles.item} ${chatId === chat.id ? styles.active : ''}`}
              onClick={() => handleSelect(chat.id)}
            >
              <div className={styles.avatar}>
                {chat.avatarUrl ? (
                  <img src={chat.avatarUrl} alt="" />
                ) : (
                  <span className={styles.avatarLetter}>
                    {chat.title.slice(0, 1).toUpperCase()}
                  </span>
                )}
              </div>
              <div className={styles.body}>
                <div className={styles.row}>
                  <span className={styles.title}>{chat.title}</span>
                  <span className={styles.time}>
                    {formatTime(chat.updatedAt)}
                  </span>
                </div>
                <div className={styles.row}>
                  <span className={styles.preview}>
                    {chat.lastMessage ?? '—'}
                  </span>
                  {chat.unreadCount > 0 && (
                    <span className={styles.badge}>{chat.unreadCount}</span>
                  )}
                </div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  )
}
