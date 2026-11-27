import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CheckCircle2, Copy, Printer, Phone, FileText, KeyRound } from 'lucide-react'
import { Img, StatusBadge } from '../components/ui'
import BookingSummary from '../components/BookingSummary'
import NotFound from './NotFound'
import { useApp } from '../context/AppContext'
import { getVehicle } from '../data/vehicles'
import { bookingStatus } from '../utils/helpers'

export default function Confirmation() {
  const { reference } = useParams()
  const { bookings } = useApp()
  const [copied, setCopied] = useState(false)
  const booking = bookings.find((b) => b.reference === reference)
  if (!booking) return <NotFound title="Booking not found" text="We couldn’t find a booking with that reference on this device." />
  const vehicle = getVehicle(booking.vehicleId)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(booking.reference)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <>
      <div className="h-20 bg-ink" />
      <section className="bg-ink pb-24 pt-14 text-white">
        <div className="container-site text-center">
          <CheckCircle2 size={52} strokeWidth={1.2} className="mx-auto text-gold" />
          <p className="eyebrow mt-6">Reservation received</p>
          <h1 className="mx-auto mt-3 max-w-2xl text-5xl font-semibold leading-tight sm:text-6xl">Thank you, {booking.customer.firstName}.</h1>
          <p className="mx-auto mt-4 max-w-lg text-[15px] text-white/65">
            Your {booking.vehicleName} is reserved. A confirmation has been sent to <span className="break-all text-white">{booking.customer.email}</span> (demo — no email is actually sent).
          </p>
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-3 border border-gold/40 px-6 py-4">
            <span className="text-[11px] uppercase tracking-luxe text-white/60">Booking reference</span>
            <span className="font-display text-3xl font-semibold tracking-wider text-gold">{booking.reference}</span>
            <button onClick={copy} className="flex items-center gap-1 text-xs text-white/70 hover:text-white" aria-label="Copy reference">
              <Copy size={14} /> {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
      </section>

      <section className="container-site -mt-12 grid gap-8 pb-20 lg:grid-cols-[1.4fr_1fr]">
        <div className="border border-ink/[0.07] bg-white p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-3xl font-semibold">Booking summary</h2>
            <StatusBadge status={bookingStatus(booking)} />
          </div>
          {vehicle && <Img src={vehicle.image} alt={vehicle.name} className="mt-6 aspect-[16/7] w-full object-cover" />}
          <div className="mt-4"><BookingSummary booking={booking} /></div>
        </div>

        <div className="space-y-6">
          <div className="border border-ink/[0.07] bg-white p-6 sm:p-8">
            <h3 className="text-2xl font-semibold">What happens next</h3>
            <ol className="mt-5 space-y-5">
              {[
                [Phone, 'Concierge call', 'A DriveLux concierge will call within 2 hours to confirm your pickup details.'],
                [FileText, 'Bring your documents', 'Valid driver’s licence and government ID for self-drive rentals.'],
                [KeyRound, 'Collect & go', 'Your vehicle will be detailed and waiting at the agreed time.'],
              ].map(([Icon, t, d]) => (
                <li key={t} className="flex gap-4">
                  <Icon size={20} strokeWidth={1.4} className="mt-0.5 shrink-0 text-gold-dark" />
                  <div><p className="text-sm font-semibold">{t}</p><p className="text-sm text-charcoal/60">{d}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid gap-3">
            <Link to="/dashboard?tab=bookings" className="btn-dark">View in Dashboard</Link>
            <button onClick={() => window.print()} className="btn-outline"><Printer size={16} /> Print Confirmation</button>
            <Link to="/fleet" className="btn text-ink/70 hover:text-ink">Continue Browsing</Link>
          </div>
        </div>
      </section>
    </>
  )
}
