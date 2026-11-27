import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, MessageCircle, Plus, Minus, CheckCircle2, Info } from 'lucide-react'
import { PageHeader } from '../components/ui'
import { CONTACT, faqs, offices } from '../data/content'
import { isValidEmail, readStorage, writeStorage } from '../utils/helpers'
import { imageUrl } from '../data/vehicles'

const SUBJECTS = ['General enquiry', 'Booking assistance', 'Corporate rentals', 'Event transportation', 'Feedback']
const EMPTY = { name: '', email: '', phone: '', subject: SUBJECTS[0], message: '' }

export default function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [open, setOpen] = useState(0)

  const set = (k) => (e) => { setForm((f) => ({ ...f, [k]: e.target.value })); setErrors((er) => ({ ...er, [k]: undefined })) }

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (form.name.trim().length < 2) er.name = 'Please enter your name'
    if (!isValidEmail(form.email)) er.email = 'Please enter a valid email address'
    if (form.message.trim().length < 10) er.message = 'Please write a message of at least 10 characters'
    setErrors(er)
    if (Object.keys(er).length) return
    writeStorage('drivelux_messages', [...readStorage('drivelux_messages', []), { ...form, sentAt: new Date().toISOString() }])
    setSent(form.name.trim().split(' ')[0])
    setForm(EMPTY)
  }

  const cls = (k) => `field ${errors[k] ? 'field-error' : ''}`

  return (
    <>
      <PageHeader eyebrow="Contact" title="Our concierge is at your service." text="Questions, special requests or corporate enquiries — we usually respond within two business hours." image={imageUrl('photo-1552519507-da3b142c6e3d', 1800)} />

      <div className="container-site pt-10">
        <p className="flex items-start gap-2 border border-gold/40 bg-gold/5 px-4 py-3 text-xs text-charcoal/75">
          <Info size={15} className="mt-px shrink-0 text-gold-dark" />
          Demo project: phone numbers, email and addresses below are placeholders and do not belong to a real business.
        </p>
      </div>

      <section className="container-site grid gap-12 py-14 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div className="space-y-10">
          <ul className="space-y-6">
            {[
              [Phone, 'Phone', CONTACT.phone],
              [MessageCircle, 'WhatsApp', CONTACT.whatsapp],
              [Mail, 'Email', CONTACT.email],
            ].map(([Icon, l, v]) => (
              <li key={l} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-ink text-gold"><Icon size={18} strokeWidth={1.5} /></span>
                <div className="min-w-0"><p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal/50">{l}</p><p className="mt-0.5 break-all font-medium">{v}</p></div>
              </li>
            ))}
          </ul>

          <div>
            <h3 className="flex items-center gap-2 text-2xl font-semibold"><MapPin size={18} className="text-gold-dark" /> Our offices</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {offices.map((o) => (
                <li key={o.city} className="border border-ink/[0.07] bg-white p-4">
                  <p className="font-semibold">{o.city}</p>
                  <p className="text-xs text-charcoal/55">{o.area}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-2xl font-semibold"><Clock size={18} className="text-gold-dark" /> Business hours</h3>
            <dl className="mt-4 space-y-2 text-sm">
              {[['Monday – Friday', '7:00 AM – 9:00 PM'], ['Saturday', '8:00 AM – 8:00 PM'], ['Sunday & holidays', '10:00 AM – 6:00 PM'], ['Concierge & roadside', '24 hours, 7 days']].map(([d, h]) => (
                <div key={d} className="flex justify-between gap-4 border-b border-ink/[0.07] pb-2"><dt className="text-charcoal/60">{d}</dt><dd className="font-medium">{h}</dd></div>
              ))}
            </dl>
          </div>
        </div>

        <div className="border border-ink/[0.07] bg-white p-6 sm:p-10">
          {sent ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
              <CheckCircle2 size={48} strokeWidth={1.2} className="text-gold-dark" />
              <h2 className="mt-5 text-4xl font-semibold">Message received{sent ? `, ${sent}` : ''}.</h2>
              <p className="mt-3 max-w-sm text-sm text-charcoal/60">Thank you for reaching out. A member of our concierge team will reply shortly. (Demo — saved locally.)</p>
              <button onClick={() => setSent(false)} className="btn-outline mt-8">Send another message</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <h2 className="text-4xl font-semibold">Send us a message</h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <label>
                  <span className="field-label">Full name *</span>
                  <input className={cls('name')} value={form.name} onChange={set('name')} autoComplete="name" />
                  {errors.name && <span className="error-text block">{errors.name}</span>}
                </label>
                <label>
                  <span className="field-label">Email *</span>
                  <input type="email" className={cls('email')} value={form.email} onChange={set('email')} autoComplete="email" />
                  {errors.email && <span className="error-text block">{errors.email}</span>}
                </label>
                <label>
                  <span className="field-label">Phone (optional)</span>
                  <input type="tel" className="field" value={form.phone} onChange={set('phone')} autoComplete="tel" />
                </label>
                <label>
                  <span className="field-label">Subject</span>
                  <select className="field" value={form.subject} onChange={set('subject')}>
                    {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </label>
                <label className="sm:col-span-2">
                  <span className="field-label">Message *</span>
                  <textarea rows={6} className={`${cls('message')} resize-none`} value={form.message} onChange={set('message')} maxLength={1000} />
                  {errors.message && <span className="error-text block">{errors.message}</span>}
                </label>
              </div>
              <button className="btn-dark mt-6 w-full sm:w-auto">Send Message</button>
            </form>
          )}
        </div>
      </section>

      <section className="bg-mist py-20 lg:py-24">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Frequently asked questions.</h2>
          </div>
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {faqs.map((f, i) => (
              <li key={f.q}>
                <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 py-5 text-left" aria-expanded={open === i}>
                  <span className="font-display text-xl font-semibold sm:text-2xl">{f.q}</span>
                  {open === i ? <Minus size={18} className="shrink-0 text-gold-dark" /> : <Plus size={18} className="shrink-0 text-gold-dark" />}
                </button>
                <div className={`grid transition-all duration-300 ${open === i ? 'grid-rows-[1fr] pb-5' : 'grid-rows-[0fr]'}`}>
                  <p className="overflow-hidden text-sm leading-relaxed text-charcoal/70">{f.a}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
