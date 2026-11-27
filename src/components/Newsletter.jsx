import { useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { isValidEmail, readStorage, writeStorage } from '../utils/helpers'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (!isValidEmail(email)) return setError('Please enter a valid email address.')
    const list = readStorage('drivelux_newsletter', [])
    if (!list.includes(email.trim().toLowerCase())) writeStorage('drivelux_newsletter', [...list, email.trim().toLowerCase()])
    setDone(true)
    setError('')
  }

  return (
    <section className="bg-mist py-20 sm:py-24">
      <div className="container-site grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow">The DriveLux Journal</p>
          <h2 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">Private offers, delivered quietly.</h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-charcoal/70">
            Be first to hear about new arrivals in the fleet, seasonal rates and member-only experiences. One considered email a month.
          </p>
        </div>
        {done ? (
          <div className="flex items-start gap-4 border border-gold/40 bg-white p-6">
            <CheckCircle2 className="mt-0.5 shrink-0 text-gold-dark" />
            <div>
              <p className="font-display text-2xl font-semibold">You’re on the list.</p>
              <p className="mt-1 text-sm text-charcoal/65">We’ve saved <strong className="break-all">{email}</strong>. Expect your first edition soon.</p>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError('') }}
                placeholder="Your email address"
                className={`field flex-1 !py-4 ${error ? 'field-error' : ''}`}
                aria-label="Email address"
              />
              <button className="btn-dark !py-4">Subscribe <ArrowRight size={16} /></button>
            </div>
            {error && <p className="error-text">{error}</p>}
            <p className="mt-3 text-xs text-charcoal/50">By subscribing you agree to receive marketing emails. Unsubscribe anytime.</p>
          </form>
        )}
      </div>
    </section>
  )
}
