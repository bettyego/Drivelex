import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X, CarFront, MapPin, CalendarDays } from 'lucide-react'
import VehicleCard from '../components/VehicleCard'
import { PageHeader } from '../components/ui'
import { vehicles, CATEGORIES, imageUrl } from '../data/vehicles'
import { LOCATIONS, formatDate, formatTime, rentalDays } from '../utils/helpers'

const PRICE_RANGES = [
  { id: 'all', label: 'Any price', min: 0, max: Infinity },
  { id: 'under-100', label: 'Under ₦100,000', min: 0, max: 99999 },
  { id: '100-250', label: '₦100,000 – ₦250,000', min: 100000, max: 250000 },
  { id: '250-400', label: '₦250,001 – ₦400,000', min: 250001, max: 400000 },
  { id: 'over-400', label: 'Over ₦400,000', min: 400001, max: Infinity },
]

const SORTS = {
  popular: { label: 'Most popular', fn: (a, b) => b.popularity - a.popularity },
  'price-asc': { label: 'Price: low to high', fn: (a, b) => a.price - b.price },
  'price-desc': { label: 'Price: high to low', fn: (a, b) => b.price - a.price },
  rating: { label: 'Top rated', fn: (a, b) => b.rating - a.rating || b.trips - a.trips },
}

const DEFAULTS = { q: '', category: 'all', price: 'all', transmission: 'all', seats: 'all', location: 'all', sort: 'popular' }
const TRIP_KEYS = ['pickupLocation', 'returnLocation', 'pickupDate', 'returnDate', 'pickupTime', 'returnTime']

