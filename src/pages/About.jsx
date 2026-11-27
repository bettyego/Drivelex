import { Link } from 'react-router-dom'
import { Target, Eye, Gem, ShieldCheck, Clock, HeartHandshake, Sparkles, BadgeCheck, Wrench, Users } from 'lucide-react'
import { PageHeader, Img, SectionHeading } from '../components/ui'
import { ABOUT_IMAGE, imageUrl } from '../data/vehicles'

const values = [
  { icon: Gem, title: 'Excellence', text: 'Every detail matters — from the condition of the cabin to the tone of a phone call.' },
  { icon: ShieldCheck, title: 'Integrity', text: 'Honest pricing, clear terms and promises we keep. No surprises.' },
  { icon: Clock, title: 'Punctuality', text: 'Time is our clients’ most valuable asset. We treat it that way.' },
  { icon: HeartHandshake, title: 'Discretion', text: 'Privacy is standard. Our chauffeurs and staff are trained for VIP service.' },
]

const trust = [
  { icon: BadgeCheck, title: 'Fully insured fleet', text: 'Comprehensive cover on every vehicle, every rental.' },
  { icon: Wrench, title: '120-point inspection', text: 'Each vehicle is inspected and detailed between rentals.' },
  { icon: Users, title: 'Vetted chauffeurs', text: 'Background-checked, defensively trained professionals.' },
  { icon: Sparkles, title: '4.9 client rating', text: 'Across thousands of journeys in four cities.' },
]

export default function About() {
  return (
    <>
      <PageHeader eyebrow="About DriveLux" title="Built on the belief that every journey deserves care." image={ABOUT_IMAGE} />

      <section className="container-site grid gap-12 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <div>
          <p className="eyebrow">Our story</p>
          <h2 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">Nigeria’s premium mobility partner.</h2>
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-charcoal/75">
            <p>DriveLux began with a single office in Abuja and a small fleet of executive sedans, serving diplomats and business travellers who expected more than a standard rental.</p>
            <p>Today we operate across Abuja, Lagos, Port Harcourt and Enugu, offering self-drive luxury rentals, chauffeur services, airport transfers and corporate fleet solutions — all held to the same exacting standard.</p>
            <p>Our clients range from multinational organisations and visiting executives to families celebrating life’s biggest moments. What unites them is an expectation of reliability, comfort and quiet professionalism.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Img src={imageUrl('photo-1563720223185-11003d516935', 900)} alt="Luxury vehicle detail" className="aspect-[3/4] w-full object-cover" />
          <Img src={imageUrl('photo-1619767886558-efdc259cde1a', 900)} alt="Vehicle interior" className="mt-12 aspect-[3/4] w-full object-cover" />
        </div>
      </section>

      <section className="bg-ink py-20 text-white lg:py-28">
        <div className="container-site grid gap-px bg-white/10 md:grid-cols-2">
          {[
            [Target, 'Our mission', 'To deliver seamless, premium mobility experiences that give our clients time, comfort and confidence — on every journey, in every city we serve.'],
            [Eye, 'Our vision', 'To be West Africa’s most trusted name in luxury transportation, recognised for uncompromising standards and genuinely personal service.'],
          ].map(([Icon, t, d]) => (
            <div key={t} className="bg-ink p-8 sm:p-12">
              <Icon size={30} strokeWidth={1.2} className="text-gold" />
              <h2 className="mt-6 text-4xl font-semibold">{t}</h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/65">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-site py-20 lg:py-28">
        <SectionHeading eyebrow="Our values" title="What we stand for." />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, text }) => (
            <div key={title} className="border-t border-gold pt-6">
              <Icon size={24} strokeWidth={1.3} className="text-gold-dark" />
              <h3 className="mt-4 text-2xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/65">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-mist py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading eyebrow="Why clients trust us" title="Confidence, earned mile by mile." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trust.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-white p-7">
                <Icon size={24} strokeWidth={1.3} className="text-gold-dark" />
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-charcoal/65">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Link to="/fleet" className="btn-dark">Explore the Fleet</Link>
            <Link to="/contact" className="btn-outline">Get in Touch</Link>
          </div>
        </div>
      </section>
    </>
  )
}
