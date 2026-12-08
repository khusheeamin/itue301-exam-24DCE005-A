import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CalendarCheck, Eye, EyeOff, Loader2, Lock, Mail, User, Video } from 'lucide-react'
import { api } from '../services/api'
import { useAuth } from '../context/AuthContext'

const HIGHLIGHTS = [
  { icon: CalendarCheck, text: 'Real-time slot availability' },
  { icon: Video, text: 'In-person or video consultations' },
]

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const isRegister = mode === 'register'

  async function handleSubmit(event) {
    event.preventDefault()
    if (isRegister && name.trim().length < 2) return setError('Please enter your full name.')
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Please enter a valid email address.')
    if (password.length < 6) return setError('Password must be at least 6 characters.')

    setError('')
    setSubmitting(true)
    try {
      const result = isRegister
        ? await api.register({ name: name.trim(), email: email.trim(), password })
        : await api.login({ email: email.trim(), password })

      login({ token: result.token, user: result.user })
      navigate(result.user?.role === 'doctor' ? '/doctor' : '/book', { replace: true })
    } catch (err) {
      setError(err.message || 'Authentication failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-line bg-surface shadow-lift lg:min-h-[640px] lg:grid-cols-2">
      <section className="flex flex-col justify-center gap-8 p-6 sm:p-10 lg:p-14">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-semibold text-brand-dark">{isRegister ? 'Create account' : 'Welcome back'}</p>
          <h1 className="text-3xl font-extrabold tracking-tight text-balance md:text-4xl">
            {isRegister ? 'Join MediSlot' : 'Sign in to MediSlot'}
          </h1>
          <p className="text-sm leading-relaxed text-muted">
            Book, manage and attend your consultations from one secure place.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
          {isRegister && (
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-semibold">
                Full name
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="field pl-10"
                  placeholder="Sarah Mitchell"
                />
              </div>
            </div>
          )}

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm font-semibold">
              Email address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="field pl-10"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="text-sm font-semibold">
                Password
              </label>
              {!isRegister && (
                <span className="text-xs font-medium text-muted">Minimum 6 characters</span>
              )}
            </div>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="field px-10"
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted hover:text-navy"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
              </button>
            </div>
          </div>

          {!isRegister && (
            <label className="flex cursor-pointer items-center gap-2.5 text-sm text-muted">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="size-4 rounded accent-brand"
              />
              Remember me for 30 days
            </label>
          )}

          {error && (
            <p role="alert" className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
              {error}
            </p>
          )}

          <button type="submit" className="btn-primary h-12" disabled={submitting}>
            {submitting && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
            {submitting ? (isRegister ? 'Creating account…' : 'Signing in…') : isRegister ? 'Create patient account' : 'Login'}
          </button>
        </form>

        <p className="text-sm text-muted">
          {isRegister ? 'Already have an account? ' : "Don't have an account? "}
          <button
            type="button"
            onClick={() => {
              setMode(isRegister ? 'login' : 'register')
              setError('')
            }}
            className="font-semibold text-brand-dark hover:underline"
          >
            {isRegister ? 'Sign in' : 'Register as patient'}
          </button>
        </p>
      </section>

      <aside className="relative hidden flex-col justify-between gap-6 bg-brand-soft p-10 lg:flex">
        <img
          src="/images/login-illustration.png"
          alt="Doctor reviewing an appointment calendar on a tablet next to a video consultation screen"
          className="mx-auto w-full max-w-md rounded-3xl object-contain mix-blend-multiply"
        />
        <div className="flex flex-col gap-4 rounded-2xl bg-navy p-6 text-surface">
          <p className="font-display text-xl font-bold text-balance">Care that fits your calendar.</p>
          <ul className="flex flex-col gap-2.5">
            {HIGHLIGHTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2.5 text-sm text-surface/80">
                <Icon className="size-4 text-brand" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  )
}
