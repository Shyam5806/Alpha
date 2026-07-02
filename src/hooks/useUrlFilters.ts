import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { ProductFilters, SortDirection, SortField } from '@/types'

const DEFAULTS: ProductFilters = {
  search: '',
  categories: [],
  rating: 0,
  sort: '',
  direction: 'asc',
  page: 1,
}

/**
 * Single source of truth for product listing filters. Reads/writes directly
 * to URL search params so the page is fully shareable and refresh-safe,
 * per the "URL State Synchronization" requirement.
 */
export function useUrlFilters() {
  const [searchParams, setSearchParams] = useSearchParams()

  const filters: ProductFilters = useMemo(
    () => ({
      search: searchParams.get('search') ?? DEFAULTS.search,
      categories: searchParams.get('category')?.split(',').filter(Boolean) ?? DEFAULTS.categories,
      rating: Number(searchParams.get('rating')) || DEFAULTS.rating,
      sort: (searchParams.get('sort') as SortField) ?? DEFAULTS.sort,
      direction: (searchParams.get('order') as SortDirection) ?? DEFAULTS.direction,
      page: Number(searchParams.get('page')) || DEFAULTS.page,
    }),
    [searchParams]
  )

  const updateFilters = useCallback(
    (partial: Partial<ProductFilters>, resetPage = true) => {
      const next = new URLSearchParams(searchParams)
      const merged = { ...filters, ...partial, ...(resetPage ? { page: 1 } : {}) }

      if (merged.search) next.set('search', merged.search)
      else next.delete('search')

      if (merged.categories.length) next.set('category', merged.categories.join(','))
      else next.delete('category')

      if (merged.rating) next.set('rating', String(merged.rating))
      else next.delete('rating')

      if (merged.sort) next.set('sort', merged.sort)
      else next.delete('sort')

      if (merged.sort) next.set('order', merged.direction)
      else next.delete('order')

      if (merged.page && merged.page !== 1) next.set('page', String(merged.page))
      else next.delete('page')

      setSearchParams(next, { replace: true })
    },
    [filters, searchParams, setSearchParams]
  )

  const clearFilters = useCallback(() => setSearchParams({}, { replace: true }), [setSearchParams])

  return { filters, updateFilters, clearFilters }
}
