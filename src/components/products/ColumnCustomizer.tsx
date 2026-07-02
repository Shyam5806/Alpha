import { memo, useRef, useState } from 'react'
import { FiSettings, FiEye, FiEyeOff, FiMenu } from 'react-icons/fi'
import { useUiStore } from '@/store/uiStore'
import { useClickOutside } from '@/hooks/useClickOutside'

function ColumnCustomizerBase() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useClickOutside(ref, () => setOpen(false), open)

  const columns = useUiStore((s) => s.columns)
  const toggleColumnVisibility = useUiStore((s) => s.toggleColumnVisibility)
  const reorderColumns = useUiStore((s) => s.reorderColumns)
  const resetColumns = useUiStore((s) => s.resetColumns)

  const sorted = [...columns].sort((a, b) => a.order - b.order)
  const dragIndex = useRef<number | null>(null)

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
      >
        <FiSettings size={14} />
        Columns
      </button>
      {open && (
        <div className="absolute right-0 z-20 mt-2 w-64 rounded-xl bg-white p-2 shadow-lg ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
          <p className="mb-2 px-2 text-xs font-medium uppercase tracking-wide text-slate-400">
            Show, hide &amp; drag to reorder
          </p>
          <ul className="space-y-1">
            {sorted.map((col, index) => (
              <li
                key={col.key}
                draggable
                onDragStart={() => (dragIndex.current = index)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragIndex.current === null || dragIndex.current === index) return
                  reorderColumns(dragIndex.current, index)
                  dragIndex.current = null
                }}
                className="flex cursor-grab items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-slate-700 hover:bg-slate-50 active:cursor-grabbing dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <FiMenu size={13} className="shrink-0 text-slate-300 dark:text-slate-600" />
                <span className="flex-1">{col.label}</span>
                <button
                  onClick={() => toggleColumnVisibility(col.key)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  aria-label={col.visible ? `Hide ${col.label}` : `Show ${col.label}`}
                >
                  {col.visible ? <FiEye size={14} /> : <FiEyeOff size={14} />}
                </button>
              </li>
            ))}
          </ul>
          <button
            onClick={resetColumns}
            className="mt-2 w-full rounded-lg px-2 py-1.5 text-left text-xs font-medium text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-500/10"
          >
            Reset to default
          </button>
        </div>
      )}
    </div>
  )
}

export const ColumnCustomizer = memo(ColumnCustomizerBase)
