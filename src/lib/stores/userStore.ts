import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { UserProfile } from '@/lib/types'

interface UserStore {
  profile: UserProfile | null
  setProfile: (profile: UserProfile | null) => void
  isLoading: boolean
  setLoading: (v: boolean) => void
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      profile: null,
      setProfile: (profile) => set({ profile }),
      isLoading: true,
      setLoading: (isLoading) => set({ isLoading }),
    }),
    { name: 'sethu-user' }
  )
)
