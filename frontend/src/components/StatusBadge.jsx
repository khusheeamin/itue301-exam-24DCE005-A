import { cn } from '../lib/date'

const STYLES = {
  booked: 'bg-amber-50 text-amber-700',
  'checked-in': 'bg-sky-50 text-sky-700',
  'in-consultation': 'bg-brand-soft text-brand-dark',
  completed: 'bg-navy-soft text-navy',
  cancelled: 'bg-rose-50 text-rose-700',
  Available: 'bg-brand-soft text-brand-dark',
  Unavailable: 'bg-canvas text-muted',
}

const DOTS = {
  booked: 'bg-amber-500',
  'checked-in': 'bg-sky-500',
  'in-consultation': 'bg-brand',
  completed: 'bg-navy',
  cancelled: 'bg-rose-500',
  Available: 'bg-brand',
  Unavailable: 'bg-muted',
}

export default function StatusBadge({ status, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold capitalize',
        STYLES[status] ?? STYLES.booked,
        className,
      )}
    >
      <span className={cn('size-1.5 rounded-full', DOTS[status] ?? DOTS.booked)} aria-hidden="true" />
      {status}
    </span>
  )
}
