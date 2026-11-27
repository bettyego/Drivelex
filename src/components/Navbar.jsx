import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, UserRound, Heart } from 'lucide-react'
import Logo from './Logo'
import { useApp } from '../context/AppContext'

const links = [
  { to: '/', label: 'Home' },
  { to: '/fleet', label: 'Our Fleet' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const { favourites, user } = useApp()
  const transparent = pathname === '/' && !scrolled && !open

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => (document.body.style.overflow = '')
  }, [open])

  const linkClass = ({ isActive }) =>
    `relative py-2 text-[13px] font-medium tracking-wide transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:bg-gold after:transition-all after:duration-300 ${
      isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'
    } ${transparent ? 'text-white/90 hover:text-white' : 'text-ink/80 hover:text-ink'}`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        transparent ? 'bg-transparent' : 'border-b border-ink/5 bg-cream/95 backdrop-blur'
      }`}
    >
      <nav className="container-site flex h-20 items-center justify-between gap-6">
        <Logo light={transparent} />

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.to === '/'} className={linkClass}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-5 lg:flex">
          <Link to="/dashboard?tab=favourites" className={`relative ${transparent ? 'text-white' : 'text-ink'}`} aria-label="Saved vehicles">
            <Heart size={19} strokeWidth={1.6} />
            {favourites.length > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-ink">
                {favourites.length}
              </span>
            )}
          </Link>
          <Link to={user ? '/dashboard' : '/signin'} className={`flex items-center gap-2 text-[13px] font-medium ${transparent ? 'text-white' : 'text-ink'}`}>
            <UserRound size={18} strokeWidth={1.6} />
            {user ? 'My Account' : 'Sign In'}
          </Link>
          <Link to="/book" className="btn-gold !px-5 !py-3">
            Book a Car
          </Link>
        </div>

        <button
          className={`lg:hidden ${transparent ? 'text-white' : 'text-ink'}`}
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`fixed inset-x-0 bottom-0 top-20 bg-cream transition-all duration-300 lg:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}>
        <div className="container-site flex h-full flex-col overflow-y-auto pb-10 pt-6">
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) => `block py-4 font-display text-2xl ${isActive ? 'text-gold-dark' : 'text-ink'}`}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to="/dashboard" className="flex items-center justify-between py-4 font-display text-2xl">
                My Account
                <span className="font-sans text-xs uppercase tracking-luxe text-ink/50">{favourites.length} saved</span>
              </NavLink>
            </li>
          </ul>
          <div className="mt-8 grid gap-3">
            <Link to="/book" className="btn-gold w-full">Book a Car</Link>
            <Link to="/signin" className="btn-outline w-full">{user ? 'Switch Account' : 'Sign In'}</Link>
          </div>
        </div>
      </div>
    </header>
  )
}
