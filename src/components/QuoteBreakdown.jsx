import { formatNaira } from '../utils/helpers'

export default function QuoteBreakdown({ quote, vehicle, dark = false }) {
  if (!quote) return null
  const muted = dark ? 'text-white/60' : 'text-charcoal/60'
  const Row = ({ label, value }) => (
    <div className="flex justify-between gap-4 text-sm">
      <span className={muted}>{label}</span>
      <span>{value}</span>
    </div>
  )
  return (
    <div className="space-y-2.5">
      <Row label={`${formatNaira(vehicle.price)} × ${quote.days} day${quote.days > 1 ? 's' : ''}`} value={formatNaira(quote.base)} />
      {quote.serviceFee > 0 && <Row label={`${quote.serviceLabel} service`} value={formatNaira(quote.serviceFee)} />}
      {quote.oneWay > 0 && <Row label="One-way inter-city fee" value={formatNaira(quote.oneWay)} />}
      <Row label="VAT (7.5%)" value={formatNaira(quote.vat)} />
      <div className={`mt-3 flex items-end justify-between gap-4 border-t pt-4 ${dark ? 'border-white/15' : 'border-ink/10'}`}>
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">Estimated total</span>
        <span className="font-display text-3xl font-semibold leading-none">{formatNaira(quote.total)}</span>
      </div>
      <p className={`text-[11px] ${muted}`}>Refundable deposit of {formatNaira(vehicle.deposit)} held at pickup (self-drive). No payment taken online.</p>
    </div>
  )
}
