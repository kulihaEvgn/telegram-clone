import type { Message } from '../types'
import { logger } from '../lib/logger'
import messagesJson from '../mocks/messages.json'

const initialMessages = messagesJson as unknown as Message[]
const runtimeMessages: Message[] = []

function allMessages(): Message[] {
  return [...initialMessages, ...runtimeMessages]
}

export async function getMessages(chatId: string): Promise<Message[]> {
  logger.debug('getMessages called', { chatId })
  const list = allMessages()
    .filter((m) => m.chatId === chatId)
    .sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    )
  return Promise.resolve(list)
}

export async function sendMessage(
  chatId: string,
  text: string,
  senderId: string
): Promise<Message> {
  const msg: Message = {
    id: `msg-${Date.now()}`,
    chatId,
    senderId,
    text,
    createdAt: new Date().toISOString(),
    status: 'sent',
  }
  runtimeMessages.push(msg)
  logger.info('sendMessage', { chatId, textLength: text.length, messageId: msg.id })
  return Promise.resolve(msg)
}
