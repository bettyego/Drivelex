import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin } from 'lucide-react'
import Logo from './Logo'
import { CONTACT } from '../data/content'
import { LOCATIONS } from '../utils/helpers'

const columns = [
  {
    title: 'Explore',
    links: [
      ['Our Fleet', '/fleet'],
      ['Services', '/services'],
      ['About Us', '/about'],
      ['Contact', '/contact'],
    ],
  },
  {
    title: 'Services',
    links: [
      ['Self-Drive Rentals', '/services#self-drive'],
      ['Chauffeur-Driven', '/services#chauffeur'],
      ['Airport Transfers', '/services#airport'],
      ['Corporate Rentals', '/services#corporate'],
      ['Event Transportation', '/services#event'],
    ],
  },
  {
    title: 'Account',
    links: [
      ['Sign In', '/signin'],
      ['My Dashboard', '/dashboard'],
      ['Saved Vehicles', '/dashboard?tab=favourites'],
      ['Book a Car', '/book'],
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr] lg:py-20">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            Premium Mobility. Effortless Journeys. Luxury car rental, chauffeur and executive transportation across Nigeria.
          </p>
          <p className="mt-6 text-[11px] uppercase tracking-luxe text-gold">{LOCATIONS.join(' · ')}</p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="font-sans text-[11px] font-semibold uppercase tracking-luxe text-white">{col.title}</h4>
            <ul className="mt-5 space-y-3 text-sm">
              {col.links.map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className="transition-colors hover:text-gold">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="font-sans text-[11px] font-semibold uppercase tracking-luxe text-white">Concierge</h4>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex gap-3"><Phone size={16} className="mt-0.5 shrink-0 text-gold" />{CONTACT.phone}</li>
            <li className="flex gap-3 break-all"><Mail size={16} className="mt-0.5 shrink-0 text-gold" />{CONTACT.email}</li>
            <li className="flex gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-gold" />Central Business District, Abuja (demo)</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} DriveLux Mobility. Portfolio demonstration — not a real business.</p>
          <p>Contact details shown are placeholders.</p>
        </div>
      </div>
    </footer>
  )
}
