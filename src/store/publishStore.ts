import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { PublishStatus } from '@/types'
import { STORAGE_KEYS } from '@/utils/constants'
import { deterministicPublish } from '@/utils/formatters'

interface PublishState {
  overrides: Record<number, PublishStatus>
  getStatus: (id: number) => PublishStatus
  toggleStatus: (id: number) => void
  setStatus: (id: number, status: PublishStatus) => void
}

export const usePublishStore = create<PublishState>()(
  persist(
    (set, get) => ({
      overrides: {},
      getStatus: (id) => get().overrides[id] ?? deterministicPublish(id),
      toggleStatus: (id) => {
        const current = get().getStatus(id)
        const next: PublishStatus = current === 'published' ? 'hidden' : 'published'
        set((state) => ({ overrides: { ...state.overrides, [id]: next } }))
      },
      setStatus: (id, status) => {
        set((state) => ({ overrides: { ...state.overrides, [id]: status } }))
      },
    }),
    { name: STORAGE_KEYS.PUBLISH_STATE }
  )
)
