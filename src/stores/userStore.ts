import { create } from 'zustand'
import type { User } from '../types'
import usersJson from '../mocks/users.json'

const users = usersJson as unknown as User[]
const currentUser = users[0] ?? null

interface UserState {
  user: User | null
}

export const useUserStore = create<UserState>(() => ({
  user: currentUser,
}))
