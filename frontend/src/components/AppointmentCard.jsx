import { useState } from 'react'
import { CalendarDays, Clock, MapPin, Video } from 'lucide-react'
import StatusBadge from './StatusBadge'
import { VISIT_TYPES } from '../data/sampleData'
import { formatCurrency, formatDate, formatTime } from '../lib/date'

export default function AppointmentCard({ appointment, doctor, onCancel }) {
  const [confirming, setConfirming] = useState(false)
  const [cancelling, setCancelling] = useState(false)

  const resolvedDoctor =
    doctor ?? (appointment.doctorId && typeof appointment.doctorId === 'object' ? appointment.doctorId : null)
  const appointmentId = appointment._id || appointment.id
  const appointmentNo = appointment.appointmentNo || appointment.number
  const timeValue = appointment.timeSlot || appointment.time
  const canCancel = appointment.status === 'booked'
  const VisitIcon = appointment.visitType === 'video' ? Video : MapPin

  async function handleConfirmCancel() {
    setCancelling(true)
    try {
      await onCancel?.(appointmentId)
      setConfirming(false)
    } finally {
      setCancelling(false)
    }
  }

  return (
    <article className="card flex flex-col gap-4 p-5">
      <header className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <img
            src={resolvedDoctor?.image || '/placeholder.svg'}
            alt=""
            className="size-12 rounded-xl bg-canvas object-cover"
            loading="lazy"
          />
          <div className="flex flex-col">
            <p className="font-mono text-xs font-medium text-muted">#{appointmentNo}</p>
            <h3 className="text-base font-bold text-navy">{resolvedDoctor?.name || 'Clinic Doctor'}</h3>
            <p className="text-sm text-brand-dark">{resolvedDoctor?.specialization || 'Specialist'}</p>
          </div>
        </div>
        <StatusBadge status={appointment.status} />
      </header>

      <dl className="grid grid-cols-2 gap-3 rounded-xl bg-canvas p-3.5 text-sm">
        <div className="flex flex-col gap-0.5">
          <dt className="flex items-center gap-1.5 text-xs text-muted">
            <CalendarDays className="size-3.5" aria-hidden="true" /> Date
          </dt>
          <dd className="font-semibold">{formatDate(appointment.date)}</dd>
        </div>
        <div className="flex flex-col gap-0.5">
          <dt className="flex items-center gap-1.5 text-xs text-muted">
            <Clock className="size-3.5" aria-hidden="true" /> Time
          </dt>
          <dd className="font-semibold">{formatTime(timeValue)}</dd>
        </div>
        <div className="flex flex-col gap-0.5">
          <dt className="flex items-center gap-1.5 text-xs text-muted">
            <VisitIcon className="size-3.5" aria-hidden="true" /> Visit type
          </dt>
          <dd className="font-semibold">{VISIT_TYPES[appointment.visitType] || appointment.visitType}</dd>
        </div>
        <div className="flex flex-col gap-0.5">
          <dt className="text-xs text-muted">Consultation fee</dt>
          <dd className="font-display font-bold">{formatCurrency(appointment.fee)}</dd>
        </div>
      </dl>

      {canCancel && (
        <footer className="flex items-center justify-end gap-2">
          {confirming ? (
            <>
              <span className="mr-auto text-sm text-muted">Cancel this appointment?</span>
              <button type="button" className="btn-secondary" disabled={cancelling} onClick={() => setConfirming(false)}>
                Keep
              </button>
              <button
                type="button"
                disabled={cancelling}
                className="inline-flex h-10 items-center rounded-xl bg-rose-600 px-4 text-sm font-semibold text-surface hover:bg-rose-700 disabled:opacity-50"
                onClick={handleConfirmCancel}
              >
                {cancelling ? 'Cancelling…' : 'Yes, cancel'}
              </button>
            </>
          ) : (
            <button
              type="button"
              className="btn-secondary text-rose-700 hover:bg-rose-50"
              onClick={() => setConfirming(true)}
            >
              Cancel appointment
            </button>
          )}
        </footer>
      )}
    </article>
  )
}
