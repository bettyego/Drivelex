import { Link } from 'react-router-dom'

export default function Logo({ light = false, onClick }) {
  return (
    <Link to="/" onClick={onClick} className="group inline-flex items-baseline gap-0.5" aria-label="DriveLux home">
      <span className={`font-display text-[26px] font-semibold leading-none tracking-wide ${light ? 'text-white' : 'text-ink'}`}>
        Drive
      </span>
      <span className="font-display text-[26px] font-semibold italic leading-none text-gold">Lux</span>
    </Link>
  )
}
