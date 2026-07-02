import { useState } from 'react'
import { FiBox, FiStar, FiDollarSign, FiAlertTriangle } from 'react-icons/fi'
import { useProducts } from '@/hooks/useProducts'
import { useAnalytics } from '@/hooks/useAnalytics'
import { StatCard } from '@/components/dashboard/StatCard'
import { CategoryBarChart } from '@/components/charts/CategoryBarChart'
import { CategoryPieChart } from '@/components/charts/CategoryPieChart'
import { Card } from '@/components/ui/Card'
import { StatCardSkeleton } from '@/components/ui/Skeletons'
import { ErrorState } from '@/components/ui/StateViews'
import { formatCurrency, capitalize } from '@/utils/formatters'
import clsx from 'clsx'

export default function Analytics() {
  const { products, loading, error, refetch } = useProducts()
  const analytics = useAnalytics(products)
  const [chartView, setChartView] = useState<'bar' | 'pie'>('bar')

  if (error) return <ErrorState message={error} onRetry={refetch} />

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Analytics</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Live aggregates computed from the full product catalogue.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)
        ) : (
          <>
            <StatCard
              label="Total Products"
              value={analytics.totalProducts.toString()}
              icon={<FiBox size={18} />}
              tone="indigo"
            />
            <StatCard
              label="Average Rating"
              value={analytics.averageRating.toFixed(2)}
              icon={<FiStar size={18} />}
              tone="amber"
              hint="out of 5.00"
            />
            <StatCard
              label="Total Inventory Value"
              value={formatCurrency(analytics.totalInventoryValue)}
              icon={<FiDollarSign size={18} />}
              tone="emerald"
              hint="price × stock, summed"
            />
            <StatCard
              label="Stock Alerts"
              value={`${analytics.outOfStockCount + analytics.lowStockCount}`}
              icon={<FiAlertTriangle size={18} />}
              tone="rose"
              hint={`${analytics.outOfStockCount} out · ${analytics.lowStockCount} low`}
            />
          </>
        )}
      </div>

      <Card className="p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">Category Distribution</h3>
          <div className="flex items-center gap-1 rounded-lg border border-slate-200 p-1 text-xs dark:border-slate-800">
            <button
              onClick={() => setChartView('bar')}
              className={clsx(
                'rounded-md px-2.5 py-1 font-medium',
                chartView === 'bar'
                  ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400'
                  : 'text-slate-500 dark:text-slate-400'
              )}
            >
              Bar
            </button>
            <button
              onClick={() => setChartView('pie')}
              className={clsx(
                'rounded-md px-2.5 py-1 font-medium',
                chartView === 'pie'
                  ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400'
                  : 'text-slate-500 dark:text-slate-400'
              )}
            >
              Pie
            </button>
          </div>
        </div>
        {loading ? (
          <div className="skeleton h-[300px] w-full" />
        ) : chartView === 'bar' ? (
          <CategoryBarChart data={analytics.categoryDistribution} />
        ) : (
          <CategoryPieChart data={analytics.categoryDistribution} />
        )}
      </Card>

      <Card className="overflow-hidden">
        <div className="border-b border-slate-100 p-5 dark:border-slate-800">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">Category Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-900 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Products</th>
                <th className="px-5 py-3">Inventory Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {analytics.categoryDistribution.map((cat) => (
                <tr key={cat.category}>
                  <td className="px-5 py-3 font-medium text-slate-800 dark:text-slate-200">{capitalize(cat.category)}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-400">{cat.count}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-400">{formatCurrency(cat.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
