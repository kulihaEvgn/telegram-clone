import { describe, it, expect, beforeEach } from 'vitest'
import { useMessagesStore } from '../messagesStore'
import { useUserStore } from '../userStore'

describe('messagesStore', () => {
  beforeEach(() => {
    useMessagesStore.setState({ byChatId: {}, loading: {} })
    expect(useUserStore.getState().user?.id).toBeDefined()
  })

  it('loadMessages populates byChatId for chat', async () => {
    await useMessagesStore.getState().loadMessages('chat-1')
    const messages = useMessagesStore.getState().byChatId['chat-1'] ?? []
    expect(messages.length).toBeGreaterThan(0)
    expect(messages[0]).toHaveProperty('text')
    expect(messages[0]).toHaveProperty('senderId')
  })

  it('sendMessage appends message to chat', async () => {
    await useMessagesStore.getState().loadMessages('chat-1')
    const before = (useMessagesStore.getState().byChatId['chat-1'] ?? []).length
    await useMessagesStore.getState().sendMessage('chat-1', 'Test message')
    const after = (useMessagesStore.getState().byChatId['chat-1'] ?? []).length
    expect(after).toBe(before + 1)
    const last = useMessagesStore.getState().byChatId['chat-1']?.slice(-1)[0]
    expect(last?.text).toBe('Test message')
  })
})
