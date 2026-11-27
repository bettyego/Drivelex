import { getVehicle } from '../data/vehicles'
import { RENTAL_TYPES, formatDate, formatNaira, formatTime } from '../utils/helpers'

/** Detail list of a stored booking, shared by confirmation page and dashboard modal. */
export default function BookingSummary({ booking }) {
  const vehicle = getVehicle(booking.vehicleId)
  const q = booking.quote || {}
  const rows = [
    ['Vehicle', booking.vehicleName],
    ['Rental type', RENTAL_TYPES.find((t) => t.id === booking.rentalType)?.label || '—'],
    ['Pickup', `${booking.pickupLocation} · ${formatDate(booking.pickupDate)}, ${formatTime(booking.pickupTime)}`],
    ['Return', `${booking.returnLocation} · ${formatDate(booking.returnDate)}, ${formatTime(booking.returnTime)}`],
    ['Duration', `${q.days} day${q.days > 1 ? 's' : ''}`],
    ['Customer', `${booking.customer?.firstName} ${booking.customer?.lastName}`],
    ['Email', booking.customer?.email],
    ['Phone', booking.customer?.phone],
    ...(booking.flight ? [['Flight', booking.flight]] : []),
    ...(booking.notes ? [['Requests', booking.notes]] : []),
  ]
  return (
    <div>
      <dl className="divide-y divide-ink/[0.07]">
        {rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[100px_1fr] gap-3 py-3 text-sm sm:grid-cols-[130px_1fr]">
            <dt className="text-charcoal/55">{k}</dt>
            <dd className="min-w-0 break-words font-medium">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 space-y-2 border-t border-ink/10 pt-4 text-sm">
        <div className="flex justify-between"><span className="text-charcoal/60">Vehicle hire</span><span>{formatNaira(q.base)}</span></div>
        {q.serviceFee > 0 && <div className="flex justify-between"><span className="text-charcoal/60">{q.serviceLabel} service</span><span>{formatNaira(q.serviceFee)}</span></div>}
        {q.oneWay > 0 && <div className="flex justify-between"><span className="text-charcoal/60">One-way fee</span><span>{formatNaira(q.oneWay)}</span></div>}
        <div className="flex justify-between"><span className="text-charcoal/60">VAT (7.5%)</span><span>{formatNaira(q.vat)}</span></div>
        <div className="flex items-end justify-between border-t border-ink/10 pt-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">Total</span>
          <span className="font-display text-3xl font-semibold">{formatNaira(q.total)}</span>
        </div>
        {vehicle && <p className="text-[11px] text-charcoal/50">Refundable deposit: {formatNaira(vehicle.deposit)} (self-drive)</p>}
      </div>
    </div>
  )
}
