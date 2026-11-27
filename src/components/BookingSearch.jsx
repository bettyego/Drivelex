import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, MapPin, Calendar, Clock } from 'lucide-react'
import { LOCATIONS, todayISO } from '../utils/helpers'

const Field = ({ icon: Icon, label, error, children }) => (
  <label className="block min-w-0">
    <span className="field-label flex items-center gap-1.5">
      <Icon size={12} className="text-gold-dark" /> {label}
    </span>
    {children}
    {error && <span className="error-text block">{error}</span>}
  </label>
)

export default function BookingSearch({ className = '' }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    pickupLocation: '',
    returnLocation: '',
    pickupDate: todayISO(1),
    returnDate: todayISO(3),
    pickupTime: '10:00',
    returnTime: '10:00',
  })
  const [errors, setErrors] = useState({})

  const set = (key) => (e) => {
    const value = e.target.value
    setForm((f) => {
      const next = { ...f, [key]: value }
      if (key === 'pickupLocation' && !f.returnLocation) next.returnLocation = value
      if (key === 'pickupDate' && f.returnDate <= value) {
        const d = new Date(`${value}T00:00`)
        d.setDate(d.getDate() + 1)
        next.returnDate = new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
      }
      return next
    })
    setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!form.pickupLocation) er.pickupLocation = 'Select a pickup location'
    if (!form.returnLocation) er.returnLocation = 'Select a return location'
    if (!form.pickupDate || form.pickupDate < todayISO()) er.pickupDate = 'Choose today or later'
    if (!form.returnDate || new Date(`${form.returnDate}T${form.returnTime}`) <= new Date(`${form.pickupDate}T${form.pickupTime}`))
      er.returnDate = 'Return must be after pickup'
    setErrors(er)
    if (Object.keys(er).length) return
    navigate(`/fleet?${new URLSearchParams(form).toString()}`)
  }

  return (
    <form onSubmit={submit} noValidate className={`bg-white p-5 shadow-[0_30px_60px_-30px_rgba(17,17,17,0.4)] sm:p-7 ${className}`}>
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-2xl font-semibold">Find your vehicle</h2>
        <p className="text-xs text-charcoal/55">Available in Abuja, Lagos, Port Harcourt &amp; Enugu</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.2fr_1fr_0.8fr_1fr_0.8fr_auto] lg:items-start">
        <Field icon={MapPin} label="Pickup location" error={errors.pickupLocation}>
          <select className={`field ${errors.pickupLocation ? 'field-error' : ''}`} value={form.pickupLocation} onChange={set('pickupLocation')}>
            <option value="">Select city</option>
            {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
          </select>
        </Field>
        <Field icon={MapPin} label="Return location" error={errors.returnLocation}>
          <select className={`field ${errors.returnLocation ? 'field-error' : ''}`} value={form.returnLocation} onChange={set('returnLocation')}>
            <option value="">Select city</option>
            {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
          </select>
        </Field>
        <Field icon={Calendar} label="Pickup date" error={errors.pickupDate}>
          <input type="date" min={todayISO()} className={`field ${errors.pickupDate ? 'field-error' : ''}`} value={form.pickupDate} onChange={set('pickupDate')} />
        </Field>
        <Field icon={Clock} label="Pickup time">
          <input type="time" className="field" value={form.pickupTime} onChange={set('pickupTime')} />
        </Field>
        <Field icon={Calendar} label="Return date" error={errors.returnDate}>
          <input type="date" min={form.pickupDate || todayISO()} className={`field ${errors.returnDate ? 'field-error' : ''}`} value={form.returnDate} onChange={set('returnDate')} />
        </Field>
        <Field icon={Clock} label="Return time">
          <input type="time" className="field" value={form.returnTime} onChange={set('returnTime')} />
        </Field>
        <button type="submit" className="btn-gold h-[46px] w-full sm:col-span-2 lg:col-span-1 lg:mt-[22px]">
          <Search size={16} /> Search Cars
        </button>
      </div>
    </form>
  )
}
