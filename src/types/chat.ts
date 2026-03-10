export type ChatType = 'direct' | 'group'

export interface Chat {
  id: string
  type: ChatType
  title: string
  avatarUrl?: string
  lastMessage?: string
  unreadCount: number
  updatedAt: string
}
