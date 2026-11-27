export const LOCATIONS = ['Abuja', 'Lagos', 'Port Harcourt', 'Enugu']

export const RENTAL_TYPES = [
  { id: 'self-drive', label: 'Self-Drive', description: 'You drive. Full insurance included.', dailyFee: 0 },
  { id: 'chauffeur', label: 'Chauffeur-Driven', description: 'Professional, vetted chauffeur.', dailyFee: 35000 },
  { id: 'airport', label: 'Airport Transfer', description: 'Meet & greet, flight tracking.', dailyFee: 20000 },
  { id: 'corporate', label: 'Corporate Rental', description: 'Invoiced billing for organisations.', dailyFee: 15000 },
  { id: 'event', label: 'Event Transportation', description: 'Weddings, galas and occasions.', dailyFee: 45000 },
]

export const ONE_WAY_FEE = 40000
export const VAT_RATE = 0.075

export const formatNaira = (value) =>
  '₦' + Math.round(value || 0).toLocaleString('en-NG')

export const todayISO = (offsetDays = 0) => {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  const tz = d.getTimezoneOffset() * 60000
  return new Date(d - tz).toISOString().slice(0, 10)
}

export const toDateTime = (date, time = '10:00') => (date ? new Date(`${date}T${time || '10:00'}`) : null)

/** Rental days, billed per started 24h block, minimum 1. Returns 0 when invalid. */
export const rentalDays = (pickupDate, pickupTime, returnDate, returnTime) => {
  const start = toDateTime(pickupDate, pickupTime)
  const end = toDateTime(returnDate, returnTime)
  if (!start || !end || isNaN(start) || isNaN(end) || end <= start) return 0
  return Math.max(1, Math.ceil((end - start) / 86400000))
}

export const calculateQuote = ({ vehicle, days, rentalType = 'self-drive', pickupLocation, returnLocation }) => {
  if (!vehicle || !days) return null
  const type = RENTAL_TYPES.find((t) => t.id === rentalType) || RENTAL_TYPES[0]
  const base = vehicle.price * days
  const serviceFee = type.dailyFee * days
  const oneWay = pickupLocation && returnLocation && pickupLocation !== returnLocation ? ONE_WAY_FEE : 0
  const subtotal = base + serviceFee + oneWay
  const vat = subtotal * VAT_RATE
  return { days, base, serviceFee, serviceLabel: type.label, oneWay, subtotal, vat, total: subtotal + vat }
}

export const generateReference = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)]
  return `DLX-${new Date().getFullYear().toString().slice(2)}${code}`
}

export const formatDate = (date) =>
  date
    ? new Date(`${date}T00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : '—'

export const formatTime = (time) => {
  if (!time) return ''
  const [h, m] = time.split(':').map(Number)
  const suffix = h >= 12 ? 'PM' : 'AM'
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${suffix}`
}

/** Derive a booking's live status from its dates unless it was cancelled. */
export const bookingStatus = (booking) => {
  if (booking.status === 'cancelled') return 'cancelled'
  const now = new Date()
  const start = toDateTime(booking.pickupDate, booking.pickupTime)
  const end = toDateTime(booking.returnDate, booking.returnTime)
  if (end && now > end) return 'completed'
  if (start && now >= start) return 'active'
  return 'upcoming'
}

export const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
export const isValidPhone = (v) => /^(\+?234|0)[789][01]\d{8}$/.test(v.replace(/[\s-]/g, ''))

export const readStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable — keep in-memory state */
  }
}
