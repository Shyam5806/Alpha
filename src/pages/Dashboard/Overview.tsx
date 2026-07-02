import { Link } from 'react-router-dom'
import { FiBarChart2, FiBox, FiArrowRight, FiEye, FiEyeOff } from 'react-icons/fi'
import { useProducts } from '@/hooks/useProducts'
import { useAnalytics } from '@/hooks/useAnalytics'
import { usePublishStore } from '@/store/publishStore'
import { useAuthStore } from '@/store/authStore'
import { StatCard } from '@/components/dashboard/StatCard'
import { Card } from '@/components/ui/Card'
import { StatCardSkeleton } from '@/components/ui/Skeletons'
import { formatCurrency } from '@/utils/formatters'

export default function Overview() {
  const user = useAuthStore((s) => s.user)
  const { products, loading } = useProducts()
  const analytics = useAnalytics(products)
  const getStatus = usePublishStore((s) => s.getStatus)

  const publishedCount = products.filter((p) => getStatus(p.id) === 'published').length
  const hiddenCount = products.length - publishedCount

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Welcome back, {user?.name?.split(' ')[0]} 👋</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Here&rsquo;s what&rsquo;s happening with your catalogue today.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)
        ) : (
          <>
            <StatCard label="Total Products" value={analytics.totalProducts.toString()} icon={<FiBox size={18} />} tone="indigo" />
            <StatCard
              label="Inventory Value"
              value={formatCurrency(analytics.totalInventoryValue)}
              icon={<FiBarChart2 size={18} />}
              tone="emerald"
            />
            <StatCard label="Published" value={publishedCount.toString()} icon={<FiEye size={18} />} tone="amber" />
            <StatCard label="Hidden" value={hiddenCount.toString()} icon={<FiEyeOff size={18} />} tone="rose" />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Link to="/dashboard/analytics">
          <Card className="group flex items-center justify-between p-5 transition-shadow hover:shadow-md">
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">View Analytics</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Charts, category breakdown &amp; trends</p>
            </div>
            <FiArrowRight className="text-slate-400 transition-transform group-hover:translate-x-1" />
          </Card>
        </Link>
        <Link to="/products">
          <Card className="group flex items-center justify-between p-5 transition-shadow hover:shadow-md">
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Manage Products</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Search, filter &amp; publish/hide items</p>
            </div>
            <FiArrowRight className="text-slate-400 transition-transform group-hover:translate-x-1" />
          </Card>
        </Link>
      </div>
    </div>
  )
}
