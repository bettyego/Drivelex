import { Link } from 'react-router-dom'
import { ArrowRight, Star, Quote, Check } from 'lucide-react'
import BookingSearch from '../components/BookingSearch'
import VehicleCard from '../components/VehicleCard'
import Newsletter from '../components/Newsletter'
import { Img, SectionHeading } from '../components/ui'
import { vehicles, HERO_IMAGE, SERVICES_IMAGE } from '../data/vehicles'
import { reasons, services, steps, testimonials } from '../data/content'

const featured = [...vehicles].sort((a, b) => b.popularity - a.popularity).slice(0, 6)

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-white">
        <Img src={HERO_IMAGE} alt="Luxury sedan at dusk" className="absolute inset-0 h-full w-full object-cover" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 to-transparent" />
        {/* pt-36 keeps content clear of the 80px fixed header; the section grows instead of overflowing upward */}
        <div className="container-site relative pb-44 pt-36 sm:pb-48 lg:pb-52">
          <div className="max-w-3xl animate-fade-up">
            <p className="eyebrow">Premium Mobility · Effortless Journeys</p>
            <h1 className="mt-5 text-[clamp(2.6rem,min(8vw,10vh),6rem)] font-semibold leading-[0.95]">
              Experience Luxury.
              <br />
              <span className="italic text-gold-light">Drive Beyond Ordinary.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">
              Discover premium vehicles and effortless rental experiences designed around your journey.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/fleet" className="btn-gold">Explore Our Fleet <ArrowRight size={16} /></Link>
              <Link to="/book" className="btn-outline-light">Book Your Ride</Link>
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH WIDGET */}
      <div className="container-site relative z-10 -mt-32 sm:-mt-36">
        <BookingSearch />
      </div>

      {/* STATS */}
      <section className="container-site grid grid-cols-2 gap-y-8 py-16 md:grid-cols-4">
        {[
          ['40+', 'Premium vehicles'],
          ['4', 'Nigerian cities'],
          ['12k+', 'Journeys completed'],
          ['4.9', 'Average client rating'],
        ].map(([n, l]) => (
          <div key={l} className="border-l border-gold/50 pl-5">
            <p className="font-display text-4xl font-semibold sm:text-5xl">{n}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-charcoal/55">{l}</p>
          </div>
        ))}
      </section>

      {/* FEATURED */}
      <section className="container-site pb-24">
        <SectionHeading
          eyebrow="The Collection"
          title="Featured vehicles"
          text="Hand-selected from our most requested models — each detailed, inspected and ready for your journey."
          action={<Link to="/fleet" className="btn-outline shrink-0">View Full Fleet <ArrowRight size={16} /></Link>}
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((v) => <VehicleCard key={v.id} vehicle={v} />)}
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="bg-ink py-24 text-white">
        <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              light
              eyebrow="Why DriveLux"
              title="The standard others are measured by."
              text="Since our first Abuja office, we’ve built DriveLux around a simple idea: the journey should feel as considered as the destination."
            />
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-gold hover:text-gold-light">
              Our story <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid gap-px bg-white/10 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, text }, i) => (
              <div key={title} className={`bg-ink p-8 ${i === reasons.length - 1 ? 'sm:col-span-2' : ''}`}>
                <Icon size={26} strokeWidth={1.3} className="text-gold" />
                <h3 className="mt-5 text-2xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="container-site py-24">
        <SectionHeading eyebrow="Our Services" title="Every journey, tailored." action={<Link to="/services" className="btn-outline shrink-0">All Services</Link>} />
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="relative hidden min-h-[520px] overflow-hidden lg:block">
            <Img src={SERVICES_IMAGE} alt="Chauffeur opening a car door" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-8 text-white">
              <p className="font-display text-3xl font-semibold">Chauffeur service from ₦35,000 / day</p>
              <p className="mt-1 text-sm text-white/70">Add to any vehicle at checkout.</p>
            </div>
          </div>
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {services.map(({ id, icon: Icon, title, text }) => (
              <li key={id}>
                <Link to={`/services#${id}`} className="group flex gap-5 py-6">
                  <Icon size={24} strokeWidth={1.3} className="mt-1 shrink-0 text-gold-dark" />
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold transition-colors group-hover:text-gold-dark">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-charcoal/65">{text}</p>
                  </div>
                  <ArrowRight size={18} className="mt-2 shrink-0 text-ink/30 transition-all group-hover:translate-x-1 group-hover:text-gold-dark" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white py-24">
        <div className="container-site">
          <SectionHeading align="center" eyebrow="How It Works" title="Reserved in four simple steps." />
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="relative">
                <div className="flex items-center gap-4">
                  <span className="font-display text-6xl font-semibold leading-none text-gold/40">0{i + 1}</span>
                  <Icon size={24} strokeWidth={1.3} className="text-ink" />
                </div>
                <h3 className="mt-5 text-2xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/65">{text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14 text-center">
            <Link to="/book" className="btn-dark">Start Your Reservation <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container-site py-24">
        <SectionHeading eyebrow="Client Stories" title="Trusted by those who travel well." />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col border border-ink/[0.07] bg-white p-8 sm:p-10">
              <Quote size={28} className="text-gold" strokeWidth={1.2} />
              <blockquote className="mt-5 flex-1 font-display text-2xl leading-snug text-ink/90">“{t.quote}”</blockquote>
              <figcaption className="mt-8 flex items-center justify-between gap-4 border-t border-ink/[0.07] pt-6">
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-xs text-charcoal/55">{t.role}</p>
                </div>
                <div className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={14} className="fill-gold text-gold" />)}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-charcoal/60">
          {['Comprehensive insurance', 'Free cancellation (24h)', 'VAT-inclusive quotes', '24/7 concierge'].map((x) => (
            <li key={x} className="flex items-center gap-2"><Check size={15} className="text-gold-dark" />{x}</li>
          ))}
        </ul>
      </section>

      <Newsletter />
    </>
  )
}
