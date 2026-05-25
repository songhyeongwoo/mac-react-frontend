import { Link } from 'react-router-dom'
import { ROUTES } from '../../shared/constants/routes'

const datasetTypes = [
  {
    title: 'Inquiry data',
    desc: 'Manage new student inquiries, channels, registration status, and assigned teachers.',
    manualTo: ROUTES.dataEditor,
    uploadTo: ROUTES.upload,
  },
  {
    title: 'Student data',
    desc: 'Manage enrolled students, classes, instructors, contact details, and scores.',
    manualTo: ROUTES.dataEditor,
    uploadTo: ROUTES.upload,
  },
]

export function DataTypePage() {
  return (
    <main className="flex min-h-screen flex-col bg-surface text-dark">
      <header className="flex h-14 items-center justify-between border-b border-border bg-white px-8">
        <Link className="text-sm font-bold text-muted hover:text-dark" to={ROUTES.academyInfo}>
          Back
        </Link>
        <span className="text-sm font-black text-dark">Choose academy dataset</span>
        <Link
          className="inline-flex rounded-xl bg-accent px-3 py-2 text-xs font-black text-white shadow-md shadow-accent/20 transition hover:bg-indigo-700"
          to={ROUTES.dataCheck}
        >
          Blank data
        </Link>
      </header>
      <section className="mx-auto w-full max-w-3xl flex-1 px-8 py-12">
        <h1 className="text-center text-xl font-black text-dark">Select a dataset type</h1>
        <p className="mb-10 mt-2 text-center text-sm font-semibold text-muted">
          These cards preserve the prototype's academy-specific data entry paths.
        </p>
        <div className="space-y-5">
          {datasetTypes.map((dataset) => (
            <article className="rounded-2xl border border-border bg-white p-7" key={dataset.title}>
              <h2 className="font-black text-dark">{dataset.title}</h2>
              <p className="mt-1 text-sm font-semibold text-muted">{dataset.desc}</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <Link className="hcard rounded-xl border border-border p-5 text-center hover:border-accent" to={dataset.manualTo}>
                  <p className="text-sm font-black text-dark">Start from input</p>
                  <p className="mt-1 text-xs font-semibold text-muted">Manual entry</p>
                </Link>
                <Link className="hcard rounded-xl border border-border p-5 text-center hover:border-accent" to={dataset.uploadTo}>
                  <p className="text-sm font-black text-dark">Upload CSV</p>
                  <p className="mt-1 text-xs font-semibold text-muted">File import</p>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
