import { describe, it, expect, beforeEach } from 'vitest'
import { useChatsStore } from '../chatsStore'

describe('chatsStore', () => {
  beforeEach(() => {
    useChatsStore.setState({ chats: [], loading: false })
  })

  it('loadChats populates chats', async () => {
    await useChatsStore.getState().loadChats()
    const { chats } = useChatsStore.getState()
    expect(chats.length).toBeGreaterThan(0)
    expect(chats[0]).toHaveProperty('id')
    expect(chats[0]).toHaveProperty('title')
    expect(chats[0]).toHaveProperty('lastMessage')
  })

  it('sets loading while fetching', async () => {
    const loadPromise = useChatsStore.getState().loadChats()
    expect(useChatsStore.getState().loading).toBe(true)
    await loadPromise
    expect(useChatsStore.getState().loading).toBe(false)
  })
})
