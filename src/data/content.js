import { Car, ShieldCheck, CalendarClock, Headphones, UserRound, Plane, Building2, PartyPopper, KeyRound, Search, CalendarRange, Send, MapPinned } from 'lucide-react'

export const reasons = [
  { icon: Car, title: 'Premium vehicle selection', text: 'A curated fleet of late-model luxury sedans and SUVs, maintained to manufacturer standards and detailed before every rental.' },
  { icon: ShieldCheck, title: 'Transparent pricing', text: 'One clear daily rate with VAT shown upfront. No hidden charges, no surprise fees at the counter.' },
  { icon: CalendarClock, title: 'Flexible reservations', text: 'Modify or cancel free of charge up to 24 hours before pickup. Hourly, daily and long-term options.' },
  { icon: Headphones, title: 'Professional customer support', text: 'A dedicated concierge team available around the clock, before, during and after your journey.' },
  { icon: UserRound, title: 'Chauffeur services', text: 'Discreet, vetted and professionally trained chauffeurs who know every route in the city.' },
]

export const services = [
  { id: 'self-drive', icon: KeyRound, title: 'Self-Drive Rentals', text: 'Take the wheel of a premium vehicle with comprehensive insurance and 24/7 roadside assistance included.', points: ['Comprehensive insurance', 'Doorstep delivery available', '24/7 roadside assistance'] },
  { id: 'chauffeur', icon: UserRound, title: 'Chauffeur-Driven Rentals', text: 'Sit back while an experienced, uniformed chauffeur handles the road, the traffic and the timing.', points: ['Vetted, trained chauffeurs', 'Hourly or full-day hire', 'Discreet and punctual'] },
  { id: 'airport', icon: Plane, title: 'Airport Transfers', text: 'Meet-and-greet arrivals at Nnamdi Azikiwe, Murtala Muhammed, Port Harcourt and Akanu Ibiam airports.', points: ['Live flight tracking', 'Name-board pickup', 'Complimentary waiting time'] },
  { id: 'corporate', icon: Building2, title: 'Corporate Rentals', text: 'Fleet solutions for organisations — from visiting executives to long-term staff vehicles, invoiced monthly.', points: ['Dedicated account manager', 'Monthly invoicing', 'Priority vehicle allocation'] },
  { id: 'event', icon: PartyPopper, title: 'Event Transportation', text: 'Arrive in style at weddings, galas, conferences and celebrations with coordinated multi-vehicle convoys.', points: ['Decorated wedding cars', 'Convoy coordination', 'On-site logistics lead'] },
]

export const steps = [
  { icon: Search, title: 'Choose your vehicle', text: 'Browse the fleet and filter by category, price or seats.' },
  { icon: CalendarRange, title: 'Select your rental dates', text: 'Pick your locations, dates and times — see the price instantly.' },
  { icon: Send, title: 'Submit your reservation', text: 'Add your details, review the summary and confirm in minutes.' },
  { icon: MapPinned, title: 'Enjoy your journey', text: 'Collect your car or meet your chauffeur. We handle the rest.' },
]

export const testimonials = [
  { name: 'Adaeze Okonkwo', role: 'Managing Director, Lagos', quote: 'DriveLux handled transport for our entire leadership retreat. Every car was immaculate and every chauffeur was on time. It made us look good in front of our partners.', rating: 5 },
  { name: 'Ibrahim Musa', role: 'Consultant, Abuja', quote: 'I fly into Abuja twice a month and the airport pickup is flawless every time. The E-Class is always waiting before I clear immigration.', rating: 5 },
  { name: 'Chioma & Tunde', role: 'Wedding clients, Enugu', quote: 'The Range Rover and S-Class for our wedding were stunning. The team coordinated the convoy perfectly — we didn’t have to think about a thing.', rating: 5 },
  { name: 'David Mensah', role: 'Visiting engineer, Port Harcourt', quote: 'Clear pricing, a spotless Land Cruiser and genuinely helpful support when I extended my stay. Best rental experience I’ve had in Nigeria.', rating: 5 },
]

export const faqs = [
  { q: 'What documents do I need to rent a car?', a: 'A valid driver’s licence held for at least 3 years, a government-issued ID (NIN slip, international passport or driver’s licence) and proof of address. Chauffeur-driven bookings only require a valid ID.' },
  { q: 'Is there a security deposit?', a: 'Yes. A refundable security deposit is held at pickup for self-drive rentals. The amount varies by vehicle and is shown on each vehicle’s details page. It is released within 3–5 working days of return.' },
  { q: 'Can I pick up in one city and return in another?', a: 'Yes. One-way rentals between Abuja, Lagos, Port Harcourt and Enugu are available for a flat inter-city fee, which is shown in your quote before you book.' },
  { q: 'How does cancellation work?', a: 'Cancel free of charge up to 24 hours before pickup from your dashboard. Cancellations within 24 hours may attract a one-day charge.' },
  { q: 'Do you provide chauffeurs for multi-day trips?', a: 'Absolutely. Chauffeur services are available by the hour, by the day or for extended trips, including interstate travel. Chauffeur accommodation for overnight trips is arranged by us.' },
  { q: 'Is insurance included?', a: 'All rentals include comprehensive insurance and 24/7 roadside assistance. Optional excess waiver cover can be added at pickup.' },
]

export const offices = [
  { city: 'Abuja', area: 'Central Business District (demo address)' },
  { city: 'Lagos', area: 'Victoria Island (demo address)' },
  { city: 'Port Harcourt', area: 'GRA Phase 2 (demo address)' },
  { city: 'Enugu', area: 'Independence Layout (demo address)' },
]

/** Clearly marked placeholders — not real contact details. */
export const CONTACT = {
  phone: '+234 000 000 0000 (demo)',
  email: 'hello@drivelux.example',
  whatsapp: '+234 000 000 0001 (demo)',
}
