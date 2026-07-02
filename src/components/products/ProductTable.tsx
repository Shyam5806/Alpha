import { memo } from 'react'
import { Link } from 'react-router-dom'
import { FiEye, FiEyeOff, FiArrowUp, FiArrowDown } from 'react-icons/fi'
import type { ColumnConfig, ProductWithStatus, SortDirection, SortField } from '@/types'
import { Badge } from '@/components/ui/Badge'
import { StarRating } from '@/components/ui/StarRating'
import { formatCurrency, stockStatus, capitalize } from '@/utils/formatters'

interface ProductTableProps {
  products: ProductWithStatus[]
  columns: ColumnConfig[]
  isAdmin: boolean
  onTogglePublish?: (id: number) => void
  sort: SortField
  direction: SortDirection
  onSortChange: (sort: SortField, direction: SortDirection) => void
}

const SORTABLE: Record<string, SortField> = { title: 'title', price: 'price', rating: 'rating' }

function SortableHeader({
  label,
  field,
  sort,
  direction,
  onSortChange,
}: {
  label: string
  field: SortField
  sort: SortField
  direction: SortDirection
  onSortChange: (sort: SortField, direction: SortDirection) => void
}) {
  const active = sort === field
  return (
    <button
      onClick={() => onSortChange(field, active && direction === 'asc' ? 'desc' : 'asc')}
      className="flex items-center gap-1 text-left font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
    >
      {label}
      {active && (direction === 'asc' ? <FiArrowUp size={12} /> : <FiArrowDown size={12} />)}
    </button>
  )
}

function ProductTableBase({
  products,
  columns,
  isAdmin,
  onTogglePublish,
  sort,
  direction,
  onSortChange,
}: ProductTableProps) {
  const visibleColumns = [...columns].filter((c) => c.visible).sort((a, b) => a.order - b.order)

  const renderHeaderCell = (col: ColumnConfig) => {
    if (SORTABLE[col.key]) {
      return (
        <SortableHeader
          label={col.label}
          field={SORTABLE[col.key]}
          sort={sort}
          direction={direction}
          onSortChange={onSortChange}
        />
      )
    }
    return <span className="font-semibold text-slate-500 dark:text-slate-400">{col.label}</span>
  }

  const renderCell = (col: ColumnConfig, product: ProductWithStatus) => {
    switch (col.key) {
      case 'image':
        return (
          <img
            src={product.thumbnail}
            alt={product.title}
            loading="lazy"
            className="h-10 w-10 rounded-lg object-cover"
          />
        )
      case 'title':
        return (
          <Link
            to={`/products/${product.id}`}
            className="font-medium text-slate-900 hover:text-indigo-600 dark:text-slate-100 dark:hover:text-indigo-400"
          >
            {product.title}
          </Link>
        )
      case 'category':
        return <span className="text-slate-600 dark:text-slate-400">{capitalize(product.category)}</span>
      case 'price':
        return <span className="font-medium text-slate-900 dark:text-slate-100">{formatCurrency(product.price)}</span>
      case 'stock': {
        const s = stockStatus(product.stock)
        return <Badge tone={s.tone}>{product.stock} &middot; {s.label}</Badge>
      }
      case 'rating':
        return <StarRating rating={product.rating} size={12} />
      case 'status':
        return isAdmin ? (
          <button
            onClick={() => onTogglePublish?.(product.id)}
            className="inline-flex"
            aria-label={product.status === 'published' ? 'Hide product' : 'Publish product'}
          >
            <Badge tone={product.status === 'published' ? 'success' : 'neutral'} className="cursor-pointer">
              {product.status === 'published' ? <FiEye size={11} /> : <FiEyeOff size={11} />}
              {product.status === 'published' ? 'Published' : 'Hidden'}
            </Badge>
          </button>
        ) : null
      default:
        return null
    }
  }

  return (
    <div className="overflow-x-auto rounded-2xl ring-1 ring-slate-200 dark:ring-slate-800">
      <table className="w-full min-w-[720px] divide-y divide-slate-200 text-sm dark:divide-slate-800">
        <thead className="bg-slate-50 dark:bg-slate-900">
          <tr>
            {visibleColumns
              .filter((c) => c.key !== 'status' || isAdmin)
              .map((col) => (
                <th key={col.key} className="px-4 py-3 text-left text-xs uppercase tracking-wide">
                  {renderHeaderCell(col)}
                </th>
              ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white dark:divide-slate-800 dark:bg-slate-900">
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
              {visibleColumns
                .filter((c) => c.key !== 'status' || isAdmin)
                .map((col) => (
                  <td key={col.key} className="whitespace-nowrap px-4 py-3">
                    {renderCell(col, product)}
                  </td>
                ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export const ProductTable = memo(ProductTableBase)
