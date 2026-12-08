import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CalendarPlus, Loader2 } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import AppointmentCard from '../components/AppointmentCard'
import { api } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { APPOINTMENT_STATUSES, VISIT_TYPES } from '../data/sampleData'
import { cn } from '../lib/date'

export default function MyAppointments() {
  const navigate = useNavigate()
  const { token, logout } = useAuth()
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionError, setActionError] = useState('')
  const [status, setStatus] = useState('All')
  const [visitType, setVisitType] = useState('All')

  useEffect(() => {
    if (!token) {
      logout()
      navigate('/', { replace: true })
      return
    }

    let active = true
    async function fetchMyAppointments() {
      setLoading(true)
      setError('')
      try {
        const list = await api.getMyAppointments(token)
        if (!active) return
        setAppointments(list)
      } catch (err) {
        if (!active) return
        if (err.status === 401) {
          logout()
          navigate('/', { replace: true })
          return
        }
        setError('Unable to load your appointments. Please try again.')
      } finally {
        if (active) setLoading(false)
      }
    }

    fetchMyAppointments()
    return () => {
      active = false
    }
  }, [token, logout, navigate])

  async function handleCancel(appointmentId) {
    setActionError('')
    try {
      const updated = await api.cancelAppointment(appointmentId, token)
      setAppointments((prev) =>
        prev.map((a) => ((a._id || a.id) === (updated._id || updated.id || appointmentId) ? updated : a)),
      )
    } catch (err) {
      if (err.status === 401) {
        logout()
        navigate('/', { replace: true })
        return
      }
      setActionError(err.message || 'Unable to cancel appointment. Please try again.')
    }
  }

  const counts = Object.fromEntries(
    ['All', ...APPOINTMENT_STATUSES].map((s) => [
      s,
      s === 'All' ? appointments.length : appointments.filter((a) => a.status === s).length,
    ]),
  )

  const visible = appointments.filter(
    (a) => (status === 'All' || a.status === status) && (visitType === 'All' || a.visitType === visitType),
  )

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6">
      <PageHeader
        eyebrow="Your schedule"
        title="My appointments"
        description="Track upcoming visits, review past consultations and cancel bookings you no longer need."
        actions={
          <Link to="/book" className="btn-primary">
            <CalendarPlus className="size-4" aria-hidden="true" />
            New booking
          </Link>
        }
      />

      <div className="card flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by status">
          {['All', ...APPOINTMENT_STATUSES].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(s)}
              aria-pressed={status === s}
              className={cn(
                'flex h-9 items-center gap-2 rounded-full px-4 text-sm font-medium capitalize transition',
                status === s ? 'bg-navy text-surface' : 'bg-canvas text-muted hover:text-navy',
              )}
            >
              {s}
              <span
                className={cn(
                  'rounded-full px-1.5 text-xs',
                  status === s ? 'bg-surface/20 text-surface' : 'bg-surface text-muted',
                )}
              >
                {counts[s]}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="visit-filter" className="text-sm font-medium text-muted">
            Visit type
          </label>
          <select
            id="visit-filter"
            value={visitType}
            onChange={(e) => setVisitType(e.target.value)}
            className="field h-10 w-40"
          >
            <option value="All">All</option>
            {Object.entries(VISIT_TYPES).map(([value, label]) => (
              <option key={value} value={value}>
                {value} ({label})
              </option>
            ))}
          </select>
        </div>
      </div>

      {actionError && (
        <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
          {actionError}
        </p>
      )}

      {loading ? (
        <div className="card flex items-center justify-center gap-2.5 p-12 text-sm text-muted">
          <Loader2 className="size-5 animate-spin text-brand" aria-hidden="true" />
          Loading your appointments…
        </div>
      ) : error ? (
        <div role="alert" className="card flex flex-col items-center gap-2 p-10 text-center">
          <p className="font-display text-lg font-bold text-rose-700">{error}</p>
        </div>
      ) : visible.length === 0 ? (
        <div className="card flex flex-col items-center gap-3 p-10 text-center">
          <p className="font-display text-lg font-bold">No appointments found</p>
          <p className="text-sm text-muted">Try a different filter, or book a new consultation.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {visible.map((a) => (
            <AppointmentCard
              key={a._id || a.id}
              appointment={a}
              doctor={typeof a.doctorId === 'object' ? a.doctorId : null}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}
    </div>
  )
}
