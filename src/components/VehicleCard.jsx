import { Link } from 'react-router-dom'
import { Heart, Users, Fuel, Cog, Star } from 'lucide-react'
import { Img, StatusBadge } from './ui'
import { useApp } from '../context/AppContext'
import { formatNaira } from '../utils/helpers'

export default function VehicleCard({ vehicle, query = '' }) {
  const { isFavourite, toggleFavourite } = useApp()
  const saved = isFavourite(vehicle.id)
  const booked = vehicle.status === 'Booked'
  const bookHref = `/book?vehicle=${vehicle.id}${query ? `&${query}` : ''}`

  return (
    <article className="group flex flex-col border border-ink/[0.07] bg-white transition-shadow duration-500 hover:shadow-[0_24px_50px_-28px_rgba(17,17,17,0.35)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-mist">
        <Link to={`/fleet/${vehicle.id}`} aria-label={`View ${vehicle.name}`}>
          <Img src={vehicle.image} alt={vehicle.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
        </Link>
        <div className="absolute left-4 top-4">
          <StatusBadge status={vehicle.status} className="bg-white/95" />
        </div>
        <button
          onClick={() => toggleFavourite(vehicle.id)}
          className={`absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 transition-colors hover:bg-white ${saved ? 'text-gold-dark' : 'text-ink/60 hover:text-ink'}`}
          aria-label={saved ? `Remove ${vehicle.name} from favourites` : `Save ${vehicle.name}`}
          aria-pressed={saved}
        >
          <Heart size={16} strokeWidth={1.8} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal/50">
          <span>{vehicle.category}</span>
          <span className="flex items-center gap-1 text-ink/70">
            <Star size={12} className="fill-gold text-gold" /> {vehicle.rating}
          </span>
        </div>
        <Link to={`/fleet/${vehicle.id}`}>
          <h3 className="mt-2 text-[26px] font-semibold leading-tight transition-colors hover:text-gold-dark">
            {vehicle.brand} <span className="font-medium text-charcoal/70">{vehicle.model}</span>
          </h3>
        </Link>

        <ul className="mt-5 grid grid-cols-3 border-y border-ink/[0.07] py-4 text-xs text-charcoal/70">
          <li className="flex items-center gap-1.5"><Cog size={14} strokeWidth={1.6} className="text-gold-dark" />{vehicle.transmission}</li>
          <li className="flex items-center justify-center gap-1.5"><Users size={14} strokeWidth={1.6} className="text-gold-dark" />{vehicle.seats} seats</li>
          <li className="flex items-center justify-end gap-1.5"><Fuel size={14} strokeWidth={1.6} className="text-gold-dark" />{vehicle.fuel}</li>
        </ul>

        <div className="mt-5 flex items-end justify-between gap-2">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal/50">From</p>
            <p className="font-display text-3xl font-semibold leading-none">
              {formatNaira(vehicle.price)}
              <span className="ml-1 font-sans text-xs font-normal text-charcoal/50">/ day</span>
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-2">
          <Link to={`/fleet/${vehicle.id}`} className="btn-outline !px-3 !py-3 !text-[11px]">View Details</Link>
          {booked ? (
            <span className="btn !cursor-not-allowed bg-mist !px-3 !py-3 !text-[11px] text-charcoal/40" aria-disabled="true">Unavailable</span>
          ) : (
            <Link to={bookHref} className="btn-dark !px-3 !py-3 !text-[11px]">Book Now</Link>
          )}
        </div>
      </div>
    </article>
  )
}
