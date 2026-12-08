import { Building2, Video } from 'lucide-react'
import { cn, formatCurrency } from '../lib/date'

const OPTIONS = [
  { value: 'in-person', label: 'In-person', hint: 'Visit the clinic', icon: Building2 },
  { value: 'video', label: 'Video', hint: 'Consult from home', icon: Video },
]

export default function VisitTypeSelector({ value, onChange, fees }) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-3 text-sm font-semibold text-navy">Visit type</legend>
      <div className="grid grid-cols-2 gap-2">
        {OPTIONS.map(({ value: option, label, hint, icon: Icon }) => {
          const selected = value === option
          return (
            <label
              key={option}
              className={cn(
                'flex cursor-pointer flex-col gap-2 rounded-xl border p-3 transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand/20',
                selected ? 'border-brand bg-brand-soft' : 'border-line bg-surface hover:border-brand/50',
              )}
            >
              <input
                type="radio"
                name="visitType"
                value={option}
                checked={selected}
                onChange={() => onChange(option)}
                className="sr-only"
              />
              <span className="flex items-center justify-between">
                <Icon className={cn('size-5', selected ? 'text-brand-dark' : 'text-muted')} aria-hidden="true" />
                {fees && <span className="font-display text-sm font-bold">{formatCurrency(fees[option])}</span>}
              </span>
              <span className="flex flex-col">
                <span className="text-sm font-semibold text-navy">{label}</span>
                <span className="text-xs text-muted">{hint}</span>
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
