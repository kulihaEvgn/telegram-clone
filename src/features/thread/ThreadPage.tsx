import { useEffect } from 'react'
import { useParams, Navigate, Link } from 'react-router-dom'
import { useChatsStore } from '../../stores/chatsStore'
import { useMessagesStore } from '../../stores/messagesStore'
import { useUserStore } from '../../stores/userStore'
import { MessageBubble } from '../../components/MessageBubble'
import { MessageInput } from '../../components/MessageInput'
import styles from './ThreadPage.module.css'

export default function ThreadPage() {
  const { chatId } = useParams<{ chatId: string }>()
  const { chats } = useChatsStore()
  const { byChatId, loading, loadMessages, sendMessage } = useMessagesStore()
  const { user } = useUserStore()

  const chat = chatId ? chats.find((c) => c.id === chatId) : null
  const messages = chatId ? (byChatId[chatId] ?? []) : []
  const isLoading = chatId ? (loading[chatId] ?? true) : false

  useEffect(() => {
    if (chatId) {
      loadMessages(chatId)
    }
  }, [chatId, loadMessages])

  if (!chatId) {
    return <Navigate to="/chats" replace />
  }

  if (!chat) {
    return (
      <div className={styles.placeholder}>
        <p>Чат не найден</p>
      </div>
    )
  }

  const handleSend = (text: string) => {
    sendMessage(chatId, text)
  }

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <Link to="/chats" className={styles.back} aria-label="К списку чатов">
          ←
        </Link>
        <div className={styles.avatar}>
          {chat.avatarUrl ? (
            <img src={chat.avatarUrl} alt="" />
          ) : (
            <span className={styles.avatarLetter}>
              {chat.title.slice(0, 1).toUpperCase()}
            </span>
          )}
        </div>
        <h1 className={styles.title}>{chat.title}</h1>
      </header>

      <div className={styles.messages}>
        {isLoading ? (
          <p className={styles.loading}>Загрузка...</p>
        ) : (
          messages.map((msg) => (
            <MessageBubble
              key={msg.id}
              message={msg}
              isOwn={msg.senderId === user?.id}
            />
          ))
        )}
      </div>

      <MessageInput onSend={handleSend} disabled={isLoading} />
    </div>
  )
}
