import { Link } from 'react-router-dom'
import { ROUTES } from '../../../shared/constants/routes'

export function CtaSection() {
  return (
    <section className="bg-white px-6 py-24 text-center">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-4xl font-black text-dark">Build the next chart from real data.</h2>
        <p className="mx-auto mt-4 max-w-xl text-base font-semibold leading-relaxed text-muted">
          Authentication and backend persistence are still TODOs, but the route and component architecture is ready for the frontend lead to keep moving.
        </p>
        <Link
          className="mt-9 inline-flex rounded-full bg-dark px-10 py-4 text-base font-black text-white transition hover:bg-accent"
          to={ROUTES.login}
        >
          Start free
        </Link>
      </div>
    </section>
  )
}
