import { memo, useRef, useState } from 'react'
import { FiChevronDown, FiFilter, FiCheck, FiRefreshCw } from 'react-icons/fi'
import clsx from 'clsx'
import { useClickOutside } from '@/hooks/useClickOutside'
import { capitalize } from '@/utils/formatters'
import { RATING_OPTIONS, SORT_OPTIONS } from '@/utils/constants'
import type { SortDirection, SortField } from '@/types'

interface FilterBarProps {
  categories: string[]
  selectedCategories: string[]
  onCategoriesChange: (categories: string[]) => void
  rating: number
  onRatingChange: (rating: number) => void
  sort: SortField
  direction: SortDirection
  onSortChange: (sort: SortField, direction: SortDirection) => void
  onReset: () => void
  hasActiveFilters: boolean
}

function CategoryDropdown({
  categories,
  selected,
  onChange,
}: {
  categories: string[]
  selected: string[]
  onChange: (v: string[]) => void
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useClickOutside(ref, () => setOpen(false), open)

  const toggle = (cat: string) => {
    onChange(selected.includes(cat) ? selected.filter((c) => c !== cat) : [...selected, cat])
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className={clsx(
          'flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors',
          selected.length
            ? 'border-indigo-300 bg-indigo-50 text-indigo-700 dark:border-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400'
            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
        )}
      >
        <FiFilter size={14} />
        Category {selected.length > 0 && `(${selected.length})`}
        <FiChevronDown size={14} />
      </button>
      {open && (
        <div className="absolute left-0 z-20 mt-2 max-h-72 w-64 overflow-y-auto scrollbar-thin rounded-xl bg-white p-1.5 shadow-lg ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
          {categories.map((cat) => {
            const active = selected.includes(cat)
            return (
              <button
                key={cat}
                onClick={() => toggle(cat)}
                className={clsx(
                  'flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm',
                  active
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400'
                    : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                )}
              >
                {capitalize(cat)}
                {active && <FiCheck size={14} />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

function RatingDropdown({ rating, onChange }: { rating: number; onChange: (v: number) => void }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useClickOutside(ref, () => setOpen(false), open)

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className={clsx(
          'flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors',
          rating
            ? 'border-indigo-300 bg-indigo-50 text-indigo-700 dark:border-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400'
            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
        )}
      >
        {rating ? `${rating}+ stars` : 'Rating'}
        <FiChevronDown size={14} />
      </button>
      {open && (
        <div className="absolute left-0 z-20 mt-2 w-40 rounded-xl bg-white p-1.5 shadow-lg ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
          <button
            onClick={() => {
              onChange(0)
              setOpen(false)
            }}
            className="flex w-full items-center rounded-lg px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Any rating
          </button>
          {RATING_OPTIONS.map((r) => (
            <button
              key={r}
              onClick={() => {
                onChange(r)
                setOpen(false)
              }}
              className={clsx(
                'flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm',
                rating === r
                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400'
                  : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
              )}
            >
              {r}+ stars {rating === r && <FiCheck size={14} />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function SortDropdown({
  sort,
  direction,
  onChange,
}: {
  sort: SortField
  direction: SortDirection
  onChange: (sort: SortField, direction: SortDirection) => void
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useClickOutside(ref, () => setOpen(false), open)
  const currentValue = sort ? `${sort}-${direction}` : ''
  const currentLabel = SORT_OPTIONS.find((o) => o.value === currentValue)?.label ?? 'Sort by'

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className={clsx(
          'flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors',
          sort
            ? 'border-indigo-300 bg-indigo-50 text-indigo-700 dark:border-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400'
            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
        )}
      >
        {currentLabel}
        <FiChevronDown size={14} />
      </button>
      {open && (
        <div className="absolute right-0 z-20 mt-2 w-52 rounded-xl bg-white p-1.5 shadow-lg ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
          {SORT_OPTIONS.map((opt) => {
            const [field, dir] = opt.value.split('-') as [SortField, SortDirection]
            return (
              <button
                key={opt.value}
                onClick={() => {
                  onChange(field, dir)
                  setOpen(false)
                }}
                className={clsx(
                  'flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm',
                  currentValue === opt.value
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400'
                    : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                )}
              >
                {opt.label} {currentValue === opt.value && <FiCheck size={14} />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

function FilterBarBase({
  categories,
  selectedCategories,
  onCategoriesChange,
  rating,
  onRatingChange,
  sort,
  direction,
  onSortChange,
  onReset,
  hasActiveFilters,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <CategoryDropdown categories={categories} selected={selectedCategories} onChange={onCategoriesChange} />
      <RatingDropdown rating={rating} onChange={onRatingChange} />
      <SortDropdown sort={sort} direction={direction} onChange={onSortChange} />
      {hasActiveFilters && (
        <button
          onClick={onReset}
          className="flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
        >
          <FiRefreshCw size={14} /> Reset
        </button>
      )}
    </div>
  )
}

export const FilterBar = memo(FilterBarBase)
