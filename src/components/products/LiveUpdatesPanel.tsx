import { memo } from 'react'
import { FiRadio, FiTrendingUp, FiTrendingDown } from 'react-icons/fi'
import clsx from 'clsx'
import type { RealtimeEvent } from '@/hooks/useRealtimeSimulation'
import { formatCurrency } from '@/utils/formatters'

interface LiveUpdatesPanelProps {
  enabled: boolean
  onToggle: () => void
  events: RealtimeEvent[]
}

function LiveUpdatesPanelBase({ enabled, onToggle, events }: LiveUpdatesPanelProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
      <button
        onClick={onToggle}
        className={clsx(
          'flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors',
          enabled
            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400'
            : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
        )}
      >
        <FiRadio size={12} className={enabled ? 'animate-pulse' : ''} />
        {enabled ? 'Live updates on' : 'Live updates off'}
      </button>

      {enabled && (
        <div className="flex flex-1 items-center gap-2 overflow-x-auto scrollbar-thin text-xs text-slate-500 dark:text-slate-400">
          {events.length === 0 && <span>Watching for inventory changes&hellip;</span>}
          {events.slice(0, 3).map((event) => {
            const up = event.newValue > event.previousValue
            return (
              <span key={event.id} className="flex shrink-0 items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1 dark:bg-slate-800">
                {up ? <FiTrendingUp className="text-emerald-500" size={12} /> : <FiTrendingDown className="text-rose-500" size={12} />}
                <span className="max-w-[120px] truncate font-medium text-slate-700 dark:text-slate-300">{event.productTitle}</span>
                <span>
                  {event.field === 'price' ? formatCurrency(event.newValue) : `${event.newValue} in stock`}
                </span>
              </span>
            )
          })}
        </div>
      )}
    </div>
  )
}

export const LiveUpdatesPanel = memo(LiveUpdatesPanelBase)
