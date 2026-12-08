import { BASE_SLOTS } from '../data/sampleData'
import { toKey } from './date'

export function getSlotsForDoctor(doctorId, dateKey, appointments = []) {
  const booked = new Set(
    appointments
      .filter((a) => {
        const aDocId = typeof a.doctorId === 'object' ? a.doctorId?._id || a.doctorId?.id : a.doctorId
        const aDate = String(a.date || '').slice(0, 10)
        return aDocId === doctorId && aDate === dateKey && a.status !== 'cancelled' && a.status !== 'Cancelled'
      })
      .map((a) => a.timeSlot || a.time),
  )

  const now = new Date()
  const isToday = dateKey === toKey(now)
  const minutesNow = now.getHours() * 60 + now.getMinutes()

  return BASE_SLOTS.map((time) => {
    const [h, m] = time.split(':').map(Number)
    const isPast = isToday && h * 60 + m <= minutesNow
    return { time, available: !booked.has(time) && !isPast }
  })
}
