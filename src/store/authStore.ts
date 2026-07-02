import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AuthUser } from '@/types'
import { DEMO_USERS, STORAGE_KEYS } from '@/utils/constants'

interface AuthState {
  user: AuthUser | null
  isAuthenticated: boolean
  login: (email: string, password: string) => { success: boolean; error?: string }
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (email, password) => {
        const record = DEMO_USERS[email.trim().toLowerCase()]
        if (!record || record.password !== password) {
          return { success: false, error: 'Invalid email or password. Please try again.' }
        }
        set({ user: record.user, isAuthenticated: true })
        return { success: true }
      },
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    { name: STORAGE_KEYS.AUTH }
  )
)
