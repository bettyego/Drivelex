import { Link } from 'react-router-dom'
import { Check, ArrowRight } from 'lucide-react'
import { PageHeader, Img } from '../components/ui'
import { services } from '../data/content'
import { RENTAL_TYPES, formatNaira } from '../utils/helpers'
import { imageUrl, SERVICES_IMAGE } from '../data/vehicles'

const photos = ['photo-1617814076367-b759c7d7e738', 'photo-1605559424843-9e4c228bf1c2', 'photo-1606016159991-dfe4f2746ad5', 'photo-1618843479313-40f8afb4b4d8', 'photo-1606664515524-ed2f786a0bd6']

export default function Services() {
  return (
    <>
      <PageHeader eyebrow="Our Services" title="Mobility, tailored to the occasion." text="From a self-drive weekend to a fifty-guest wedding convoy, every DriveLux service is built on the same standard of care." image={SERVICES_IMAGE} />
      <section className="container-site space-y-20 py-20 sm:space-y-28 sm:py-28">
        {services.map(({ id, icon: Icon, title, text, points }, i) => {
          const fee = RENTAL_TYPES.find((t) => t.id === id)?.dailyFee
          return (
            <article key={id} id={id} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className={`aspect-[4/3] overflow-hidden bg-mist ${i % 2 ? 'lg:order-2' : ''}`}>
                <Img src={imageUrl(photos[i], 1200)} alt={title} className="h-full w-full object-cover" />
              </div>
              <div>
                <div className="flex items-center gap-4">
                  <span className="font-display text-5xl font-semibold text-gold/40">0{i + 1}</span>
                  <Icon size={26} strokeWidth={1.3} className="text-gold-dark" />
                </div>
                <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">{title}</h2>
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-charcoal/70">{text}</p>
                <ul className="mt-6 space-y-3">
                  {points.map((p) => <li key={p} className="flex items-center gap-3 text-sm"><Check size={16} className="text-gold-dark" />{p}</li>)}
                </ul>
                <p className="mt-6 text-sm text-charcoal/60">{fee ? `Service fee from ${formatNaira(fee)} per day, plus vehicle hire.` : 'Vehicle hire only — insurance included.'}</p>
                <Link to={`/book?rentalType=${id}`} className="btn-dark mt-8">Book {title.replace(/s$/, '')} <ArrowRight size={16} /></Link>
              </div>
            </article>
          )
        })}
      </section>
    </>
  )
}
