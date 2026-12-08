import { NavLink } from 'react-router-dom'
import { Bell, Menu } from 'lucide-react'
import Logo from './Logo'
import { NAV_ITEMS } from '../data/navigation'
import { useAuth } from '../context/AuthContext'
import { cn } from '../lib/date'

export default function Navbar({ onMenuClick, showMenuButton = true }) {
  const { user } = useAuth()
  const displayName = user?.name || 'Guest User'
  const displayRole = user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'Not signed in'
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/90 backdrop-blur">
      <div className="flex h-16 items-center justify-between gap-4 px-4 lg:px-6">
        <div className="flex items-center gap-2">
          {showMenuButton && (
            <button
              type="button"
              onClick={onMenuClick}
              className="flex size-10 items-center justify-center rounded-xl text-navy hover:bg-canvas lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          )}
          <Logo />
        </div>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1 rounded-2xl bg-canvas p-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'block rounded-xl px-3.5 py-2 text-sm font-medium transition',
                      isActive ? 'bg-surface text-navy shadow-soft' : 'text-muted hover:text-navy',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="relative flex size-10 items-center justify-center rounded-xl text-muted hover:bg-canvas hover:text-navy"
            aria-label="Notifications"
          >
            <Bell className="size-5" aria-hidden="true" />
            <span className="absolute top-2.5 right-2.5 size-2 rounded-full bg-brand ring-2 ring-surface" />
          </button>
          <div className="flex items-center gap-2.5 rounded-xl py-1 pr-1 pl-1 sm:pr-3">
            <span className="flex size-9 items-center justify-center rounded-full bg-navy-soft text-sm font-semibold text-navy">
              {initials}
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="text-sm font-semibold">{displayName}</span>
              <span className="text-xs text-muted">{displayRole}</span>
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}
