import { Link } from 'react-router-dom'

export default function NotFound({ title = 'Page not found', text = 'The page you’re looking for has moved or no longer exists.' }) {
  return (
    <section className="container-site flex min-h-[80vh] flex-col items-center justify-center pt-20 text-center">
      <p className="font-display text-[120px] font-semibold leading-none text-gold/40">404</p>
      <h1 className="mt-2 text-4xl font-semibold">{title}</h1>
      <p className="mt-3 max-w-md text-sm text-charcoal/60">{text}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/" className="btn-dark">Back to Home</Link>
        <Link to="/fleet" className="btn-outline">Browse Fleet</Link>
      </div>
    </section>
  )
}
