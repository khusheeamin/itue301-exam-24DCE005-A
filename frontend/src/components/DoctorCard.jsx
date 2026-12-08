import { Check, MapPin, Star } from 'lucide-react'
import StatusBadge from './StatusBadge'
import { cn, formatCurrency } from '../lib/date'

export default function DoctorCard({ doctor, selected = false, onSelect }) {
  const isAvailable = doctor.isAvailable ?? doctor.available ?? false
  const disabled = !isAvailable
  const fees = doctor.fees || { 'in-person': doctor.inPersonFee ?? 100, video: doctor.videoFee ?? 75 }

  return (
    <button
      type="button"
      onClick={() => onSelect?.(doctor)}
      disabled={disabled}
      aria-pressed={selected}
      className={cn(
        'group relative flex w-full flex-col gap-4 rounded-2xl border bg-surface p-4 text-left shadow-soft transition',
        selected ? 'border-brand ring-4 ring-brand/15' : 'border-line hover:-translate-y-0.5 hover:shadow-lift',
        disabled && 'cursor-not-allowed opacity-60 hover:translate-y-0 hover:shadow-soft',
      )}
    >
      {selected && (
        <span className="absolute top-3 right-3 flex size-6 items-center justify-center rounded-full bg-brand text-surface">
          <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
        </span>
      )}

      <div className="flex items-start gap-3.5">
        <img
          src={doctor.image || '/placeholder.svg'}
          alt={`Portrait of ${doctor.name}`}
          className="size-16 shrink-0 rounded-2xl bg-canvas object-cover"
          loading="lazy"
        />
        <div className="flex min-w-0 flex-col gap-1">
          <h3 className="truncate pr-6 text-base font-bold text-navy">{doctor.name}</h3>
          <p className="text-sm font-medium text-brand-dark">{doctor.specialization}</p>
          <div className="flex items-center gap-1 text-xs text-muted">
            <Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
            <span className="font-semibold text-navy">{doctor.rating ?? 4.8}</span>
            <span>({doctor.reviews ?? 120} reviews)</span>
            <span aria-hidden="true">·</span>
            <span>{doctor.experience ?? 8} yrs exp.</span>
          </div>
        </div>
      </div>

      <p className="flex items-center gap-1.5 text-xs text-muted">
        <MapPin className="size-3.5" aria-hidden="true" />
        {doctor.clinic || 'MediSlot Main Clinic'}
      </p>

      <div className="flex items-end justify-between gap-3 border-t border-line pt-3">
        <dl className="flex gap-5">
          <div>
            <dt className="text-xs text-muted">In-person</dt>
            <dd className="font-display text-base font-bold text-navy">{formatCurrency(fees['in-person'])}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Video</dt>
            <dd className="font-display text-base font-bold text-navy">{formatCurrency(fees.video)}</dd>
          </div>
        </dl>
        <StatusBadge status={isAvailable ? 'Available' : 'Unavailable'} />
      </div>
    </button>
  )
}
