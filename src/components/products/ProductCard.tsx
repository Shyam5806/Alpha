import { memo } from 'react'
import { Link } from 'react-router-dom'
import { FiEye, FiEyeOff } from 'react-icons/fi'
import type { ProductWithStatus } from '@/types'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { StarRating } from '@/components/ui/StarRating'
import { formatCurrency, stockStatus, capitalize } from '@/utils/formatters'
import { Button } from '@/components/ui/Button'

interface ProductCardProps {
  product: ProductWithStatus
  isAdmin: boolean
  onTogglePublish?: (id: number) => void
}

function ProductCardBase({ product, isAdmin, onTogglePublish }: ProductCardProps) {
  const stock = stockStatus(product.stock)

  return (
    <Card className="group flex flex-col overflow-hidden transition-shadow hover:shadow-md">
      <Link to={`/products/${product.id}`} className="block">
        <div className="relative aspect-square w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
          <img
            src={product.thumbnail}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {isAdmin && (
            <div className="absolute left-2 top-2">
              <Badge tone={product.status === 'published' ? 'success' : 'neutral'}>
                {product.status === 'published' ? 'Published' : 'Hidden'}
              </Badge>
            </div>
          )}
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="mb-0.5 text-xs font-medium uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
          {capitalize(product.category)}
        </p>
        <Link to={`/products/${product.id}`}>
          <h3 className="mb-1.5 line-clamp-2 text-sm font-semibold text-slate-900 hover:text-indigo-600 dark:text-slate-100 dark:hover:text-indigo-400">
            {product.title}
          </h3>
        </Link>
        <div className="mb-3">
          <StarRating rating={product.rating} size={12} />
        </div>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-base font-bold text-slate-900 dark:text-white">{formatCurrency(product.price)}</span>
          <Badge tone={stock.tone}>{stock.label}</Badge>
        </div>
        {isAdmin && onTogglePublish && (
          <Button
            variant="secondary"
            size="sm"
            className="mt-3"
            fullWidth
            onClick={() => onTogglePublish(product.id)}
          >
            {product.status === 'published' ? <FiEyeOff size={14} /> : <FiEye size={14} />}
            {product.status === 'published' ? 'Hide from users' : 'Publish to users'}
          </Button>
        )}
      </div>
    </Card>
  )
}

export const ProductCard = memo(ProductCardBase)
