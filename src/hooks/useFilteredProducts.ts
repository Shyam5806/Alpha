import { useMemo } from 'react'
import type { Product, ProductFilters, ProductWithStatus } from '@/types'
import { usePublishStore } from '@/store/publishStore'
import { PAGE_SIZE } from '@/utils/constants'

interface Options {
  products: Product[]
  filters: ProductFilters
  /** When true (User role), only "published" products are visible at all. */
  restrictToPublished: boolean
}

interface Result {
  pageItems: ProductWithStatus[]
  totalItems: number
  totalPages: number
}

export function useFilteredProducts({ products, filters, restrictToPublished }: Options): Result {
  const overrides = usePublishStore((s) => s.overrides)
  const getStatus = usePublishStore((s) => s.getStatus)

  return useMemo(() => {
    let list: ProductWithStatus[] = products.map((p) => ({ ...p, status: getStatus(p.id) }))

    if (restrictToPublished) {
      list = list.filter((p) => p.status === 'published')
    }

    if (filters.search.trim()) {
      const q = filters.search.trim().toLowerCase()
      list = list.filter(
        (p) => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      )
    }

    if (filters.categories.length) {
      list = list.filter((p) => filters.categories.includes(p.category))
    }

    if (filters.rating) {
      list = list.filter((p) => p.rating >= filters.rating)
    }

    if (filters.sort) {
      const dir = filters.direction === 'asc' ? 1 : -1
      list = [...list].sort((a, b) => {
        if (filters.sort === 'title') return a.title.localeCompare(b.title) * dir
        if (filters.sort === 'price') return (a.price - b.price) * dir
        if (filters.sort === 'rating') return (a.rating - b.rating) * dir
        return 0
      })
    }

    const totalItems = list.length
    const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE))
    const safePage = Math.min(filters.page, totalPages)
    const start = (safePage - 1) * PAGE_SIZE
    const pageItems = list.slice(start, start + PAGE_SIZE)

    return { pageItems, totalItems, totalPages }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products, filters, restrictToPublished, overrides, getStatus])
}
