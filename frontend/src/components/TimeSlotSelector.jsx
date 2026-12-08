import { cn, formatTime } from '../lib/date'

const GROUPS = [
  { label: 'Morning', test: (h) => h < 12 },
  { label: 'Afternoon', test: (h) => h >= 12 && h < 17 },
  { label: 'Evening', test: (h) => h >= 17 },
]

export default function TimeSlotSelector({ slots, value, onChange }) {
  const availableCount = slots.filter((s) => s.available).length

  return (
    <fieldset className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <legend className="text-sm font-semibold text-navy">Available time slots</legend>
        <span className="text-xs text-muted">{availableCount} open</span>
      </div>

      {availableCount === 0 ? (
        <p className="rounded-xl bg-canvas p-4 text-center text-sm text-muted">
          No slots left on this day. Please pick another date.
        </p>
      ) : (
        GROUPS.map((group) => {
          const groupSlots = slots.filter((s) => group.test(Number(s.time.split(':')[0])))
          if (groupSlots.length === 0) return null
          return (
            <div key={group.label} className="flex flex-col gap-2">
              <p className="text-xs font-medium text-muted">{group.label}</p>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {groupSlots.map((slot) => {
                  const selected = slot.time === value
                  return (
                    <button
                      key={slot.time}
                      type="button"
                      disabled={!slot.available}
                      onClick={() => onChange(slot.time)}
                      aria-pressed={selected}
                      className={cn(
                        'h-10 rounded-xl border text-sm font-medium transition',
                        selected && 'border-brand bg-brand text-surface',
                        !selected && slot.available && 'border-line bg-surface text-navy hover:border-brand hover:text-brand-dark',
                        !slot.available && 'cursor-not-allowed border-transparent bg-canvas text-muted/50 line-through',
                      )}
                    >
                      {formatTime(slot.time)}
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })
      )}
    </fieldset>
  )
}
