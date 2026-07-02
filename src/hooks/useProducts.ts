import { useEffect, useState, useCallback } from 'react'
import type { Product } from '@/types'
import { fetchAllProducts } from '@/services/productService'

interface UseProductsResult {
  products: Product[]
  loading: boolean
  error: string | null
  refetch: () => void
}

/**
 * Fetches the entire product catalogue once on mount and exposes it
 * along with loading/error state. Downstream consumers (product listing,
 * analytics) derive filtered/sorted/aggregated views via useMemo rather
 * than re-fetching, since the dataset is static for this assignment.
 */
export function useProducts(): UseProductsResult {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchAllProducts()
      setProducts(data)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load products.'
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load, reloadKey])

  const refetch = useCallback(() => setReloadKey((k) => k + 1), [])

  return { products, loading, error, refetch }
}
