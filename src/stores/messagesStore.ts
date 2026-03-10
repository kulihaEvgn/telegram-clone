import { create } from 'zustand'
import type { Message } from '../types'
import { getMessages, sendMessage as apiSendMessage } from '../api/messages'
import { useUserStore } from './userStore'
import { logger } from '../lib/logger'

interface MessagesState {
  byChatId: Record<string, Message[]>
  loading: Record<string, boolean>
  loadMessages: (chatId: string) => Promise<void>
  sendMessage: (chatId: string, text: string) => Promise<void>
}

export const useMessagesStore = create<MessagesState>((set) => ({
  byChatId: {},
  loading: {},
  loadMessages: async (chatId: string) => {
    set((s) => ({ loading: { ...s.loading, [chatId]: true } }))
    try {
      const list = await getMessages(chatId)
      set((s) => ({
        byChatId: { ...s.byChatId, [chatId]: list },
        loading: { ...s.loading, [chatId]: false },
      }))
    } catch (e) {
      logger.error('loadMessages failed', { chatId, error: String(e) })
      set((s) => ({ loading: { ...s.loading, [chatId]: false } }))
      throw e
    }
  },
  sendMessage: async (chatId: string, text: string) => {
    const userId = useUserStore.getState().user?.id
    if (!userId) {
      logger.error('sendMessage: no current user')
      return
    }
    try {
      const msg = await apiSendMessage(chatId, text, userId)
      set((s) => {
        const list = s.byChatId[chatId] ?? []
        return {
          byChatId: { ...s.byChatId, [chatId]: [...list, msg] },
        }
      })
    } catch (e) {
      logger.error('sendMessage failed', { chatId, error: String(e) })
      throw e
    }
  },
}))
