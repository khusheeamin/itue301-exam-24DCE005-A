import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout.jsx'
import { useAuth } from './context/AuthContext.jsx'
import Login from './pages/Login.jsx'
import BookAppointment from './pages/BookAppointment.jsx'
import MyAppointments from './pages/MyAppointments.jsx'

const DoctorPanel = lazy(() => import('./pages/DoctorPanel.jsx'))

function DoctorRoute({ children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/" replace />
  if (user.role !== 'doctor') return <Navigate to="/my-appointments" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout showSidebar={false} />}>
        <Route path="/" element={<Login />} />
      </Route>
      <Route element={<AppLayout />}>
        <Route path="/book" element={<BookAppointment />} />
        <Route path="/my-appointments" element={<MyAppointments />} />
        <Route
          path="/doctor"
          element={
            <DoctorRoute>
              <Suspense
                fallback={
                  <div className="mx-auto max-w-7xl">
                    <div className="card p-8 text-center text-sm font-medium text-muted">
                      Loading doctor tools…
                    </div>
                  </div>
                }
              >
                <DoctorPanel />
              </Suspense>
            </DoctorRoute>
          }
        />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
