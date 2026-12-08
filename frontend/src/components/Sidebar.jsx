import { NavLink, useNavigate } from 'react-router-dom'
import { CalendarClock, LogOut, X } from 'lucide-react'
import { NAV_ITEMS } from '../data/navigation'
import { useAuth } from '../context/AuthContext'
import { cn } from '../lib/date'

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleSignOut() {
    logout()
    onClose?.()
    navigate('/', { replace: true })
  }

  return (
    <>
      <div
        className={cn('fixed inset-0 z-40 bg-navy/40 transition-opacity lg:hidden', open ? 'opacity-100' : 'pointer-events-none opacity-0')}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-72 flex-col gap-6 border-r border-line bg-surface p-4 transition-transform lg:sticky lg:top-16 lg:z-auto lg:h-[calc(100vh-4rem)] lg:w-64 lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
        aria-label="Sidebar"
      >
        <div className="flex items-center justify-between lg:hidden">
          <span className="font-display font-bold">Menu</span>
          <button
            type="button"
            onClick={onClose}
            className="flex size-9 items-center justify-center rounded-xl hover:bg-canvas"
            aria-label="Close navigation menu"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Sidebar navigation">
          <p className="px-3 pb-2 text-xs font-semibold tracking-wider text-muted uppercase">Navigation</p>
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition',
                      isActive ? 'bg-brand-soft text-brand-dark' : 'text-muted hover:bg-canvas hover:text-navy',
                    )
                  }
                >
                  <Icon className="size-5" aria-hidden="true" />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto flex flex-col gap-3">
          <div className="rounded-2xl bg-navy p-4 text-surface">
            <p className="text-xs font-medium tracking-wide text-surface/60 uppercase">Clinic Hours</p>
            <p className="mt-2 font-display text-sm font-bold">{user ? `Signed in as ${user.name}` : 'MediSlot Clinic'}</p>
            <div className="mt-3 flex items-center gap-2 rounded-xl bg-surface/10 px-3 py-2 text-xs">
              <CalendarClock className="size-4 text-brand" aria-hidden="true" />
              <span>Mon–Sat · 09:00 AM – 06:30 PM</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-muted hover:bg-canvas hover:text-navy"
          >
            <LogOut className="size-5" aria-hidden="true" />
            Sign out
          </button>
        </div>
      </aside>
    </>
  )
}
