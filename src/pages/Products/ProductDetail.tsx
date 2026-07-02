import { useEffect, useState, useCallback } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { FiArrowLeft, FiEye, FiEyeOff, FiTruck, FiShield, FiRotateCcw } from 'react-icons/fi'
import toast from 'react-hot-toast'
import type { Product } from '@/types'
import { fetchProductById } from '@/services/productService'
import { useAuthStore } from '@/store/authStore'
import { usePublishStore } from '@/store/publishStore'
import { ImageCarousel } from '@/components/products/ImageCarousel'
import { StarRating } from '@/components/ui/StarRating'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { ErrorState } from '@/components/ui/StateViews'
import { formatCurrency, stockStatus, capitalize } from '@/utils/formatters'

function DetailSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <div className="skeleton aspect-square w-full" />
      <div className="space-y-4">
        <div className="skeleton h-4 w-24" />
        <div className="skeleton h-8 w-3/4" />
        <div className="skeleton h-5 w-32" />
        <div className="skeleton h-24 w-full" />
      </div>
    </div>
  )
}

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const role = useAuthStore((s) => s.user?.role)
  const isAdmin = role === 'admin'
  const getStatus = usePublishStore((s) => s.getStatus)
  const toggleStatus = usePublishStore((s) => s.toggleStatus)

  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    if (!id) return
    setLoading(true)
    setError(null)
    try {
      const data = await fetchProductById(id)
      setProduct(data)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Product not found.'
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    load()
  }, [load])

  if (loading) return <DetailSkeleton />

  if (error || !product) {
    return (
      <ErrorState
        title="Product not found"
        message="This product doesn\u2019t exist or may have been removed."
        onRetry={load}
      />
    )
  }

  const status = getStatus(product.id)
  const stock = stockStatus(product.stock)

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
      >
        <FiArrowLeft size={16} /> Back to products
      </button>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <ImageCarousel images={product.images} alt={product.title} />

        <div>
          <div className="mb-2 flex items-center gap-2">
            <Badge tone="info">{capitalize(product.category)}</Badge>
            {isAdmin && (
              <Badge tone={status === 'published' ? 'success' : 'neutral'}>
                {status === 'published' ? 'Published' : 'Hidden'}
              </Badge>
            )}
          </div>

          <h1 className="mb-2 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">{product.title}</h1>

          <div className="mb-4 flex items-center gap-4">
            <StarRating rating={product.rating} />
            <span className="text-sm text-slate-400">&bull;</span>
            <Badge tone={stock.tone}>{product.stock} units &middot; {stock.label}</Badge>
          </div>

          <p className="mb-6 text-3xl font-bold text-slate-900 dark:text-white">
            {formatCurrency(product.price)}
            {product.discountPercentage > 0 && (
              <span className="ml-2 align-middle text-sm font-medium text-emerald-600 dark:text-emerald-400">
                {product.discountPercentage.toFixed(0)}% off
              </span>
            )}
          </p>

          <p className="mb-6 leading-relaxed text-slate-600 dark:text-slate-400">{product.description}</p>

          <div className="mb-6 grid grid-cols-2 gap-3 text-sm">
            {product.brand && (
              <div>
                <p className="text-slate-400">Brand</p>
                <p className="font-medium text-slate-800 dark:text-slate-200">{product.brand}</p>
              </div>
            )}
            <div>
              <p className="text-slate-400">SKU</p>
              <p className="font-medium text-slate-800 dark:text-slate-200">{product.sku}</p>
            </div>
            <div>
              <p className="text-slate-400">Availability</p>
              <p className="font-medium text-slate-800 dark:text-slate-200">{product.availabilityStatus}</p>
            </div>
            <div>
              <p className="text-slate-400">Min. order qty</p>
              <p className="font-medium text-slate-800 dark:text-slate-200">{product.minimumOrderQuantity}</p>
            </div>
          </div>

          <div className="mb-6 space-y-2.5">
            <div className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-400">
              <FiTruck size={16} className="shrink-0 text-slate-400" /> {product.shippingInformation}
            </div>
            <div className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-400">
              <FiShield size={16} className="shrink-0 text-slate-400" /> {product.warrantyInformation}
            </div>
            <div className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-400">
              <FiRotateCcw size={16} className="shrink-0 text-slate-400" /> {product.returnPolicy}
            </div>
          </div>

          {isAdmin && (
            <Button
              variant={status === 'published' ? 'secondary' : 'primary'}
              onClick={() => {
                toggleStatus(product.id)
                toast.success('Product visibility updated')
              }}
            >
              {status === 'published' ? <FiEyeOff size={16} /> : <FiEye size={16} />}
              {status === 'published' ? 'Hide from users' : 'Publish to users'}
            </Button>
          )}
        </div>
      </div>

      {product.reviews?.length > 0 && (
        <Card className="p-5 sm:p-6">
          <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">
            Customer Reviews ({product.reviews.length})
          </h2>
          <div className="space-y-4">
            {product.reviews.slice(0, 5).map((review, i) => (
              <div key={i} className="border-b border-slate-100 pb-4 last:border-0 last:pb-0 dark:border-slate-800">
                <div className="mb-1 flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{review.reviewerName}</p>
                  <StarRating rating={review.rating} showValue={false} size={12} />
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">{review.comment}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      <p className="text-center text-sm text-slate-400">
        <Link to="/products" className="text-indigo-600 hover:underline dark:text-indigo-400">
          &larr; Back to all products
        </Link>
      </p>
    </div>
  )
}
