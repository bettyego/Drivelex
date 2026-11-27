import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Check, ChevronLeft, ArrowRight, MapPin, CalendarDays, UserRound, Car, Lock } from 'lucide-react'
import { Img } from '../components/ui'
import QuoteBreakdown from '../components/QuoteBreakdown'
import { getVehicle, vehicles } from '../data/vehicles'
import { useApp } from '../context/AppContext'
import { LOCATIONS, RENTAL_TYPES, calculateQuote, formatDate, formatNaira, formatTime, isValidEmail, isValidPhone, rentalDays, todayISO } from '../utils/helpers'

const STEPS = ['Trip details', 'Your details', 'Review & confirm']
const bookable = vehicles.filter((v) => v.status !== 'Booked')

export default function Booking() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { addBooking, user } = useApp()

  const initialVehicle = getVehicle(params.get('vehicle'))
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [form, setForm] = useState(() => {
    const pickupDate = params.get('pickupDate') || todayISO(1)
    return {
      vehicleId: initialVehicle && initialVehicle.status !== 'Booked' ? initialVehicle.id : '',
      pickupLocation: params.get('pickupLocation') || initialVehicle?.locations[0] || '',
      returnLocation: params.get('returnLocation') || params.get('pickupLocation') || initialVehicle?.locations[0] || '',
      pickupDate,
      pickupTime: params.get('pickupTime') || '10:00',
      returnDate: params.get('returnDate') || todayISO(3),
      returnTime: params.get('returnTime') || '10:00',
      rentalType: RENTAL_TYPES.some((t) => t.id === params.get('rentalType')) ? params.get('rentalType') : 'self-drive',
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || '',
      flight: '',
      notes: '',
      terms: false,
    }
  })

  const vehicle = getVehicle(form.vehicleId)
  const days = rentalDays(form.pickupDate, form.pickupTime, form.returnDate, form.returnTime)
  const quote = calculateQuote({ vehicle, days, ...form })

  const set = (k) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [k]: value }))
    setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const validate = (s) => {
    const er = {}
    if (s === 0) {
      if (!vehicle) er.vehicleId = 'Please choose a vehicle'
      if (!form.pickupLocation) er.pickupLocation = 'Select a pickup location'
      else if (vehicle && !vehicle.locations.includes(form.pickupLocation)) er.pickupLocation = `${vehicle.name} is not available in ${form.pickupLocation}. Available: ${vehicle.locations.join(', ')}`
      if (!form.returnLocation) er.returnLocation = 'Select a return location'
      if (!form.pickupDate) er.pickupDate = 'Select a pickup date'
      else if (form.pickupDate < todayISO()) er.pickupDate = 'Pickup date cannot be in the past'
      if (!form.returnDate) er.returnDate = 'Select a return date'
      else if (!days) er.returnDate = 'Return must be after pickup'
      else if (days > 60) er.returnDate = 'For rentals over 60 days, please contact our corporate team'
    }
    if (s === 1) {
      if (form.firstName.trim().length < 2) er.firstName = 'Enter your first name'
      if (form.lastName.trim().length < 2) er.lastName = 'Enter your last name'
      if (!isValidEmail(form.email)) er.email = 'Enter a valid email address'
      if (!isValidPhone(form.phone)) er.phone = 'Enter a valid Nigerian number, e.g. 0803 123 4567'
    }
    if (s === 2 && !form.terms) er.terms = 'Please accept the rental terms to continue'
    setErrors(er)
    return Object.keys(er).length === 0
  }

  const next = () => {
    if (!validate(step)) return
    setStep((s) => s + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const submit = (e) => {
    e.preventDefault()
    if (step < 2) return next()
    if (!validate(0)) return setStep(0)
    if (!validate(1)) return setStep(1)
    if (!validate(2)) return
    setSubmitting(true)
    const { firstName, lastName, email, phone, terms: _terms, vehicleId, notes, flight, ...trip } = form
    const booking = addBooking({
      vehicleId,
      vehicleName: vehicle.name,
      ...trip,
      notes: notes.trim(),
      flight: flight.trim(),
      customer: { firstName: firstName.trim(), lastName: lastName.trim(), email: email.trim(), phone: phone.trim() },
      quote,
    })
    setTimeout(() => navigate(`/booking/confirmation/${booking.reference}`), 600)
  }

  const err = (k) => errors[k] && <span className="error-text block">{errors[k]}</span>
  const cls = (k) => `field ${errors[k] ? 'field-error' : ''}`

  return (
    <>
      <div className="h-20 bg-ink" />
      <section className="container-site py-10 sm:py-14">
        <Link to={vehicle ? `/fleet/${vehicle.id}` : '/fleet'} className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal/60 hover:text-ink">
          <ChevronLeft size={14} /> Back
        </Link>
        <h1 className="mt-4 text-5xl font-semibold">Reserve your vehicle</h1>

        {/* Stepper */}
        <ol className="mt-8 grid grid-cols-3 border-b border-ink/10">
          {STEPS.map((s, i) => (
            <li key={s}>
              <button
                type="button"
                onClick={() => i < step && setStep(i)}
                disabled={i > step}
                className={`flex w-full items-center gap-2 border-b-2 pb-4 text-left text-xs font-semibold uppercase tracking-[0.12em] sm:text-[13px] ${i === step ? 'border-gold text-ink' : i < step ? 'border-ink/30 text-ink/70 hover:text-ink' : 'border-transparent text-ink/35'}`}
              >
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] ${i < step ? 'bg-ink text-white' : i === step ? 'bg-gold text-ink' : 'bg-mist'}`}>
                  {i < step ? <Check size={12} /> : i + 1}
                </span>
                <span className="hidden sm:inline">{s}</span>
              </button>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-charcoal/60 sm:hidden">Step {step + 1} of 3 — {STEPS[step]}</p>

        <form onSubmit={submit} noValidate className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div className="min-w-0">
            {step === 0 && (
              <div className="space-y-10">
                <fieldset>
                  <legend className="flex items-center gap-2 font-display text-2xl font-semibold"><Car size={20} className="text-gold-dark" /> Vehicle</legend>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {bookable.map((v) => (
                      <label key={v.id} className={`flex cursor-pointer items-center gap-4 border bg-white p-3 transition-colors ${form.vehicleId === v.id ? 'border-gold ring-1 ring-gold' : 'border-ink/10 hover:border-ink/30'}`}>
                        <input type="radio" name="vehicle" value={v.id} checked={form.vehicleId === v.id} onChange={set('vehicleId')} className="sr-only" />
                        <Img src={v.image} alt="" className="h-14 w-20 shrink-0 object-cover" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold">{v.name}</span>
                          <span className="block text-xs text-charcoal/55">{formatNaira(v.price)} / day · {v.seats} seats</span>
                        </span>
                        {form.vehicleId === v.id && <Check size={16} className="shrink-0 text-gold-dark" />}
                      </label>
                    ))}
                  </div>
                  {err('vehicleId')}
                </fieldset>

                <fieldset>
                  <legend className="flex items-center gap-2 font-display text-2xl font-semibold"><MapPin size={20} className="text-gold-dark" /> Locations</legend>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <label>
                      <span className="field-label">Pickup location</span>
                      <select className={cls('pickupLocation')} value={form.pickupLocation} onChange={set('pickupLocation')}>
                        <option value="">Select city</option>
                        {LOCATIONS.map((l) => <option key={l} value={l}>{l}{vehicle && !vehicle.locations.includes(l) ? ' (unavailable)' : ''}</option>)}
                      </select>
                      {err('pickupLocation')}
                    </label>
                    <label>
                      <span className="field-label">Return location</span>
                      <select className={cls('returnLocation')} value={form.returnLocation} onChange={set('returnLocation')}>
                        <option value="">Select city</option>
                        {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
                      </select>
                      {err('returnLocation')}
                    </label>
                  </div>
                  {form.pickupLocation && form.returnLocation && form.pickupLocation !== form.returnLocation && (
                    <p className="mt-3 text-xs text-charcoal/60">One-way rental — a flat inter-city fee of ₦40,000 applies.</p>
                  )}
                </fieldset>

                <fieldset>
                  <legend className="flex items-center gap-2 font-display text-2xl font-semibold"><CalendarDays size={20} className="text-gold-dark" /> Dates &amp; times</legend>
                  <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    <label className="col-span-1">
                      <span className="field-label">Pickup date</span>
                      <input type="date" min={todayISO()} className={cls('pickupDate')} value={form.pickupDate} onChange={set('pickupDate')} />
                    </label>
                    <label>
                      <span className="field-label">Pickup time</span>
                      <input type="time" className="field" value={form.pickupTime} onChange={set('pickupTime')} />
                    </label>
                    <label>
                      <span className="field-label">Return date</span>
                      <input type="date" min={form.pickupDate || todayISO()} className={cls('returnDate')} value={form.returnDate} onChange={set('returnDate')} />
                    </label>
                    <label>
                      <span className="field-label">Return time</span>
                      <input type="time" className="field" value={form.returnTime} onChange={set('returnTime')} />
                    </label>
                  </div>
                  {err('pickupDate')}
                  {err('returnDate')}
                  {days > 0 && <p className="mt-3 text-sm text-charcoal/70">Rental duration: <strong>{days} day{days > 1 ? 's' : ''}</strong> (billed per 24-hour period)</p>}
                </fieldset>

                <fieldset>
                  <legend className="font-display text-2xl font-semibold">Rental type</legend>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {RENTAL_TYPES.map((t) => (
                      <label key={t.id} className={`flex cursor-pointer gap-3 border bg-white p-4 transition-colors ${form.rentalType === t.id ? 'border-gold ring-1 ring-gold' : 'border-ink/10 hover:border-ink/30'}`}>
                        <input type="radio" name="rentalType" value={t.id} checked={form.rentalType === t.id} onChange={set('rentalType')} className="mt-1 accent-[#C6A15B]" />
                        <span>
                          <span className="block text-sm font-semibold">{t.label}</span>
                          <span className="block text-xs text-charcoal/55">{t.description}</span>
                          <span className="mt-1 block text-xs font-semibold text-gold-dark">{t.dailyFee ? `+ ${formatNaira(t.dailyFee)} / day` : 'Included'}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>
            )}

            {step === 1 && (
              <fieldset>
                <legend className="flex items-center gap-2 font-display text-2xl font-semibold"><UserRound size={20} className="text-gold-dark" /> Personal details</legend>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <label>
                    <span className="field-label">First name *</span>
                    <input className={cls('firstName')} value={form.firstName} onChange={set('firstName')} autoComplete="given-name" />
                    {err('firstName')}
                  </label>
                  <label>
                    <span className="field-label">Last name *</span>
                    <input className={cls('lastName')} value={form.lastName} onChange={set('lastName')} autoComplete="family-name" />
                    {err('lastName')}
                  </label>
                  <label>
                    <span className="field-label">Email address *</span>
                    <input type="email" className={cls('email')} value={form.email} onChange={set('email')} autoComplete="email" placeholder="you@example.com" />
                    {err('email')}
                  </label>
                  <label>
                    <span className="field-label">Phone number *</span>
                    <input type="tel" className={cls('phone')} value={form.phone} onChange={set('phone')} autoComplete="tel" placeholder="0803 123 4567" />
                    {err('phone')}
                  </label>
                  {form.rentalType === 'airport' && (
                    <label className="sm:col-span-2">
                      <span className="field-label">Flight number (optional)</span>
                      <input className="field" value={form.flight} onChange={set('flight')} placeholder="e.g. BA75" />
                    </label>
                  )}
                  <label className="sm:col-span-2">
                    <span className="field-label">Special requests (optional)</span>
                    <textarea rows={4} className="field resize-none" value={form.notes} onChange={set('notes')} placeholder="Child seat, specific pickup address, chauffeur instructions…" maxLength={500} />
                  </label>
                </div>
              </fieldset>
            )}

            {step === 2 && vehicle && (
              <div className="space-y-6">
                <h2 className="font-display text-2xl font-semibold">Review your booking</h2>
                <dl className="divide-y divide-ink/[0.07] border border-ink/[0.07] bg-white">
                  {[
                    ['Vehicle', vehicle.name, 0],
                    ['Rental type', RENTAL_TYPES.find((t) => t.id === form.rentalType)?.label, 0],
                    ['Pickup', `${form.pickupLocation} · ${formatDate(form.pickupDate)}, ${formatTime(form.pickupTime)}`, 0],
                    ['Return', `${form.returnLocation} · ${formatDate(form.returnDate)}, ${formatTime(form.returnTime)}`, 0],
                    ['Duration', `${days} day${days > 1 ? 's' : ''}`, 0],
                    ['Name', `${form.firstName} ${form.lastName}`, 1],
                    ['Email', form.email, 1],
                    ['Phone', form.phone, 1],
                    ...(form.flight ? [['Flight', form.flight, 1]] : []),
                    ...(form.notes ? [['Requests', form.notes, 1]] : []),
                  ].map(([k, val, s]) => (
                    <div key={k} className="grid grid-cols-[110px_1fr_auto] items-start gap-3 px-5 py-4 text-sm sm:grid-cols-[150px_1fr_auto]">
                      <dt className="text-charcoal/55">{k}</dt>
                      <dd className="min-w-0 break-words font-medium">{val}</dd>
                      <button type="button" onClick={() => setStep(s)} className="text-xs font-semibold text-gold-dark hover:text-ink">Edit</button>
                    </div>
                  ))}
                </dl>
                <label className="flex cursor-pointer items-start gap-3 text-sm">
                  <input type="checkbox" checked={form.terms} onChange={set('terms')} className="mt-1 h-4 w-4 accent-[#C6A15B]" />
                  <span>I confirm the details above are correct and agree to the DriveLux rental conditions, including the deposit and cancellation policy.</span>
                </label>
                {err('terms')}
                <p className="flex items-center gap-2 text-xs text-charcoal/55"><Lock size={13} /> Demo booking — no payment is taken. Payment is settled at pickup.</p>
              </div>
            )}

            <div className="mt-10 flex flex-col-reverse gap-3 border-t border-ink/10 pt-6 sm:flex-row sm:justify-between">
              {step > 0 ? (
                <button type="button" onClick={() => setStep((s) => s - 1)} className="btn-outline"><ChevronLeft size={16} /> Back</button>
              ) : <span />}
              <button type="submit" disabled={submitting} className="btn-gold">
                {step < 2 ? <>Continue <ArrowRight size={16} /></> : submitting ? 'Confirming…' : 'Confirm Booking'}
              </button>
            </div>
          </div>

          {/* Summary */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="border border-ink/[0.07] bg-white">
              {vehicle ? (
                <>
                  <Img src={vehicle.image} alt={vehicle.name} className="aspect-[16/9] w-full object-cover" />
                  <div className="p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal/50">{vehicle.category}</p>
                    <p className="mt-1 font-display text-3xl font-semibold">{vehicle.name}</p>
                    <p className="mt-1 text-xs text-charcoal/55">{vehicle.transmission} · {vehicle.seats} seats · {vehicle.fuel}</p>
                    <div className="mt-6 border-t border-ink/10 pt-6">
                      {quote ? <QuoteBreakdown quote={quote} vehicle={vehicle} /> : <p className="text-sm text-charcoal/60">Select valid dates to see your estimate.</p>}
                    </div>
                  </div>
                </>
              ) : (
                <div className="p-8 text-center">
                  <Car size={30} strokeWidth={1.2} className="mx-auto text-gold" />
                  <p className="mt-3 font-display text-2xl font-semibold">No vehicle selected</p>
                  <p className="mt-1 text-sm text-charcoal/60">Choose a vehicle to see your estimated total.</p>
                </div>
              )}
            </div>
          </aside>
        </form>
      </section>
    </>
  )
}
