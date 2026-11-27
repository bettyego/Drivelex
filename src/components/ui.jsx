import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, AlertCircle, ImageOff } from 'lucide-react'
import { useApp } from '../context/AppContext'

/** Image with a graceful fallback if the remote photo fails to load. */
export function Img({ src, alt, className = '', ...rest }) {
  const [failed, setFailed] = useState(false)
  if (failed || !src) {
    return (
      <div className={`flex items-center justify-center bg-charcoal text-white/30 ${className}`} role="img" aria-label={alt}>
        <ImageOff size={28} strokeWidth={1.2} />
      </div>
    )
  }
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className} {...rest} />
}

export function SectionHeading({ eyebrow, title, text, align = 'left', light = false, action }) {
  const centered = align === 'center'
  return (
    <div className={`flex flex-col gap-6 ${centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'}`}>
      <div className={centered ? 'max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className={`mt-3 text-4xl font-semibold leading-[1.05] sm:text-5xl ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
        {text && <p className={`mt-4 text-[15px] leading-relaxed ${light ? 'text-white/65' : 'text-charcoal/70'}`}>{text}</p>}
      </div>
      {action}
    </div>
  )
}

export function PageHeader({ eyebrow, title, text, image }) {
  return (
    <section className="relative overflow-hidden bg-ink pb-16 pt-36 text-white sm:pb-20 sm:pt-44">
      {image && (
        <>
          <Img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
        </>
      )}
      <div className="container-site relative">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-[1.02] sm:text-6xl">{title}</h1>
        {text && <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/70">{text}</p>}
      </div>
    </section>
  )
}

const STATUS_STYLES = {
  Available: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Limited: 'bg-amber-50 text-amber-700 border-amber-200',
  Booked: 'bg-red-50 text-red-700 border-red-200',
  upcoming: 'bg-sky-50 text-sky-700 border-sky-200',
  active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  completed: 'bg-mist text-charcoal/70 border-ink/10',
  cancelled: 'bg-red-50 text-red-700 border-red-200',
}

const STATUS_LABELS = { Limited: 'Limited availability', Booked: 'Fully booked', upcoming: 'Upcoming', active: 'Active', completed: 'Completed', cancelled: 'Cancelled' }

export function StatusBadge({ status, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${STATUS_STYLES[status] || STATUS_STYLES.completed} ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {STATUS_LABELS[status] || status}
    </span>
  )
}

export function EmptyState({ icon: Icon, title, text, action, to }) {
  return (
    <div className="flex flex-col items-center border border-dashed border-ink/15 bg-white px-6 py-16 text-center">
      {Icon && <Icon size={34} strokeWidth={1.2} className="text-gold" />}
      <h3 className="mt-4 text-2xl font-semibold">{title}</h3>
      {text && <p className="mt-2 max-w-sm text-sm text-charcoal/60">{text}</p>}
      {action && to && (
        <Link to={to} className="btn-dark mt-6">{action}</Link>
      )}
    </div>
  )
}

export function Toast() {
  const { toast } = useApp()
  if (!toast) return null
  const Icon = toast.type === 'error' ? AlertCircle : CheckCircle2
  return (
    <div key={toast.id} className="animate-fade-up fixed bottom-5 left-1/2 z-[70] flex w-[calc(100%-32px)] max-w-sm -translate-x-1/2 items-center gap-3 bg-ink px-5 py-4 text-sm text-white shadow-2xl sm:left-auto sm:right-6 sm:translate-x-0" role="status">
      <Icon size={18} className={toast.type === 'error' ? 'text-red-400' : 'text-gold'} />
      {toast.message}
    </div>
  )
}
