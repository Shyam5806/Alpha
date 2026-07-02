import { useCallback, useMemo, useState } from 'react'
import { FiGrid, FiList } from 'react-icons/fi'
import toast from 'react-hot-toast'
import clsx from 'clsx'
import { useProducts } from '@/hooks/useProducts'
import { useUrlFilters } from '@/hooks/useUrlFilters'
import { useFilteredProducts } from '@/hooks/useFilteredProducts'
import { useRealtimeSimulation } from '@/hooks/useRealtimeSimulation'
import { PAGE_SIZE } from '@/utils/constants'
import { useAuthStore } from '@/store/authStore'
import { usePublishStore } from '@/store/publishStore'
import { useUiStore } from '@/store/uiStore'
import { SearchBar } from '@/components/products/SearchBar'
import { FilterBar } from '@/components/products/FilterBar'
import { ProductCard } from '@/components/products/ProductCard'
import { ProductTable } from '@/components/products/ProductTable'
import { Pagination } from '@/components/products/Pagination'
import { ColumnCustomizer } from '@/components/products/ColumnCustomizer'
import { LiveUpdatesPanel } from '@/components/products/LiveUpdatesPanel'
import { ProductGridSkeleton } from '@/components/ui/Skeletons'
import { EmptyState, ErrorState } from '@/components/ui/StateViews'

export default function ProductList() {
  const role = useAuthStore((s) => s.user?.role)
  const isAdmin = role === 'admin'

  const { products, loading, error, refetch } = useProducts()
  const { filters, updateFilters, clearFilters } = useUrlFilters()
  const toggleStatus = usePublishStore((s) => s.toggleStatus)
  const columns = useUiStore((s) => s.columns)

  const [view, setView] = useState<'grid' | 'table'>(isAdmin ? 'table' : 'grid')
  const [liveEnabled, setLiveEnabled] = useState(false)

  const { events, liveProducts } = useRealtimeSimulation(products, liveEnabled)
  const sourceProducts = liveEnabled ? liveProducts : products

  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))).sort(),
    [products]
  )

  const { pageItems, totalItems, totalPages } = useFilteredProducts({
    products: sourceProducts,
    filters,
    restrictToPublished: !isAdmin,
  })

  const hasActiveFilters = Boolean(
    filters.search || filters.categories.length || filters.rating || filters.sort
  )

  const handleTogglePublish = useCallback(
    (id: number) => {
      toggleStatus(id)
      toast.success('Product visibility updated')
    },
    [toggleStatus]
  )

  const handleSortChange = useCallback(
    (sort: typeof filters.sort, direction: typeof filters.direction) => {
      updateFilters({ sort, direction }, false)
    },
    [updateFilters]
  )

  if (error) {
    return <ErrorState message={error} onRetry={refetch} />
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          {isAdmin ? 'All Products' : 'Products'}
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {isAdmin
            ? 'Manage catalogue visibility and browse the full inventory.'
            : 'Browse our published product catalogue.'}
        </p>
      </div>

      {isAdmin && <LiveUpdatesPanel enabled={liveEnabled} onToggle={() => setLiveEnabled((v) => !v)} events={events} />}

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-3 sm:flex-row">
          <SearchBar value={filters.search} onChange={(v) => updateFilters({ search: v })} />
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 p-1 dark:border-slate-800">
            <button
              onClick={() => setView('grid')}
              className={clsx(
                'rounded-md p-1.5',
                view === 'grid'
                  ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
              )}
              aria-label="Grid view"
            >
              <FiGrid size={16} />
            </button>
            <button
              onClick={() => setView('table')}
              className={clsx(
                'rounded-md p-1.5',
                view === 'table'
                  ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
              )}
              aria-label="Table view"
            >
              <FiList size={16} />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <FilterBar
            categories={categories}
            selectedCategories={filters.categories}
            onCategoriesChange={(cats) => updateFilters({ categories: cats })}
            rating={filters.rating}
            onRatingChange={(r) => updateFilters({ rating: r })}
            sort={filters.sort}
            direction={filters.direction}
            onSortChange={handleSortChange}
            onReset={clearFilters}
            hasActiveFilters={hasActiveFilters}
          />
          {view === 'table' && <ColumnCustomizer />}
        </div>
      </div>

      {loading ? (
        <ProductGridSkeleton />
      ) : pageItems.length === 0 ? (
        <EmptyState onClearFilters={hasActiveFilters ? clearFilters : undefined} />
      ) : (
        <>
          {view === 'grid' ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {pageItems.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isAdmin={isAdmin}
                  onTogglePublish={isAdmin ? handleTogglePublish : undefined}
                />
              ))}
            </div>
          ) : (
            <ProductTable
              products={pageItems}
              columns={columns}
              isAdmin={isAdmin}
              onTogglePublish={handleTogglePublish}
              sort={filters.sort}
              direction={filters.direction}
              onSortChange={handleSortChange}
            />
          )}

          <Pagination
            currentPage={filters.page}
            totalPages={totalPages}
            totalItems={totalItems}
            pageSize={PAGE_SIZE}
            onPageChange={(page) => updateFilters({ page }, false)}
          />
        </>
      )}
    </div>
  )
}
