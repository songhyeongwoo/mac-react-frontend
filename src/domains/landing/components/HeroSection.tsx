import { Link } from 'react-router-dom'
import { ROUTES } from '../../../shared/constants/routes'
import { HeroMockup } from './HeroMockup'

export function HeroSection() {
  return (
    <section className="relative min-h-[720px] overflow-hidden bg-white">
      <HeroMockup />
      <div className="relative z-10 mx-auto flex min-h-[640px] max-w-7xl items-center px-6 pb-36 pt-20 lg:px-12">
        <div className="max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-xs font-black text-accent">
            <span className="h-2 w-2 rounded-full bg-accent" />
            New visualization flow
          </div>
          <h1 className="text-5xl font-black leading-tight text-dark md:text-6xl">
            Turn data into finished charts.
          </h1>
          <p className="mt-6 text-lg font-semibold leading-relaxed text-muted">
            Upload a CSV or start from a blank sheet. MAC guides data cleanup, chart selection, styling, and dashboard assembly in one focused workspace.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-base font-black text-white shadow-lg shadow-primary/20 transition hover:bg-orange-600"
              to={ROUTES.login}
            >
              Start free
            </Link>
            <Link
              className="inline-flex items-center justify-center rounded-full border-2 border-border bg-white px-8 py-4 text-base font-black text-slate-700 transition hover:border-slate-300 hover:bg-surface"
              to={ROUTES.dataEditor}
            >
              Try sample data
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
