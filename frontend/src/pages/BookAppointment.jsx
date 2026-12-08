import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Loader2, Search } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import DoctorCard from '../components/DoctorCard'
import BookingPanel from '../components/BookingPanel'
import { api } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { getSlotsForDoctor } from '../lib/slots'
import { cn, firstBookableKey } from '../lib/date'

export default function BookAppointment() {
  const navigate = useNavigate()
  const { token, logout } = useAuth()
  const [doctors, setDoctors] = useState([])
  const [loadingDoctors, setLoadingDoctors] = useState(true)
  const [doctorsError, setDoctorsError] = useState('')
  const [specialty, setSpecialty] = useState('All')
  const [query, setQuery] = useState('')
  const [doctorId, setDoctorId] = useState(null)
  const [date, setDate] = useState(firstBookableKey)
  const [time, setTime] = useState(null)
  const [visitType, setVisitType] = useState('in-person')
  const [submitting, setSubmitting] = useState(false)
  const [bookingError, setBookingError] = useState('')
  const [confirmation, setConfirmation] = useState(null)

  useEffect(() => {
    let active = true
    async function loadDoctors() {
      setLoadingDoctors(true)
      setDoctorsError('')
      try {
        const list = await api.getDoctors()
        if (!active) return
        setDoctors(list)
        const firstAvailable = list.find((d) => d.isAvailable ?? d.available)
        if (firstAvailable) {
          setDoctorId(firstAvailable._id || firstAvailable.id)
        }
      } catch (err) {
        if (!active) return
        setDoctorsError(err.message || 'Unable to load doctors. Please try again.')
      } finally {
        if (active) setLoadingDoctors(false)
      }
    }
    loadDoctors()
    return () => {
      active = false
    }
  }, [])

  const specialties = useMemo(() => ['All', ...new Set(doctors.map((d) => d.specialization))], [doctors])
  const filteredDoctors = doctors.filter(
    (d) =>
      (specialty === 'All' || d.specialization === specialty) &&
      `${d.name} ${d.specialization}`.toLowerCase().includes(query.trim().toLowerCase()),
  )
  const doctor =
    doctors.find((d) => (d._id || d.id) === doctorId && (d.isAvailable ?? d.available)) ?? null
  const slots = doctor ? getSlotsForDoctor(doctor._id || doctor.id, date) : []

  function resetSelection() {
    setTime(null)
    setConfirmation(null)
    setBookingError('')
  }

  async function handleBook() {
    if (!token) {
      navigate('/', { replace: true })
      return
    }
    setSubmitting(true)
    setBookingError('')
    try {
      const created = await api.createAppointment(
        {
          doctorId: doctor._id || doctor.id,
          date,
          timeSlot: time,
          visitType,
          reason: 'General consultation',
        },
        token,
      )
      setConfirmation(created)
      setTime(null)
    } catch (err) {
      if (err.status === 401) {
        logout()
        navigate('/', { replace: true })
        return
      }
      setBookingError(err.message || 'Unable to book appointment. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6">
      <PageHeader
        eyebrow="New appointment"
        title="Book a consultation"
        description="Choose a specialist, pick a date and time that suits you, and decide whether to visit in person or by video."
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_400px]">
        <section aria-labelledby="doctors-heading" className="flex flex-col gap-4">
          <h2 id="doctors-heading" className="sr-only">
            Doctors
          </h2>
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by specialization">
              {specialties.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSpecialty(s)}
                  aria-pressed={specialty === s}
                  className={cn(
                    'h-9 rounded-full px-4 text-sm font-medium transition',
                    specialty === s ? 'bg-navy text-surface' : 'border border-line bg-surface text-muted hover:text-navy',
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="relative md:w-64">
              <label htmlFor="doctor-search" className="sr-only">
                Search doctors
              </label>
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input
                id="doctor-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search doctors"
                className="field h-10 pl-10"
              />
            </div>
          </div>

          {loadingDoctors ? (
            <div className="card flex items-center justify-center gap-2 p-10 text-sm text-muted">
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Loading doctors…
            </div>
          ) : doctorsError ? (
            <p role="alert" className="card p-8 text-center text-sm text-rose-700">
              {doctorsError}
            </p>
          ) : filteredDoctors.length === 0 ? (
            <p className="card p-8 text-center text-sm text-muted">No doctors match your search.</p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredDoctors.map((d) => {
                const id = d._id || d.id
                return (
                  <DoctorCard
                    key={id}
                    doctor={d}
                    selected={id === (doctor?._id || doctor?.id)}
                    onSelect={(selected) => {
                      setDoctorId(selected._id || selected.id)
                      resetSelection()
                    }}
                  />
                )
              })}
            </div>
          )}
        </section>

        <aside aria-label="Booking details" className="xl:sticky xl:top-24 xl:self-start">
          <BookingPanel
            doctor={doctor}
            date={date}
            onDateChange={(key) => {
              setDate(key)
              resetSelection()
            }}
            slots={slots}
            time={time}
            onTimeChange={(t) => {
              setTime(t)
              setConfirmation(null)
              setBookingError('')
            }}
            visitType={visitType}
            onVisitTypeChange={(v) => {
              setVisitType(v)
              setConfirmation(null)
              setBookingError('')
            }}
            onSubmit={handleBook}
            submitting={submitting}
            confirmation={confirmation}
            error={bookingError}
          />
        </aside>
      </div>
    </div>
  )
}
