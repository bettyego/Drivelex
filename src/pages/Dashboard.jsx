import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { LayoutGrid, CalendarCheck, Heart, UserRound, LogOut, X, CarFront, MapPin, CalendarDays, ArrowRight, Award, Check } from 'lucide-react'
import { Img, StatusBadge, EmptyState } from '../components/ui'
import VehicleCard from '../components/VehicleCard'
import BookingSummary from '../components/BookingSummary'
import { useApp } from '../context/AppContext'
import { getVehicle } from '../data/vehicles'
import { LOCATIONS, bookingStatus, formatDate, formatNaira, isValidEmail, isValidPhone } from '../utils/helpers'

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'bookings', label: 'My Bookings', icon: CalendarCheck },
  { id: 'favourites', label: 'Saved Vehicles', icon: Heart },
  { id: 'profile', label: 'Profile', icon: UserRound },
]

export default function Dashboard() {
  const { user, bookings, favourites, signOut } = useApp()
  const [params, setParams] = useSearchParams()
  const tab = TABS.some((t) => t.id === params.get('tab')) ? params.get('tab') : 'overview'
  const [selected, setSelected] = useState(null)

  const grouped = useMemo(() => {
    const g = { active: [], upcoming: [], completed: [], cancelled: [] }
    bookings.forEach((b) => g[bookingStatus(b)].push(b))
    g.upcoming.sort((a, b) => a.pickupDate.localeCompare(b.pickupDate))
    g.completed.sort((a, b) => b.pickupDate.localeCompare(a.pickupDate))
    return g
  }, [bookings])

  if (!user) {
    return (
      <section className="container-site flex min-h-[80vh] items-center justify-center pt-20">
        <EmptyState icon={UserRound} title="Sign in to your account" text="View your bookings, saved vehicles and profile in one place." action="Sign In" to="/signin" />
      </section>
    )
  }

  const totalSpent = [...grouped.completed, ...grouped.active].reduce((s, b) => s + (b.quote?.total || 0), 0)
  const setTab = (id) => setParams(id === 'overview' ? {} : { tab: id })
  const selectedBooking = selected && bookings.find((b) => b.reference === selected)

  return (
    <>
      <div className="h-20 bg-ink" />
      <section className="bg-ink pb-10 pt-8 text-white">
        <div className="container-site flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">My DriveLux</p>
            <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">Welcome back, {user.firstName}.</h1>
            <p className="mt-2 flex items-center gap-2 text-sm text-white/60"><Award size={15} className="text-gold" /> {user.tier} · Member since {formatDate(user.memberSince)}</p>
          </div>
          <Link to="/book" className="btn-gold self-start sm:self-auto">New Booking</Link>
        </div>
      </section>

      <div className="sticky top-20 z-30 border-b border-ink/10 bg-cream/95 backdrop-blur">
        <div className="container-site flex items-center gap-1 overflow-x-auto">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setTab(id)} className={`flex shrink-0 items-center gap-2 border-b-2 px-3 py-4 text-[13px] font-semibold transition-colors sm:px-4 ${tab === id ? 'border-gold text-ink' : 'border-transparent text-ink/50 hover:text-ink'}`}>
              <Icon size={16} strokeWidth={1.6} /> {label}
              {id === 'favourites' && favourites.length > 0 && <span className="text-xs text-gold-dark">({favourites.length})</span>}
            </button>
          ))}
          <button onClick={signOut} className="ml-auto flex shrink-0 items-center gap-2 px-3 py-4 text-[13px] font-semibold text-ink/50 hover:text-red-600">
            <LogOut size={16} strokeWidth={1.6} /> <span className="hidden sm:inline">Sign out</span>
          </button>
        </div>
      </div>

      <section className="container-site py-10 sm:py-14">
        {tab === 'overview' && (
          <div className="space-y-12">
            <div className="grid grid-cols-2 gap-px border border-ink/[0.07] bg-ink/[0.07] lg:grid-cols-4">
              {[
                ['Active rentals', grouped.active.length],
                ['Upcoming', grouped.upcoming.length],
                ['Completed trips', grouped.completed.length],
                ['Total spent', formatNaira(totalSpent)],
              ].map(([l, v]) => (
                <div key={l} className="min-w-0 bg-white p-4 sm:p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal/50">{l}</p>
                  <p className="mt-2 break-words font-display text-2xl font-semibold sm:text-4xl">{v}</p>
                </div>
              ))}
            </div>

            <BookingGroup title="Active bookings" items={grouped.active} onView={setSelected} empty="You have no rentals in progress." />
            <BookingGroup title="Upcoming bookings" items={grouped.upcoming} onView={setSelected} empty="No upcoming trips yet — your next journey awaits." showCta />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 [&>*]:min-w-0">
              <div className="border border-ink/[0.07] bg-white p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-semibold">Profile</h3>
                  <button onClick={() => setTab('profile')} className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark hover:text-ink">Edit</button>
                </div>
                <dl className="mt-5 space-y-3 text-sm">
                  {[['Name', `${user.firstName} ${user.lastName}`], ['Email', user.email], ['Phone', user.phone], ['Home city', user.city]].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 border-b border-ink/[0.06] pb-3"><dt className="text-charcoal/55">{k}</dt><dd className="min-w-0 break-all text-right font-medium">{v}</dd></div>
                  ))}
                </dl>
              </div>
              <div className="border border-ink/[0.07] bg-white p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-semibold">Saved vehicles</h3>
                  <button onClick={() => setTab('favourites')} className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark hover:text-ink">View all</button>
                </div>
                {favourites.length ? (
                  <ul className="mt-5 space-y-3">
                    {favourites.slice(0, 3).map((id) => {
                      const v = getVehicle(id)
                      return v && (
                        <li key={id}>
                          <Link to={`/fleet/${id}`} className="flex items-center gap-4 hover:opacity-80">
                            <Img src={v.image} alt="" className="h-12 w-16 shrink-0 object-cover" />
                            <span className="min-w-0 flex-1 truncate text-sm font-semibold">{v.name}</span>
                            <span className="shrink-0 text-xs text-charcoal/60">{formatNaira(v.price)}/day</span>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                ) : (
                  <p className="mt-5 text-sm text-charcoal/60">Tap the heart on any vehicle to save it here.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {tab === 'bookings' && (
          <div className="space-y-12">
            <BookingGroup title="Active" items={grouped.active} onView={setSelected} empty="No rentals in progress." />
            <BookingGroup title="Upcoming" items={grouped.upcoming} onView={setSelected} empty="No upcoming bookings." showCta />
            <BookingGroup title="Booking history" items={[...grouped.completed, ...grouped.cancelled]} onView={setSelected} empty="Your completed and cancelled bookings will appear here." />
          </div>
        )}

        {tab === 'favourites' && (
          favourites.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {favourites.map((id) => getVehicle(id)).filter(Boolean).map((v) => <VehicleCard key={v.id} vehicle={v} />)}
            </div>
          ) : (
            <EmptyState icon={Heart} title="No saved vehicles" text="Save vehicles you love and they’ll be waiting here for your next trip." action="Browse the Fleet" to="/fleet" />
          )
        )}

        {tab === 'profile' && <ProfileForm />}
      </section>

      {selectedBooking && <BookingModal booking={selectedBooking} onClose={() => setSelected(null)} />}
    </>
  )
}

function BookingGroup({ title, items, onView, empty, showCta }) {
  return (
    <div>
      <h2 className="mb-5 flex items-baseline gap-3 text-3xl font-semibold">{title} <span className="font-sans text-sm font-normal text-charcoal/50">{items.length}</span></h2>
      {items.length ? (
        <ul className="space-y-3">
          {items.map((b) => <BookingRow key={b.reference} booking={b} onView={onView} />)}
        </ul>
      ) : (
        <div className="flex flex-col items-start justify-between gap-4 border border-dashed border-ink/15 bg-white px-6 py-8 sm:flex-row sm:items-center">
          <p className="flex items-center gap-3 text-sm text-charcoal/60"><CarFront size={20} strokeWidth={1.3} className="text-gold" /> {empty}</p>
          {showCta && <Link to="/fleet" className="btn-outline !py-2.5">Browse Fleet</Link>}
        </div>
      )}
    </div>
  )
}

function BookingRow({ booking, onView }) {
  const vehicle = getVehicle(booking.vehicleId)
  const status = bookingStatus(booking)
  return (
    <li className="grid gap-4 border border-ink/[0.07] bg-white p-4 sm:grid-cols-[120px_1fr_auto] sm:items-center sm:p-5">
      <Img src={vehicle?.image} alt="" className="aspect-[16/10] w-full object-cover sm:w-[120px]" />
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-3">
          <p className="font-display text-2xl font-semibold">{booking.vehicleName}</p>
          <StatusBadge status={status} />
        </div>
        <div className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1 text-xs text-charcoal/60">
          <span className="font-semibold text-ink/80">{booking.reference}</span>
          <span className="flex items-center gap-1"><MapPin size={12} />{booking.pickupLocation}{booking.returnLocation !== booking.pickupLocation ? ` → ${booking.returnLocation}` : ''}</span>
          <span className="flex items-center gap-1"><CalendarDays size={12} />{formatDate(booking.pickupDate)} – {formatDate(booking.returnDate)}</span>
        </div>
      </div>
      <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end sm:gap-2">
        <span className="font-display text-2xl font-semibold">{formatNaira(booking.quote?.total)}</span>
        <button onClick={() => onView(booking.reference)} className="flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark hover:text-ink">
          View details <ArrowRight size={13} />
        </button>
      </div>
    </li>
  )
}

function BookingModal({ booking, onClose }) {
  const { cancelBooking } = useApp()
  const [confirming, setConfirming] = useState(false)
  const status = bookingStatus(booking)
  const cancellable = status === 'upcoming'

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="booking-modal-title">
      <div className="absolute inset-0 bg-ink/60" onClick={onClose} />
      <div className="animate-fade-up relative max-h-[92vh] w-full max-w-xl overflow-y-auto bg-cream">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-ink/10 bg-cream px-6 py-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-luxe text-gold-dark">{booking.reference}</p>
            <h2 id="booking-modal-title" className="text-3xl font-semibold">Booking details</h2>
          </div>
          <button onClick={onClose} aria-label="Close"><X size={22} /></button>
        </div>
        <div className="p-6">
          <div className="mb-4"><StatusBadge status={status} /></div>
          <BookingSummary booking={booking} />

          {status === 'cancelled' && booking.cancelledAt && (
            <p className="mt-6 text-sm text-charcoal/60">Cancelled on {new Date(booking.cancelledAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}.</p>
          )}

          {cancellable && (
            <div className="mt-8 border-t border-ink/10 pt-6">
              {confirming ? (
                <div className="border border-red-200 bg-red-50 p-5">
                  <p className="text-sm font-semibold text-red-800">Cancel this booking?</p>
                  <p className="mt-1 text-sm text-red-700/80">This demo booking will be marked as cancelled. This can’t be undone.</p>
                  <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                    <button onClick={() => { cancelBooking(booking.reference); setConfirming(false) }} className="btn bg-red-600 text-white hover:bg-red-700">Yes, cancel booking</button>
                    <button onClick={() => setConfirming(false)} className="btn-outline">Keep booking</button>
                  </div>
                </div>
              ) : (
                <button onClick={() => setConfirming(true)} className="text-sm font-semibold text-red-600 hover:text-red-800">Cancel booking</button>
              )}
            </div>
          )}
          {status === 'active' && <p className="mt-6 text-sm text-charcoal/60">This rental is in progress. Contact concierge to extend or modify it.</p>}
        </div>
      </div>
    </div>
  )
}

function ProfileForm() {
  const { user, updateUser, notify } = useApp()
  const [form, setForm] = useState({ firstName: user.firstName, lastName: user.lastName, email: user.email, phone: user.phone, city: user.city })
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(false)
  const set = (k) => (e) => { setForm((f) => ({ ...f, [k]: e.target.value })); setErrors((er) => ({ ...er, [k]: undefined })); setSaved(false) }

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (form.firstName.trim().length < 2) er.firstName = 'Required'
    if (form.lastName.trim().length < 2) er.lastName = 'Required'
    if (!isValidEmail(form.email)) er.email = 'Enter a valid email'
    if (!isValidPhone(form.phone)) er.phone = 'Enter a valid Nigerian phone number'
    setErrors(er)
    if (Object.keys(er).length) return
    updateUser(form)
    setSaved(true)
    notify('Profile updated')
  }

  const input = (k, label, type = 'text') => (
    <label>
      <span className="field-label">{label}</span>
      <input type={type} className={`field ${errors[k] ? 'field-error' : ''}`} value={form[k]} onChange={set(k)} />
      {errors[k] && <span className="error-text block">{errors[k]}</span>}
    </label>
  )

  return (
    <form onSubmit={submit} noValidate className="max-w-2xl border border-ink/[0.07] bg-white p-6 sm:p-8">
      <h2 className="text-3xl font-semibold">Profile information</h2>
      <p className="mt-1 text-sm text-charcoal/60">These details pre-fill your future bookings.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {input('firstName', 'First name')}
        {input('lastName', 'Last name')}
        {input('email', 'Email', 'email')}
        {input('phone', 'Phone', 'tel')}
        <label className="sm:col-span-2">
          <span className="field-label">Home city</span>
          <select className="field" value={form.city} onChange={set('city')}>
            {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
          </select>
        </label>
      </div>
      <div className="mt-6 flex items-center gap-4">
        <button className="btn-dark">Save Changes</button>
        {saved && <span className="flex items-center gap-1 text-sm text-emerald-700"><Check size={15} /> Saved</span>}
      </div>
    </form>
  )
}
