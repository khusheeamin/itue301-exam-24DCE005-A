import { cn } from '../lib/date'

export default function AvailabilityToggle({ available, onChange }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-2.5">
      <span id="availability-label" className="flex flex-col leading-tight">
        <span className="text-sm font-semibold">{available ? 'Available' : 'Unavailable'}</span>
        <span className="text-xs text-muted">{available ? 'Accepting new bookings' : 'Hidden from booking'}</span>
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={available}
        aria-labelledby="availability-label"
        onClick={() => onChange(!available)}
        className={cn('relative h-7 w-12 shrink-0 rounded-full transition', available ? 'bg-brand' : 'bg-line')}
      >
        <span
          className={cn(
            'absolute top-1 left-1 size-5 rounded-full bg-surface shadow-soft transition-transform',
            available && 'translate-x-5',
          )}
        />
      </button>
    </div>
  )
}
