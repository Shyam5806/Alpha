import { memo } from 'react'
import { Card } from './Card'

export const ProductCardSkeleton = memo(function ProductCardSkeleton() {
  return (
    <Card className="overflow-hidden p-4">
      <div className="skeleton mb-4 aspect-square w-full" />
      <div className="skeleton mb-2 h-4 w-3/4" />
      <div className="skeleton mb-4 h-3 w-1/2" />
      <div className="flex items-center justify-between">
        <div className="skeleton h-5 w-16" />
        <div className="skeleton h-5 w-12" />
      </div>
    </Card>
  )
})

export const ProductGridSkeleton = memo(function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  )
})

export const TableRowSkeleton = memo(function TableRowSkeleton() {
  return (
    <tr>
      <td className="p-4"><div className="skeleton h-10 w-10" /></td>
      <td className="p-4"><div className="skeleton h-4 w-32" /></td>
      <td className="p-4"><div className="skeleton h-4 w-20" /></td>
      <td className="p-4"><div className="skeleton h-4 w-16" /></td>
      <td className="p-4"><div className="skeleton h-4 w-16" /></td>
      <td className="p-4"><div className="skeleton h-4 w-14" /></td>
    </tr>
  )
})

export const StatCardSkeleton = memo(function StatCardSkeleton() {
  return (
    <Card className="p-5">
      <div className="skeleton mb-3 h-3 w-24" />
      <div className="skeleton h-7 w-20" />
    </Card>
  )
})
