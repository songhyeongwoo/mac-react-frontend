import { Link } from 'react-router-dom'
import { ROUTES } from '../../../shared/constants/routes'

const categories = [
  {
    title: 'Academy management',
    desc: 'Students, inquiries, score columns, and instructor views.',
    to: ROUTES.academyInfo,
  },
  {
    title: 'Custom chart',
    desc: 'Choose chart type and build the dataset yourself.',
    to: ROUTES.academyDataMethod,
  },
  {
    title: 'File upload',
    desc: 'Prepare CSV or Excel data before chart selection.',
    to: ROUTES.upload,
  },
  {
    title: 'Blank spreadsheet',
    desc: 'Start with empty rows and columns for quick experiments.',
    to: ROUTES.dataCheck,
  },
]

export function TemplateTab() {
  return (
    <div className="h-full overflow-y-auto pb-16">
      <header className="sticky top-0 z-10 border-b border-border bg-white px-8 py-7 shadow-sm">
        <h1 className="text-2xl font-black text-dark">Start from a template</h1>
        <p className="mt-1 text-sm font-semibold text-muted">
          Templates preserve the prototype's domain-first entry points while backend template APIs are still TODO.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-5 p-8 sm:grid-cols-2 xl:grid-cols-4">
        {categories.map((category) => (
          <Link className="hcard rounded-2xl border border-border bg-white p-6" key={category.title} to={category.to}>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-lg font-black text-white">
              {category.title.charAt(0)}
            </div>
            <h2 className="text-base font-black text-dark">{category.title}</h2>
            <p className="mt-2 text-sm font-semibold leading-relaxed text-muted">{category.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
