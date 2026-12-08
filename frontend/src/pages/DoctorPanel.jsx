import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { CalendarClock, ClipboardCheck, Stethoscope } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import AvailabilityToggle from '../components/AvailabilityToggle'
import StatusBadge from '../components/StatusBadge'
import { api } from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function DoctorPanel() {
  const { user, token } = useAuth()
  const [doctors, setDoctors] = useState([])
  const [selectedDoctorId, setSelectedDoctorId] = useState('')
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    if (!user || user.role !== 'doctor') return
    let active = true
    api
      .getDoctors()
      .then((list) => {
        if (!active) return
        setDoctors(list)
        if (list.length > 0) setSelectedDoctorId(list[0]._id || list[0].id)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [user])

  if (!user) {
    return <Navigate to="/" replace />
  }

  if (user.role !== 'doctor') {
    return <Navigate to="/my-appointments" replace />
  }

  const selectedDoctor = doctors.find((d) => (d._id || d.id) === selectedDoctorId) || doctors[0]

  async function handleAvailabilityChange(nextAvailable) {
    if (!selectedDoctor) return
    const id = selectedDoctor._id || selectedDoctor.id
    try {
      const updated = await api.updateDoctorAvailability(id, nextAvailable, token)
      setDoctors((prev) => prev.map((d) => ((d._id || d.id) === id ? updated : d)))
      setStatusMessage(`Availability updated to ${updated.isAvailable ? 'Available' : 'Unavailable'}.`)
    } catch (err) {
      setStatusMessage(err.message || 'Unable to update availability.')
    }
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6">
      <PageHeader
        eyebrow="Doctor dashboard"
        title="Doctor Panel"
        description={`Welcome, ${user.name}. Manage clinic availability and patient consultation status progression.`}
        actions={
          selectedDoctor ? (
            <AvailabilityToggle
              available={Boolean(selectedDoctor.isAvailable ?? selectedDoctor.available)}
              onChange={handleAvailabilityChange}
            />
          ) : null
        }
      />

      {statusMessage && (
        <p role="status" className="rounded-xl border border-brand/30 bg-brand-soft px-4 py-3 text-sm font-medium text-brand-dark">
          {statusMessage}
        </p>
      )}

      {doctors.length > 0 && (
        <div className="card flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand-dark">
              <Stethoscope className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base font-bold text-navy">Clinic Profile Availability</h2>
              <p className="text-xs text-muted">Select a doctor profile to update availability and invalidate the cached list.</p>
            </div>
          </div>
          <select
            aria-label="Select doctor profile"
            value={selectedDoctorId}
            onChange={(e) => setSelectedDoctorId(e.target.value)}
            className="field h-10 sm:w-64"
          >
            {doctors.map((d) => (
              <option key={d._id || d.id} value={d._id || d.id}>
                {d.name} ({d.specialization})
              </option>
            ))}
          </select>
        </div>
      )}

      <section aria-labelledby="status-updates-heading" className="card flex flex-col gap-4 p-6">
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-navy-soft text-navy">
            <ClipboardCheck className="size-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-1">
            <h2 id="status-updates-heading" className="text-lg font-bold text-navy">
              Appointment Status Updates
            </h2>
            <p className="text-sm text-muted">
              Consultation status workflow placeholder — appointments progress sequentially through each clinical stage via{' '}
              <code className="rounded bg-canvas px-1.5 py-0.5 font-mono text-xs text-navy">
                PATCH /api/v1/appointments/:id/status
              </code>
              .
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 rounded-xl bg-canvas p-4">
          <CalendarClock className="mr-1 size-4 text-muted" aria-hidden="true" />
          <StatusBadge status="booked" />
          <span className="text-xs text-muted">→</span>
          <StatusBadge status="checked-in" />
          <span className="text-xs text-muted">→</span>
          <StatusBadge status="in-consultation" />
          <span className="text-xs text-muted">→</span>
          <StatusBadge status="completed" />
        </div>
      </section>
    </div>
  )
}
