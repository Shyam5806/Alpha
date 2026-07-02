import type { AuthUser } from '@/types'

export const API_BASE_URL = 'https://dummyjson.com'

export const PAGE_SIZE = 12

export const STORAGE_KEYS = {
  AUTH: 'alpha_auth',
  PUBLISH_STATE: 'alpha_publish_state',
  THEME: 'alpha_theme',
  COLUMNS: 'alpha_columns',
  SIDEBAR: 'alpha_sidebar_collapsed',
} as const

// Demo credentials — no backend auth, per assignment spec.
export const DEMO_USERS: Record<string, { password: string; user: AuthUser }> = {
  'admin@alpha.com': {
    password: 'admin123',
    user: {
      email: 'admin@alpha.com',
      name: 'Admin User',
      role: 'admin',
      avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Admin&backgroundColor=6366f1',
    },
  },
  'user@alpha.com': {
    password: 'user123',
    user: {
      email: 'user@alpha.com',
      name: 'Standard User',
      role: 'user',
      avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=User&backgroundColor=14b8a6',
    },
  },
}

export const RATING_OPTIONS = [4, 3, 2, 1]

export const SORT_OPTIONS: { label: string; value: string }[] = [
  { label: 'Name (A–Z)', value: 'title-asc' },
  { label: 'Name (Z–A)', value: 'title-desc' },
  { label: 'Price (Low to High)', value: 'price-asc' },
  { label: 'Price (High to Low)', value: 'price-desc' },
  { label: 'Rating (High to Low)', value: 'rating-desc' },
  { label: 'Rating (Low to High)', value: 'rating-asc' },
]

export const DEFAULT_COLUMNS = [
  { key: 'image', label: 'Image', visible: true, order: 0 },
  { key: 'title', label: 'Product Name', visible: true, order: 1 },
  { key: 'category', label: 'Category', visible: true, order: 2 },
  { key: 'price', label: 'Price', visible: true, order: 3 },
  { key: 'stock', label: 'Stock', visible: true, order: 4 },
  { key: 'rating', label: 'Rating', visible: true, order: 5 },
  { key: 'status', label: 'Status', visible: true, order: 6 },
]
