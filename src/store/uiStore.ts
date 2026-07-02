import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ColumnConfig } from '@/types'
import { DEFAULT_COLUMNS, STORAGE_KEYS } from '@/utils/constants'

interface UiState {
  sidebarCollapsed: boolean
  toggleSidebar: () => void
  setSidebarCollapsed: (value: boolean) => void
  columns: ColumnConfig[]
  toggleColumnVisibility: (key: string) => void
  reorderColumns: (fromIndex: number, toIndex: number) => void
  resetColumns: () => void
}

export const useUiStore = create<UiState>()(
  persist(
    (set, get) => ({
      sidebarCollapsed: false,
      toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      setSidebarCollapsed: (value) => set({ sidebarCollapsed: value }),

      columns: DEFAULT_COLUMNS,
      toggleColumnVisibility: (key) => {
        set({
          columns: get().columns.map((col) =>
            col.key === key ? { ...col, visible: !col.visible } : col
          ),
        })
      },
      reorderColumns: (fromIndex, toIndex) => {
        const cols = [...get().columns].sort((a, b) => a.order - b.order)
        const [moved] = cols.splice(fromIndex, 1)
        cols.splice(toIndex, 0, moved)
        set({ columns: cols.map((c, i) => ({ ...c, order: i })) })
      },
      resetColumns: () => set({ columns: DEFAULT_COLUMNS }),
    }),
    { name: STORAGE_KEYS.COLUMNS }
  )
)
