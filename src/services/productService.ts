import { apiClient } from './api'
import type { Product, ProductsApiResponse } from '@/types'

/**
 * DummyJSON's `limit` param ignores 0 and falls back to its default of 30,
 * so we first ask for the `total` count, then issue a second request for
 * exactly that many. We fetch the full ~194-item catalogue once and do
 * search/filter/sort/pagination client-side — keeps the UI instantaneous
 * and is well within a size that's safe to hold in memory.
 */
export const fetchAllProducts = async (): Promise<Product[]> => {
  const first = await apiClient.get<ProductsApiResponse>('/products', {
    params: { limit: 1 },
  })
  const total = first.data.total
  const { data } = await apiClient.get<ProductsApiResponse>('/products', {
    params: { limit: total },
  })
  return data.products
}

export const fetchProductById = async (id: number | string): Promise<Product> => {
  const { data } = await apiClient.get<Product>(`/products/${id}`)
  return data
}

export const fetchCategories = async (): Promise<string[]> => {
  const { data } = await apiClient.get<string[]>('/products/category-list')
  return data
}
