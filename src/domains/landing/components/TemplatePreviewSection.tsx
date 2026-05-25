import { Link } from 'react-router-dom'
import { ROUTES } from '../../../shared/constants/routes'

const templates = [
  {
    title: 'Academy sample data',
    description: 'Student status, inquiry source, score trend, and class distribution charts.',
    status: 'Available',
  },
  {
    title: 'Operations dashboard',
    description: 'Attendance, scheduling, and team communication templates planned next.',
    status: 'Planned',
  },
  {
    title: 'Business KPI board',
    description: 'Revenue, customers, marketing channel, and growth trend components.',
    status: 'Planned',
  },
]

export function TemplatePreviewSection() {
  return (
    <section className="border-y border-border bg-surface px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-black uppercase text-primary">Templates</p>
          <h2 className="text-4xl font-black text-dark">Start with a known data story.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base font-semibold text-muted">
            The original prototype organized quick starts around domain templates. This React version keeps that surface ready for real template APIs.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {templates.map((template, index) => (
            <article className="hcard overflow-hidden rounded-2xl border border-border bg-white" key={template.title}>
              <div className="flex h-44 items-center justify-center border-b border-border bg-surface">
                {index === 0 ? (
                  <div className="relative flex h-20 items-end gap-2">
                    <span className="h-10 w-5 rounded-sm bg-blue-100" />
                    <span className="h-16 w-5 rounded-sm bg-accent" />
                    <span className="h-20 w-5 rounded-sm bg-blue-200" />
                    <span className="absolute left-0 top-10 h-0.5 w-24 -rotate-12 bg-primary" />
                  </div>
                ) : (
                  <div className="h-16 w-16 rounded-full border-[7px] border-l-slate-100 border-r-accent border-t-primary" />
                )}
              </div>
              <div className="p-7">
                <span className="mb-3 inline-flex rounded-full bg-accent/10 px-2.5 py-1 text-[10px] font-black text-accent">
                  {template.status}
                </span>
                <h3 className="text-base font-black text-dark">{template.title}</h3>
                <p className="mt-2 min-h-16 text-sm font-semibold leading-relaxed text-muted">{template.description}</p>
                <Link
                  className="mt-5 inline-flex w-full items-center justify-center rounded-xl border border-border bg-surface py-2.5 text-sm font-black text-slate-700 transition hover:border-primary hover:bg-primary hover:text-white"
                  to={index === 0 ? ROUTES.academyInfo : ROUTES.dashboard}
                >
                  Use template
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
