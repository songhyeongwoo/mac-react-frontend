import { Link } from 'react-router-dom'
import { AcademyInfoForm } from '../../domains/academy/components/AcademyInfoForm'
import { ROUTES } from '../../shared/constants/routes'

export function AcademyInfoPage() {
  return (
    <main className="flex min-h-screen flex-col bg-surface text-dark">
      <header className="flex h-14 items-center justify-between border-b border-border bg-white px-8">
        <Link className="text-sm font-bold text-muted hover:text-dark" to={ROUTES.newVisualization}>
          Back
        </Link>
        <span className="text-sm font-black text-dark">Academy template</span>
        <Link
          className="inline-flex rounded-xl bg-accent px-3 py-2 text-xs font-black text-white shadow-md shadow-accent/20 transition hover:bg-indigo-700"
          to={ROUTES.dataEditor}
        >
          Open sample editor
        </Link>
      </header>
      <section className="flex flex-1 items-center justify-center px-8 py-16">
        <AcademyInfoForm />
      </section>
    </main>
  )
}
