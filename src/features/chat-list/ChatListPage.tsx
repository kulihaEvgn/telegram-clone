import styles from './ChatListPage.module.css'

export default function ChatListPage() {
  return (
    <div className={styles.placeholder}>
      <p>Выберите чат из списка слева или начните новый.</p>
      <p className={styles.hint}>
        Откройте любой чат в боковой панели, чтобы увидеть переписку.
      </p>
    </div>
  )
}
