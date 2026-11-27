import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Heart, Users, Fuel, Cog, Gauge, Briefcase, DoorOpen, CalendarDays, Zap, Check, MapPin, Star, ShieldCheck, Info } from 'lucide-react'
import { Img, StatusBadge } from '../components/ui'
import VehicleCard from '../components/VehicleCard'
import QuoteBreakdown from '../components/QuoteBreakdown'
import NotFound from './NotFound'
import { getVehicle, vehicles } from '../data/vehicles'
import { useApp } from '../context/AppContext'
import { LOCATIONS, RENTAL_TYPES, calculateQuote, formatNaira, rentalDays, todayISO } from '../utils/helpers'

export default function VehicleDetails() {
  const { id } = useParams()
  const vehicle = getVehicle(id)
  if (!vehicle) return <NotFound title="Vehicle not found" text="This vehicle may have been retired from our fleet." />
  return <VehicleView key={vehicle.id} vehicle={vehicle} />
}

function VehicleView({ vehicle }) {
  const navigate = useNavigate()
  const { isFavourite, toggleFavourite } = useApp()
  const [active, setActive] = useState(0)
  const [form, setForm] = useState({
    pickupLocation: vehicle.locations[0],
    returnLocation: vehicle.locations[0],
    pickupDate: todayISO(1),
    pickupTime: '10:00',
    returnDate: todayISO(4),
    returnTime: '10:00',
    rentalType: 'self-drive',
  })
  const saved = isFavourite(vehicle.id)
  const booked = vehicle.status === 'Booked'
  const days = rentalDays(form.pickupDate, form.pickupTime, form.returnDate, form.returnTime)
  const quote = calculateQuote({ vehicle, days, ...form })
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const similar = vehicles
    .filter((v) => v.id !== vehicle.id)
    .map((v) => ({ v, score: (v.category === vehicle.category ? 2 : 0) + (Math.abs(v.price - vehicle.price) < 120000 ? 1 : 0) }))
    .sort((a, b) => b.score - a.score || b.v.popularity - a.v.popularity)
    .slice(0, 3)
    .map((x) => x.v)

  const specs = [
    [CalendarDays, 'Year', vehicle.year],
    [Cog, 'Transmission', vehicle.transmission],
    [Users, 'Seats', `${vehicle.seats} adults`],
    [Fuel, 'Fuel type', vehicle.fuel],
    [Gauge, 'Engine', vehicle.engine],
    [Zap, 'Power', vehicle.power],
    [DoorOpen, 'Doors', vehicle.doors],
    [Briefcase, 'Luggage', `${vehicle.luggage} large bags`],
  ]

  const go = (dir) => setActive((i) => (i + dir + vehicle.gallery.length) % vehicle.gallery.length)

  const book = (e) => {
    e.preventDefault()
    if (!days) return
    navigate(`/book?${new URLSearchParams({ vehicle: vehicle.id, ...form }).toString()}`)
  }

  return (
    <>
      <div className="h-20 bg-ink" />
      <div className="container-site py-6 text-xs text-charcoal/55">
        <Link to="/" className="hover:text-ink">Home</Link> <span className="mx-1.5">/</span>
        <Link to="/fleet" className="hover:text-ink">Our Fleet</Link> <span className="mx-1.5">/</span>
        <span className="text-ink">{vehicle.name}</span>
      </div>

      <section className="container-site grid gap-10 pb-20 lg:grid-cols-[1.55fr_1fr] lg:gap-12">
        <div className="min-w-0">
          {/* Gallery */}
          <div className="relative aspect-[16/10] overflow-hidden bg-mist">
            <Img key={active} src={vehicle.gallery[active]} alt={`${vehicle.name} — view ${active + 1}`} className="h-full w-full animate-fade-up object-cover" />
            <button onClick={() => go(-1)} className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-white/90 hover:bg-white" aria-label="Previous image"><ChevronLeft size={20} /></button>
            <button onClick={() => go(1)} className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-white/90 hover:bg-white" aria-label="Next image"><ChevronRight size={20} /></button>
            <span className="absolute bottom-4 right-4 bg-ink/75 px-3 py-1 text-xs text-white">{active + 1} / {vehicle.gallery.length}</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {vehicle.gallery.map((src, i) => (
              <button key={src} onClick={() => setActive(i)} className={`aspect-[16/10] overflow-hidden border-2 transition-opacity ${i === active ? 'border-gold' : 'border-transparent opacity-60 hover:opacity-100'}`} aria-label={`Show image ${i + 1}`}>
                <Img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>

          {/* Title */}
          <div className="mt-10 flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="eyebrow">{vehicle.category}</p>
              <h1 className="mt-2 text-5xl font-semibold leading-none sm:text-6xl">{vehicle.brand}</h1>
              <p className="mt-2 font-display text-3xl text-charcoal/70">{vehicle.model} · {vehicle.year}</p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                <StatusBadge status={vehicle.status} />
                <span className="flex items-center gap-1"><Star size={14} className="fill-gold text-gold" /> {vehicle.rating} <span className="text-charcoal/50">({vehicle.trips} trips)</span></span>
              </div>
            </div>
            <button onClick={() => toggleFavourite(vehicle.id)} className={`btn border ${saved ? 'border-gold bg-gold/10 text-gold-dark' : 'border-ink/20 hover:border-ink'}`} aria-pressed={saved}>
              <Heart size={16} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Saved' : 'Save'}
            </button>
          </div>

          <p className="mt-8 max-w-2xl text-[15px] leading-relaxed text-charcoal/75">{vehicle.description}</p>

          {/* Specs */}
          <h2 className="mt-14 text-3xl font-semibold">Specifications</h2>
          <dl className="mt-6 grid grid-cols-2 gap-px border border-ink/[0.07] bg-ink/[0.07] sm:grid-cols-4">
            {specs.map(([Icon, label, value]) => (
              <div key={label} className="bg-white p-5">
                <Icon size={18} strokeWidth={1.5} className="text-gold-dark" />
                <dt className="mt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal/50">{label}</dt>
                <dd className="mt-1 text-sm font-semibold">{value}</dd>
              </div>
            ))}
          </dl>

          {/* Features */}
          <h2 className="mt-14 text-3xl font-semibold">Features &amp; amenities</h2>
          <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {vehicle.features.map((f) => (
              <li key={f} className="flex items-start gap-3 border-b border-ink/[0.07] pb-3 text-sm">
                <Check size={16} className="mt-0.5 shrink-0 text-gold-dark" /> {f}
              </li>
            ))}
          </ul>

          {/* Availability */}
          <h2 className="mt-14 text-3xl font-semibold">Availability</h2>
          <div className="mt-6 border border-ink/[0.07] bg-white p-6">
            <p className="text-sm text-charcoal/75">
              {booked
                ? 'This vehicle is fully booked for the coming weeks. Save it to your favourites or explore similar vehicles below.'
                : vehicle.status === 'Limited'
                ? 'Limited availability — only a few dates remain this month. We recommend reserving early.'
                : 'Available for immediate reservation in the following cities:'}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {LOCATIONS.map((l) => {
                const has = vehicle.locations.includes(l)
                return (
                  <span key={l} className={`flex items-center gap-1.5 border px-3 py-1.5 text-xs ${has ? 'border-gold/50 text-ink' : 'border-ink/10 text-charcoal/35 line-through'}`}>
                    <MapPin size={12} /> {l}
                  </span>
                )
              })}
            </div>
          </div>

          {/* Conditions */}
          <h2 className="mt-14 text-3xl font-semibold">Rental conditions</h2>
          <ul className="mt-6 space-y-3">
            {vehicle.conditions.map((c) => (
              <li key={c} className="flex items-start gap-3 text-sm text-charcoal/75"><ShieldCheck size={16} className="mt-0.5 shrink-0 text-gold-dark" />{c}</li>
            ))}
            <li className="flex items-start gap-3 text-sm text-charcoal/75"><ShieldCheck size={16} className="mt-0.5 shrink-0 text-gold-dark" />Security deposit for this vehicle: {formatNaira(vehicle.deposit)}</li>
          </ul>
        </div>

        {/* Booking widget */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <form onSubmit={book} className="bg-ink p-6 text-white sm:p-8">
            <p className="text-[11px] uppercase tracking-luxe text-gold">Reserve this vehicle</p>
            <p className="mt-2 font-display text-4xl font-semibold">{formatNaira(vehicle.price)}<span className="ml-1 font-sans text-sm font-normal text-white/50">/ day</span></p>

            <div className="mt-6 grid grid-cols-2 gap-3 [&_.field-label]:text-white/55 [&_.field]:border-white/15 [&_.field]:bg-charcoal [&_.field]:text-white">
              <label className="col-span-2 sm:col-span-1 lg:col-span-2 xl:col-span-1">
                <span className="field-label">Pickup</span>
                <select className="field" value={form.pickupLocation} onChange={set('pickupLocation')}>
                  {vehicle.locations.map((l) => <option key={l}>{l}</option>)}
                </select>
              </label>
              <label className="col-span-2 sm:col-span-1 lg:col-span-2 xl:col-span-1">
                <span className="field-label">Return</span>
                <select className="field" value={form.returnLocation} onChange={set('returnLocation')}>
                  {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
                </select>
              </label>
              <label>
                <span className="field-label">Pickup date</span>
                <input type="date" min={todayISO()} className="field [color-scheme:dark]" value={form.pickupDate} onChange={set('pickupDate')} />
              </label>
              <label>
                <span className="field-label">Time</span>
                <input type="time" className="field [color-scheme:dark]" value={form.pickupTime} onChange={set('pickupTime')} />
              </label>
              <label>
                <span className="field-label">Return date</span>
                <input type="date" min={form.pickupDate} className="field [color-scheme:dark]" value={form.returnDate} onChange={set('returnDate')} />
              </label>
              <label>
                <span className="field-label">Time</span>
                <input type="time" className="field [color-scheme:dark]" value={form.returnTime} onChange={set('returnTime')} />
              </label>
              <label className="col-span-2">
                <span className="field-label">Rental type</span>
                <select className="field" value={form.rentalType} onChange={set('rentalType')}>
                  {RENTAL_TYPES.map((t) => <option key={t.id} value={t.id}>{t.label}{t.dailyFee ? ` (+${formatNaira(t.dailyFee)}/day)` : ''}</option>)}
                </select>
              </label>
            </div>

            <div className="mt-6 border-t border-white/15 pt-6">
              {quote ? (
                <QuoteBreakdown quote={quote} vehicle={vehicle} dark />
              ) : (
                <p className="flex items-start gap-2 text-sm text-red-300"><Info size={16} className="mt-0.5 shrink-0" /> Return date and time must be after pickup.</p>
              )}
            </div>

            <button type="submit" disabled={!quote || booked} className="btn-gold mt-6 w-full">
              {booked ? 'Currently Unavailable' : 'Continue to Booking'}
            </button>
            <p className="mt-3 text-center text-[11px] text-white/45">Free cancellation up to 24 hours before pickup</p>
          </form>
        </aside>
      </section>

      <section className="bg-mist py-20">
        <div className="container-site">
          <p className="eyebrow">You may also like</p>
          <h2 className="mt-3 text-4xl font-semibold">Similar vehicles</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((v) => <VehicleCard key={v.id} vehicle={v} />)}
          </div>
        </div>
      </section>
    </>
  )
}
