import { memo, type HTMLAttributes, type ReactNode } from 'react'
import clsx from 'clsx'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

function CardBase({ children, className, ...props }: CardProps) {
  return (
    <div
      className={clsx(
        'rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-900 dark:ring-slate-800',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export const Card = memo(CardBase)
