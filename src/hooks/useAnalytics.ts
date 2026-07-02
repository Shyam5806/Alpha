import { useMemo } from 'react'
import type { Product } from '@/types'

export interface CategoryDatum {
  category: string
  count: number
  value: number
}

export interface AnalyticsSummary {
  totalProducts: number
  averageRating: number
  totalInventoryValue: number
  categoryDistribution: CategoryDatum[]
  lowStockCount: number
  outOfStockCount: number
}

export function useAnalytics(products: Product[]): AnalyticsSummary {
  return useMemo(() => {
    const totalProducts = products.length

    const averageRating = totalProducts
      ? products.reduce((sum, p) => sum + p.rating, 0) / totalProducts
      : 0

    const totalInventoryValue = products.reduce((sum, p) => sum + p.price * p.stock, 0)

    const byCategory = new Map<string, CategoryDatum>()
    for (const p of products) {
      const existing = byCategory.get(p.category) ?? { category: p.category, count: 0, value: 0 }
      existing.count += 1
      existing.value += p.price * p.stock
      byCategory.set(p.category, existing)
    }

    const categoryDistribution = Array.from(byCategory.values()).sort((a, b) => b.count - a.count)

    const lowStockCount = products.filter((p) => p.stock > 0 && p.stock <= 10).length
    const outOfStockCount = products.filter((p) => p.stock === 0).length

    return {
      totalProducts,
      averageRating,
      totalInventoryValue,
      categoryDistribution,
      lowStockCount,
      outOfStockCount,
    }
  }, [products])
}
