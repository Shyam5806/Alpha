import { memo } from 'react'
import { NavLink } from 'react-router-dom'
import clsx from 'clsx'
import { FiGrid, FiBox, FiBarChart2, FiX, FiZap } from 'react-icons/fi'
import { useAuthStore } from '@/store/authStore'
import { useUiStore } from '@/store/uiStore'

interface NavItem {
  to: string
  label: string
  icon: typeof FiGrid
  adminOnly?: boolean
}

const NAV_ITEMS: NavItem[] = [
  { to: '/dashboard', label: 'Overview', icon: FiGrid, adminOnly: true },
  { to: '/dashboard/analytics', label: 'Analytics', icon: FiBarChart2, adminOnly: true },
  { to: '/products', label: 'Products', icon: FiBox },
]

interface SidebarProps {
  mobileOpen: boolean
  onCloseMobile: () => void
}

function SidebarBase({ mobileOpen, onCloseMobile }: SidebarProps) {
  const role = useAuthStore((s) => s.user?.role)
  const collapsed = useUiStore((s) => s.sidebarCollapsed)

  const items = NAV_ITEMS.filter((item) => !item.adminOnly || role === 'admin')

  const content = (
    <div className="flex h-full flex-col">
      <div className={clsx('flex h-16 items-center gap-2 px-4', collapsed && 'justify-center px-0')}>
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
          <FiZap size={18} />
        </div>
        {!collapsed && <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">Alpha</span>}
        <button
          onClick={onCloseMobile}
          className="ml-auto rounded-md p-1 text-slate-500 hover:bg-slate-100 lg:hidden dark:hover:bg-slate-800"
          aria-label="Close menu"
        >
          <FiX size={20} />
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/dashboard'}
            onClick={onCloseMobile}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                collapsed && 'justify-center px-2',
                isActive
                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
              )
            }
            title={collapsed ? label : undefined}
          >
            <Icon size={18} className="shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {!collapsed && (
        <div className="border-t border-slate-200 p-4 text-xs text-slate-400 dark:border-slate-800">
          Alpha Admin Suite v1.0
        </div>
      )}
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={clsx(
          'hidden shrink-0 border-r border-slate-200 bg-white transition-all duration-200 lg:block dark:border-slate-800 dark:bg-slate-900',
          collapsed ? 'w-[72px]' : 'w-64'
        )}
      >
        {content}
      </aside>

      {/* Mobile drawer */}
      <div
        className={clsx(
          'fixed inset-0 z-40 lg:hidden',
          mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'
        )}
      >
        <div
          className={clsx(
            'absolute inset-0 bg-slate-900/50 transition-opacity duration-200',
            mobileOpen ? 'opacity-100' : 'opacity-0'
          )}
          onClick={onCloseMobile}
        />
        <aside
          className={clsx(
            'absolute inset-y-0 left-0 w-64 bg-white shadow-xl transition-transform duration-200 dark:bg-slate-900',
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          {content}
        </aside>
      </div>
    </>
  )
}

export const Sidebar = memo(SidebarBase)
