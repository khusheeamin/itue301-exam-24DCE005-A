import { CalendarPlus, ClipboardList, LayoutDashboard, LogIn } from 'lucide-react'

export const NAV_ITEMS = [
  { to: '/', label: 'Login', icon: LogIn },
  { to: '/book', label: 'Book Appointment', icon: CalendarPlus },
  { to: '/my-appointments', label: 'My Appointments', icon: ClipboardList },
  { to: '/doctor', label: 'Doctor Panel', icon: LayoutDashboard },
]
