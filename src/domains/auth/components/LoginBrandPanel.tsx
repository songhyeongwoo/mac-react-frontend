import { Link } from 'react-router-dom'
import { ROUTES } from '../../../shared/constants/routes'

export function LoginBrandPanel() {
  return (
    <aside className="hidden w-[420px] shrink-0 flex-col justify-between overflow-hidden border-r border-border bg-white p-14 md:flex">
      <Link className="text-2xl font-black text-dark" to={ROUTES.landing}>
        MAC
      </Link>
      <div>
        <h1 className="text-4xl font-black leading-tight text-dark">
          The moment data becomes a chart.
        </h1>
        <div className="my-8 flex h-16 items-end gap-1.5">
          <span className="h-7 w-4 rounded-t-sm bg-blue-200" />
          <span className="h-16 w-4 rounded-t-sm bg-accent" />
          <span className="h-10 w-4 rounded-t-sm bg-primary/70" />
          <span className="h-8 w-4 rounded-t-sm bg-blue-300" />
          <span className="h-12 w-4 rounded-t-sm bg-emerald-400" />
        </div>
        <p className="text-sm font-semibold leading-relaxed text-muted">
          Upload a file, review the dataset, pick a chart, and polish the presentation from one workspace.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex -space-x-2">
          {['M', 'A', 'C'].map((letter, index) => (
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-accent text-xs font-black text-white"
              key={letter}
              style={{ backgroundColor: ['#4F46E5', '#FF6B35', '#10B981'][index] }}
            >
              {letter}
            </span>
          ))}
        </div>
        <p className="text-xs font-semibold text-muted">Prototype converted for production development.</p>
      </div>
    </aside>
  )
}
