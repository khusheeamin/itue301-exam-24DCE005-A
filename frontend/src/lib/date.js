const pad = (n) => String(n).padStart(2, '0')

export const toKey = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

export const fromKey = (key) => {
  const datePart = String(key || '').slice(0, 10)
  const [y, m, d] = datePart.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const addDays = (date, days) => {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

export const todayKey = () => toKey(new Date())

export const isSunday = (key) => fromKey(key).getDay() === 0

export const firstBookableKey = () => {
  let date = new Date()
  while (date.getDay() === 0) date = addDays(date, 1)
  return toKey(date)
}

export const formatDate = (key, options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) => {
  if (!key) return ''
  return fromKey(key).toLocaleDateString('en-US', options)
}

export const formatTime = (time) => {
  if (!time) return ''
  const [h, m] = time.split(':').map(Number)
  return `${h % 12 || 12}:${pad(m)} ${h >= 12 ? 'PM' : 'AM'}`
}

export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount ?? 0)

export const cn = (...classes) => classes.filter(Boolean).join(' ')
