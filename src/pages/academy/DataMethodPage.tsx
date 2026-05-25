import { Link } from 'react-router-dom'
import { ROUTES } from '../../shared/constants/routes'

const methods = [
  {
    title: 'Upload data',
    description: 'Import CSV or Excel and continue to column mapping.',
    to: ROUTES.upload,
  },
  {
    title: 'Start from input',
    description: 'Open the spreadsheet-like data check page with blank editable cells.',
    to: ROUTES.dataCheck,
  },
]

export function DataMethodPage() {
  return (
    <main className="flex min-h-screen flex-col bg-surface text-dark">
      <header className="flex h-14 items-center gap-4 border-b border-border bg-white px-8">
        <Link className="text-sm font-bold text-muted hover:text-dark" to={ROUTES.dashboard}>
          Back
        </Link>
        <span className="text-sm font-black text-dark">Choose data input method</span>
      </header>
      <section className="flex flex-1 flex-col items-center justify-center px-8 py-16">
        <h1 className="text-center text-2xl font-black text-dark">How do you want to enter data?</h1>
        <p className="mb-12 mt-2 text-center text-sm font-semibold text-muted">
          Backend upload and parsing are intentionally left as TODO.
        </p>
        <div className="flex w-full max-w-lg gap-5">
          {methods.map((method) => (
            <Link className="hcard flex-1 rounded-2xl border-2 border-border bg-white p-10 text-center hover:border-accent" key={method.title} to={method.to}>
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-lg font-black text-white">
                {method.title.charAt(0)}
              </div>
              <h2 className="font-black text-dark">{method.title}</h2>
              <p className="mt-2 text-xs font-semibold leading-relaxed text-muted">{method.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
