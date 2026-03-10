import type { Message } from '../../types'
import styles from './MessageBubble.module.css'

interface MessageBubbleProps {
  message: Message
  isOwn: boolean
}

export default function MessageBubble({ message, isOwn }: MessageBubbleProps) {
  return (
    <div
      className={`${styles.bubble} ${isOwn ? styles.own : styles.other}`}
      data-message-id={message.id}
    >
      <p className={styles.text}>{message.text}</p>
      <span className={styles.meta}>
        {new Date(message.createdAt).toLocaleTimeString('ru-RU', {
          hour: '2-digit',
          minute: '2-digit',
        })}
      </span>
    </div>
  )
}