export default function Fleet() {
  const [params, setParams] = useSearchParams()
  const [showFilters, setShowFilters] = useState(false)

  const filters = Object.fromEntries(Object.keys(DEFAULTS).map((k) => [k, params.get(k) ?? DEFAULTS[k]]))
  if (filters.location === 'all' && params.get('pickupLocation')) filters.location = params.get('pickupLocation')

  const trip = Object.fromEntries(TRIP_KEYS.map((k) => [k, params.get(k)]).filter(([, v]) => v))
  const hasTrip = trip.pickupLocation && trip.pickupDate && trip.returnDate
  const tripQuery = new URLSearchParams(trip).toString()
  const days = hasTrip ? rentalDays(trip.pickupDate, trip.pickupTime, trip.returnDate, trip.returnTime) : 0

  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (value === DEFAULTS[key] || value === '') next.delete(key)
    else next.set(key, value)
    if (key === 'location' && value === 'all') next.set('location', 'all')
    setParams(next, { replace: true })
  }

  const reset = () => setParams(new URLSearchParams(trip), { replace: true })
  const clearTrip = () => {
    const next = new URLSearchParams(params)
    TRIP_KEYS.forEach((k) => next.delete(k))
    next.delete('location')
    setParams(next, { replace: true })
  }

  const results = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.id === filters.price) || PRICE_RANGES[0]
    const q = filters.q.trim().toLowerCase()
    return vehicles
      .filter((v) => !q || `${v.name} ${v.category} ${v.year}`.toLowerCase().includes(q))
      .filter((v) => filters.category === 'all' || v.category === filters.category)
      .filter((v) => v.price >= range.min && v.price <= range.max)
      .filter((v) => filters.transmission === 'all' || v.transmission === filters.transmission)
      .filter((v) => filters.seats === 'all' || (filters.seats === '7' ? v.seats >= 7 : v.seats <= 5))
      .filter((v) => filters.location === 'all' || v.locations.includes(filters.location))
      .sort(SORTS[filters.sort]?.fn || SORTS.popular.fn)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params])

  const activeCount = ['category', 'price', 'transmission', 'seats'].filter((k) => filters[k] !== 'all').length + (filters.q ? 1 : 0) + (filters.location !== 'all' ? 1 : 0)

  const Select = ({ label, k, options }) => (
    <label className="block">
      <span className="field-label">{label}</span>
      <select className="field" value={filters[k]} onChange={(e) => update(k, e.target.value)}>
        {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
      </select>
    </label>
  )

  const filterPanel = (
    <div className="space-y-5">
      <Select label="Location" k="location" options={[['all', 'All cities'], ...LOCATIONS.map((l) => [l, l])]} />
      <Select label="Vehicle category" k="category" options={[['all', 'All categories'], ...CATEGORIES.map((c) => [c, c])]} />
      <Select label="Price per day" k="price" options={PRICE_RANGES.map((r) => [r.id, r.label])} />
      <Select label="Transmission" k="transmission" options={[['all', 'Any transmission'], ['Automatic', 'Automatic'], ['Manual', 'Manual']]} />
      <Select label="Number of seats" k="seats" options={[['all', 'Any'], ['5', 'Up to 5 seats'], ['7', '7 seats']]} />
      {activeCount > 0 && (
        <button onClick={reset} className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark hover:text-ink">
          Clear all filters
        </button>
      )}
    </div>
  )

  return (
    <>
      <PageHeader
        eyebrow="Our Fleet"
        title="The DriveLux collection."
        text="Twelve meticulously maintained vehicles — from executive sedans to full-size luxury SUVs — available across four cities."
        image={imageUrl('photo-1503376780353-7e6692767b70', 1800)}
      />

      <section className="container-site py-12 sm:py-16">
        {hasTrip && (
          <div className="mb-8 flex flex-col gap-4 border border-gold/40 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <span className="flex items-center gap-2"><MapPin size={15} className="text-gold-dark" />{trip.pickupLocation}{trip.returnLocation && trip.returnLocation !== trip.pickupLocation ? ` → ${trip.returnLocation}` : ''}</span>
              <span className="flex items-center gap-2"><CalendarDays size={15} className="text-gold-dark" />{formatDate(trip.pickupDate)} {formatTime(trip.pickupTime)} — {formatDate(trip.returnDate)} {formatTime(trip.returnTime)}</span>
              {days > 0 && <span className="font-semibold">{days} day{days > 1 ? 's' : ''}</span>}
            </div>
            <button onClick={clearTrip} className="flex items-center gap-1 self-start text-xs font-semibold uppercase tracking-[0.14em] text-charcoal/60 hover:text-ink sm:self-auto">
              <X size={14} /> Clear trip
            </button>
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" />
            <input
              type="search"
              value={filters.q}
              onChange={(e) => update('q', e.target.value)}
              placeholder="Search by brand or model — e.g. Range Rover, Camry"
              className="field !py-3.5 !pl-11"
              aria-label="Search vehicles"
            />
          </div>
          <div className="flex gap-3">
            <button onClick={() => setShowFilters(true)} className="btn-outline flex-1 !py-3.5 lg:hidden">
              <SlidersHorizontal size={16} /> Filters {activeCount > 0 && `(${activeCount})`}
            </button>
            <select value={filters.sort} onChange={(e) => update('sort', e.target.value)} className="field !w-auto flex-1 !py-3.5 sm:flex-none" aria-label="Sort vehicles">
              {Object.entries(SORTS).map(([k, s]) => <option key={k} value={k}>{s.label}</option>)}
            </select>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[260px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <p className="mb-5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-luxe"><SlidersHorizontal size={14} /> Refine</p>
              {filterPanel}
            </div>
          </aside>

          <div>
            <p className="mb-6 text-sm text-charcoal/60">
              Showing <strong className="text-ink">{results.length}</strong> of {vehicles.length} vehicles
            </p>
            {results.length ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((v) => <VehicleCard key={v.id} vehicle={v} query={tripQuery} />)}
              </div>
            ) : (
              <div className="flex flex-col items-center border border-dashed border-ink/15 bg-white px-6 py-20 text-center">
                <CarFront size={36} strokeWidth={1.2} className="text-gold" />
                <h3 className="mt-4 text-2xl font-semibold">No vehicles match your search</h3>
                <p className="mt-2 max-w-sm text-sm text-charcoal/60">Try widening the price range, choosing another city or clearing your filters.</p>
                <button onClick={reset} className="btn-dark mt-6">Clear filters</button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile filter drawer */}
      <div className={`fixed inset-0 z-[60] lg:hidden ${showFilters ? 'visible' : 'invisible'}`}>
        <div className={`absolute inset-0 bg-ink/50 transition-opacity ${showFilters ? 'opacity-100' : 'opacity-0'}`} onClick={() => setShowFilters(false)} />
        <div className={`absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-cream transition-transform duration-300 ${showFilters ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex items-center justify-between border-b border-ink/10 p-5">
            <p className="font-display text-2xl font-semibold">Filters</p>
            <button onClick={() => setShowFilters(false)} aria-label="Close filters"><X size={22} /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-5">{filterPanel}</div>
          <div className="border-t border-ink/10 p-5">
            <button onClick={() => setShowFilters(false)} className="btn-dark w-full">Show {results.length} vehicles</button>
          </div>
        </div>
      </div>

      <section className="bg-ink py-16 text-white">
        <div className="container-site flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">Need several vehicles or a long-term arrangement?</h2>
            <p className="mt-2 text-sm text-white/60">Our corporate team builds tailored fleet packages for organisations and events.</p>
          </div>
          <Link to="/contact" className="btn-gold shrink-0">Speak to Concierge</Link>
        </div>
      </section>
    </>
  )
}
