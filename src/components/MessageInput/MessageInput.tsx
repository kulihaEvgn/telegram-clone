import { useState, useCallback } from 'react'
import styles from './MessageInput.module.css'

interface MessageInputProps {
  onSend: (text: string) => void
  disabled?: boolean
  placeholder?: string
}

export default function MessageInput({
  onSend,
  disabled = false,
  placeholder = 'Сообщение',
}: MessageInputProps) {
  const [text, setText] = useState('')

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      const trimmed = text.trim()
      if (!trimmed || disabled) return
      onSend(trimmed)
      setText('')
    },
    [text, disabled, onSend]
  )

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        type="text"
        className={styles.input}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        aria-label="Текст сообщения"
      />
      <button
        type="submit"
        className={styles.button}
        disabled={disabled || !text.trim()}
        aria-label="Отправить"
      >
        Отправить
      </button>
    </form>
  )
}
