import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { addDays, cn, fromKey, toKey, todayKey } from '../lib/date'

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

export default function DatePicker({ value, onChange, minDate = todayKey(), maxDays = 60, isDateDisabled, label = 'Appointment date' }) {
  const [view, setView] = useState(() => {
    const base = value ? fromKey(value) : new Date()
    return new Date(base.getFullYear(), base.getMonth(), 1)
  })

  const min = fromKey(minDate)
  const max = addDays(min, maxDays)
  const year = view.getFullYear()
  const month = view.getMonth()
  const leading = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells = [
    ...Array.from({ length: leading }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(year, month, i + 1)),
  ]
  const canGoBack = new Date(year, month, 0) >= min
  const canGoForward = new Date(year, month + 1, 1) <= max
  const today = todayKey()

  return (
    <fieldset className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <legend className="text-sm font-semibold text-navy">{label}</legend>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setView(new Date(year, month - 1, 1))}
            disabled={!canGoBack}
            className="flex size-8 items-center justify-center rounded-lg text-muted hover:bg-canvas hover:text-navy disabled:opacity-30"
            aria-label="Previous month"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          <span className="min-w-28 text-center text-sm font-semibold" aria-live="polite">
            {view.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </span>
          <button
            type="button"
            onClick={() => setView(new Date(year, month + 1, 1))}
            disabled={!canGoForward}
            className="flex size-8 items-center justify-center rounded-lg text-muted hover:bg-canvas hover:text-navy disabled:opacity-30"
            aria-label="Next month"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS.map((d) => (
          <span key={d} className="py-1 text-xs font-medium text-muted" aria-hidden="true">
            {d}
          </span>
        ))}
        {cells.map((date, i) => {
          if (!date) return <span key={`blank-${i}`} />
          const key = toKey(date)
          const disabled = date < min || date > max || isDateDisabled?.(key)
          const selected = key === value
          return (
            <button
              key={key}
              type="button"
              disabled={disabled}
              onClick={() => onChange(key)}
              aria-pressed={selected}
              aria-label={date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              className={cn(
                'relative flex aspect-square items-center justify-center rounded-xl text-sm font-medium transition',
                selected && 'bg-navy text-surface shadow-soft',
                !selected && !disabled && 'text-navy hover:bg-brand-soft hover:text-brand-dark',
                disabled && 'cursor-not-allowed text-muted/40',
              )}
            >
              {date.getDate()}
              {key === today && !selected && (
                <span className="absolute bottom-1 size-1 rounded-full bg-brand" aria-hidden="true" />
              )}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
