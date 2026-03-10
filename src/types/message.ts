export type MessageStatus = 'sending' | 'sent' | 'read'

export interface Message {
  id: string
  chatId: string
  senderId: string
  text: string
  createdAt: string
  status?: MessageStatus
}
