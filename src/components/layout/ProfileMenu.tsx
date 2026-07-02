import { memo, useRef, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiChevronDown, FiLogOut, FiUser } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { useAuthStore } from '@/store/authStore'
import { useClickOutside } from '@/hooks/useClickOutside'
import { Badge } from '@/components/ui/Badge'

function ProfileMenuBase() {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useClickOutside(ref, () => setOpen(false), open)

  const handleLogout = useCallback(() => {
    logout()
    toast.success('Logged out successfully')
    navigate('/login')
  }, [logout, navigate])

  if (!user) return null

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 hover:bg-slate-100 dark:hover:bg-slate-800"
        aria-haspopup="true"
        aria-expanded={open}
      >
        <img src={user.avatar} alt="" className="h-8 w-8 rounded-full" />
        <span className="hidden text-sm font-medium text-slate-700 sm:block dark:text-slate-200">
          {user.name}
        </span>
        <FiChevronDown size={16} className="hidden text-slate-400 sm:block" />
      </button>

      {open && (
        <div className="absolute right-0 z-20 mt-2 w-56 origin-top-right rounded-xl bg-white p-1.5 shadow-lg ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800 animate-in fade-in zoom-in-95 duration-100">
          <div className="px-3 py-2">
            <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">{user.name}</p>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
            <Badge tone={user.role === 'admin' ? 'info' : 'neutral'} className="mt-2">
              <FiUser size={10} /> {user.role === 'admin' ? 'Administrator' : 'Standard User'}
            </Badge>
          </div>
          <div className="my-1 h-px bg-slate-100 dark:bg-slate-800" />
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
          >
            <FiLogOut size={16} /> Sign out
          </button>
        </div>
      )}
    </div>
  )
}

export const ProfileMenu = memo(ProfileMenuBase)
