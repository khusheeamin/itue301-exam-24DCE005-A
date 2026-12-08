import { Link } from 'react-router-dom'
import { CheckCircle2, Loader2 } from 'lucide-react'
import DatePicker from './DatePicker'
import TimeSlotSelector from './TimeSlotSelector'
import VisitTypeSelector from './VisitTypeSelector'
import { SERVICE_FEE, VISIT_TYPES } from '../data/sampleData'
import { formatCurrency, formatDate, formatTime, isSunday } from '../lib/date'

export default function BookingPanel({
  doctor,
  date,
  onDateChange,
  slots,
  time,
  onTimeChange,
  visitType,
  onVisitTypeChange,
  onSubmit,
  submitting,
  confirmation,
  error,
}) {
  if (!doctor) {
    return (
      <div className="card p-6 text-center text-sm text-muted">Select an available doctor to see dates and time slots.</div>
    )
  }

  const fees = doctor.fees || { 'in-person': doctor.inPersonFee ?? 100, video: doctor.videoFee ?? 75 }
  const consultationFee = fees[visitType] ?? 0
  const total = consultationFee + SERVICE_FEE
  const confirmationNo = confirmation?.appointmentNo || confirmation?.number
  const confirmationTime = confirmation?.timeSlot || confirmation?.time

  return (
    <div className="card flex flex-col gap-6 p-5">
      <div className="flex items-center gap-3 border-b border-line pb-5">
        <img src={doctor.image || '/placeholder.svg'} alt="" className="size-12 rounded-xl bg-canvas object-cover" />
        <div>
          <p className="text-xs text-muted">Booking with</p>
          <h2 className="text-base font-bold">{doctor.name}</h2>
          <p className="text-sm text-brand-dark">{doctor.specialization}</p>
        </div>
      </div>

      <DatePicker value={date} onChange={onDateChange} isDateDisabled={isSunday} />
      <TimeSlotSelector slots={slots} value={time} onChange={onTimeChange} />
      <VisitTypeSelector value={visitType} onChange={onVisitTypeChange} fees={fees} />

      <div className="flex flex-col gap-2.5 rounded-xl bg-canvas p-4 text-sm" aria-live="polite">
        <div className="flex justify-between text-muted">
          <span>{VISIT_TYPES[visitType]} consultation</span>
          <span className="text-navy">{formatCurrency(consultationFee)}</span>
        </div>
        <div className="flex justify-between text-muted">
          <span>Booking service fee</span>
          <span className="text-navy">{formatCurrency(SERVICE_FEE)}</span>
        </div>
        <div className="flex items-end justify-between border-t border-line pt-2.5">
          <span className="font-semibold">Total payable</span>
          <span className="font-display text-2xl font-extrabold text-navy">{formatCurrency(total)}</span>
        </div>
      </div>

      {error && (
        <p role="alert" className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-700">
          {error}
        </p>
      )}

      {confirmation ? (
        <div role="status" className="flex flex-col gap-3 rounded-xl border border-brand/30 bg-brand-soft p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-brand-dark">
            <CheckCircle2 className="size-5" aria-hidden="true" />
            Appointment #{confirmationNo} booked
          </p>
          <p className="text-sm text-navy">
            {formatDate(confirmation.date)} at {formatTime(confirmationTime)} · {VISIT_TYPES[confirmation.visitType]}
          </p>
          <Link to="/my-appointments" className="text-sm font-semibold text-brand-dark hover:underline">
            View in My Appointments
          </Link>
        </div>
      ) : (
        <button
          type="button"
          className="btn-primary h-12"
          disabled={!time || submitting}
          onClick={() => onSubmit(total)}
        >
          {submitting && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
          {time ? `Book appointment · ${formatCurrency(total)}` : 'Select a time slot'}
        </button>
      )}
    </div>
  )
}
