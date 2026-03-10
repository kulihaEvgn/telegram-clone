import type { Chat } from '../types'
import { logger } from '../lib/logger'
import chatsJson from '../mocks/chats.json'

const chats = chatsJson as unknown as Chat[]

export async function getChats(): Promise<Chat[]> {
  logger.debug('getChats called')
  return Promise.resolve([...chats])
}

export async function getChat(id: string): Promise<Chat | undefined> {
  logger.debug('getChat called', { id })
  return Promise.resolve(chats.find((c) => c.id === id))
}
