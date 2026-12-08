import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { api } from '../services/api'
import { appointments as sampleAppointments, doctors as sampleDoctors } from '../data/sampleData'

const AppointmentsContext = createContext(null)

export function AppointmentsProvider({ children }) {
  const [doctors, setDoctors] = useState(sampleDoctors)
  const [appointments, setAppointments] = useState(sampleAppointments)

  const bookAppointment = useCallback(async (payload) => {
    const created = await api.createAppointment(payload)
    setAppointments((prev) => [created, ...prev])
    return created
  }, [])

  const updateStatus = useCallback(async (id, status) => {
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)))
    await api.updateAppointmentStatus(id, status)
  }, [])

  const cancelAppointment = useCallback((id) => updateStatus(id, 'Cancelled'), [updateStatus])

  const setDoctorAvailability = useCallback(async (doctorId, available) => {
    setDoctors((prev) => prev.map((d) => (d.id === doctorId ? { ...d, available } : d)))
    await api.updateDoctorAvailability(doctorId, available)
  }, [])

  const getDoctor = useCallback((id) => doctors.find((d) => d.id === id), [doctors])

  const value = useMemo(
    () => ({ doctors, appointments, getDoctor, bookAppointment, updateStatus, cancelAppointment, setDoctorAvailability }),
    [doctors, appointments, getDoctor, bookAppointment, updateStatus, cancelAppointment, setDoctorAvailability],
  )

  return <AppointmentsContext.Provider value={value}>{children}</AppointmentsContext.Provider>
}

export function useAppointments() {
  const context = useContext(AppointmentsContext)
  if (!context) throw new Error('useAppointments must be used within AppointmentsProvider')
  return context
}
