import { Link } from 'react-router-dom'
import { ROUTES } from '../../../shared/constants/routes'

const quickStarts = [
  { title: 'Academy sample', to: ROUTES.academyInfo },
  { title: 'Inquiry data', to: ROUTES.academyDataType },
  { title: 'Blank table', to: ROUTES.dataCheck },
  { title: 'Chart gallery', to: ROUTES.dashboard },
]

export function TemplateQuickStartGrid() {
  return (
    <section className="border-t border-border bg-surface">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-black text-dark">Start from sample templates</h2>
            <p className="mt-1 text-xs font-semibold text-muted">
              Quick starts mirror the prototype's example template area.
            </p>
          </div>
          <Link className="text-xs font-black text-accent hover:underline" to={ROUTES.dashboard}>
            View all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {quickStarts.map((item) => (
            <Link className="hcard rounded-2xl border border-border bg-white p-4" key={item.title} to={item.to}>
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-sm font-black text-accent">
                {item.title.charAt(0)}
              </div>
              <p className="text-sm font-black text-dark">{item.title}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
