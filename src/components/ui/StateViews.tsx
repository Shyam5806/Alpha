import { memo } from 'react'
import { FiInbox, FiAlertTriangle, FiSearch } from 'react-icons/fi'
import { Button } from './Button'

interface EmptyStateProps {
  title?: string
  message?: string
  onClearFilters?: () => void
}

export const EmptyState = memo(function EmptyState({
  title = 'No products found',
  message = 'Try adjusting your search or filters to find what you\u2019re looking for.',
  onClearFilters,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/50 px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900/50">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
        <FiSearch className="h-6 w-6 text-slate-400" />
      </div>
      <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">{message}</p>
      {onClearFilters && (
        <Button variant="secondary" size="sm" className="mt-4" onClick={onClearFilters}>
          Clear all filters
        </Button>
      )}
    </div>
  )
})

interface ErrorStateProps {
  title?: string
  message?: string
  onRetry?: () => void
}

export const ErrorState = memo(function ErrorState({
  title = 'Something went wrong',
  message = 'We couldn\u2019t load this data. Please check your connection and try again.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-rose-300 bg-rose-50/50 px-6 py-16 text-center dark:border-rose-900 dark:bg-rose-950/20">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 dark:bg-rose-900/40">
        <FiAlertTriangle className="h-6 w-6 text-rose-500" />
      </div>
      <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">{message}</p>
      {onRetry && (
        <Button variant="primary" size="sm" className="mt-4" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  )
})

export const NoDataIcon = memo(function NoDataIcon() {
  return <FiInbox className="h-6 w-6 text-slate-400" />
})
