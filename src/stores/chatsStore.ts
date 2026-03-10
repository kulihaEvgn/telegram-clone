import { create } from 'zustand'
import type { Chat } from '../types'
import { getChats } from '../api/chats'

interface ChatsState {
  chats: Chat[]
  loading: boolean
  loadChats: () => Promise<void>
}

export const useChatsStore = create<ChatsState>((set) => ({
  chats: [],
  loading: false,
  loadChats: async () => {
    set({ loading: true })
    try {
      const list = await getChats()
      set({ chats: list, loading: false })
    } catch (e) {
      set({ loading: false })
      throw e
    }
  },
}))
