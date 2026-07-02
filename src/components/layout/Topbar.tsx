import { memo, useState, useRef } from 'react'
import { FiMenu, FiSun, FiMoon, FiBell, FiSidebar } from 'react-icons/fi'
import { useTheme } from '@/context/ThemeContext'
import { useUiStore } from '@/store/uiStore'
import { useClickOutside } from '@/hooks/useClickOutside'
import { ProfileMenu } from './ProfileMenu'

interface TopbarProps {
  onOpenMobileSidebar: () => void
  pageTitle: string
}

function TopbarBase({ onOpenMobileSidebar, pageTitle }: TopbarProps) {
  const { theme, toggleTheme } = useTheme()
  const toggleSidebar = useUiStore((s) => s.toggleSidebar)
  const [notifOpen, setNotifOpen] = useState(false)
  const notifRef = useRef<HTMLDivElement>(null)
  useClickOutside(notifRef, () => setNotifOpen(false), notifOpen)

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b border-slate-200 bg-white/80 px-4 backdrop-blur-md sm:px-6 dark:border-slate-800 dark:bg-slate-900/80">
      <button
        onClick={onOpenMobileSidebar}
        className="rounded-md p-2 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
        aria-label="Open menu"
      >
        <FiMenu size={20} />
      </button>
      <button
        onClick={toggleSidebar}
        className="hidden rounded-md p-2 text-slate-600 hover:bg-slate-100 lg:block dark:text-slate-300 dark:hover:bg-slate-800"
        aria-label="Toggle sidebar"
      >
        <FiSidebar size={18} />
      </button>

      <h1 className="truncate text-base font-semibold text-slate-900 dark:text-slate-100">{pageTitle}</h1>

      <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
        <button
          onClick={toggleTheme}
          className="rounded-md p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
        </button>

        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen((v) => !v)}
            className="relative rounded-md p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Notifications"
          >
            <FiBell size={18} />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-indigo-500 ring-2 ring-white dark:ring-slate-900" />
          </button>
          {notifOpen && (
            <div className="absolute right-0 z-20 mt-2 w-72 rounded-xl bg-white p-3 shadow-lg ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
              <p className="mb-1 text-sm font-semibold text-slate-900 dark:text-slate-100">Notifications</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Enable Real-Time Updates on the Products page to see live inventory alerts here.
              </p>
            </div>
          )}
        </div>

        <div className="mx-1 hidden h-6 w-px bg-slate-200 sm:block dark:bg-slate-800" />
        <ProfileMenu />
      </div>
    </header>
  )
}

export const Topbar = memo(TopbarBase)
