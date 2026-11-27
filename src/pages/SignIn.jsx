import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Info } from 'lucide-react'
import { Img } from '../components/ui'
import { useApp, DEMO_CUSTOMER } from '../context/AppContext'
import { isValidEmail } from '../utils/helpers'
import { imageUrl } from '../data/vehicles'

export default function SignIn() {
  const { signIn, notify } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})

  const set = (k) => (e) => { setForm((f) => ({ ...f, [k]: e.target.value })); setErrors((er) => ({ ...er, [k]: undefined })) }

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!isValidEmail(form.email)) er.email = 'Enter a valid email address'
    if (form.password.length < 6) er.password = 'Password must be at least 6 characters'
    setErrors(er)
    if (Object.keys(er).length) return
    const local = form.email.split('@')[0].split(/[._-]/).filter(Boolean)
    const cap = (s = '') => s.charAt(0).toUpperCase() + s.slice(1)
    signIn({ email: form.email.trim(), firstName: cap(local[0]) || 'Guest', lastName: cap(local[1]) || 'Client', memberSince: new Date().toISOString().slice(0, 10), tier: 'Member' })
    notify('Signed in successfully')
    navigate('/dashboard')
  }

  const demo = () => {
    signIn(DEMO_CUSTOMER)
    notify(`Welcome back, ${DEMO_CUSTOMER.firstName}`)
    navigate('/dashboard')
  }

  return (
    <section className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden bg-ink lg:block">
        <Img src={imageUrl('photo-1544636331-e26879cd4d9b', 1400)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
        <div className="absolute bottom-16 left-12 right-12 text-white">
          <p className="eyebrow">Members</p>
          <p className="mt-3 font-display text-5xl font-semibold leading-tight">Your journeys, saved and effortless.</p>
        </div>
      </div>
      <div className="flex items-center px-4 pb-16 pt-32 sm:px-10">
        <div className="mx-auto w-full max-w-md">
          <h1 className="text-5xl font-semibold">Sign in</h1>
          <p className="mt-2 text-sm text-charcoal/60">Access your bookings, saved vehicles and profile.</p>

          <p className="mt-6 flex items-start gap-2 border border-gold/40 bg-gold/5 px-4 py-3 text-xs text-charcoal/75">
            <Info size={15} className="mt-px shrink-0 text-gold-dark" />
            Demo authentication — any valid email and a 6+ character password will sign you in. Nothing is sent to a server.
          </p>

          <form onSubmit={submit} noValidate className="mt-8 space-y-4">
            <label className="block">
              <span className="field-label">Email</span>
              <input type="email" className={`field ${errors.email ? 'field-error' : ''}`} value={form.email} onChange={set('email')} autoComplete="email" />
              {errors.email && <span className="error-text block">{errors.email}</span>}
            </label>
            <label className="block">
              <span className="field-label">Password</span>
              <input type="password" className={`field ${errors.password ? 'field-error' : ''}`} value={form.password} onChange={set('password')} autoComplete="current-password" />
              {errors.password && <span className="error-text block">{errors.password}</span>}
            </label>
            <button className="btn-dark w-full">Sign In</button>
          </form>
          <div className="my-6 flex items-center gap-4 text-xs uppercase tracking-luxe text-charcoal/40"><span className="h-px flex-1 bg-ink/10" />or<span className="h-px flex-1 bg-ink/10" /></div>
          <button onClick={demo} className="btn-outline w-full">Continue as Demo Customer</button>
          <p className="mt-8 text-center text-sm text-charcoal/60">New to DriveLux? <Link to="/book" className="font-semibold text-ink underline-offset-4 hover:underline">Make your first booking</Link></p>
        </div>
      </div>
    </section>
  )
}
