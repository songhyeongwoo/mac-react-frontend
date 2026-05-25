import { DataTypeLegend } from './DataTypeLegend'

export function DataCheckGuidePanel() {
  return (
    <aside className="w-[320px] shrink-0 overflow-y-auto border-r border-border bg-white p-7">
      <div className="mb-5 inline-flex rounded-full border border-accent/20 bg-accent/10 px-2.5 py-1 text-[11px] font-black text-accent">
        Check & Describe
      </div>
      <h1 className="mb-4 text-2xl font-black leading-tight text-dark">Review data before charting.</h1>
      <p className="mb-5 text-[15px] font-semibold leading-relaxed text-slate-600">
        The original prototype color-coded spreadsheet cells so users could quickly spot numbers, dates, text, and blanks.
      </p>
      <DataTypeLegend />
      <div className="mt-6 space-y-4">
        {[
          ['1. Confirm headers', 'If the first row contains column names, keep the header option enabled.'],
          ['2. Review blanks and formats', 'Empty cells are highlighted. Numeric and date-like values receive type hints.'],
          ['3. Shape for charts', 'Add rows or columns, transpose the table, and continue to chart selection.'],
        ].map(([title, body]) => (
          <div className="rounded-2xl border border-border bg-slate-50/80 p-4" key={title}>
            <h2 className="mb-1.5 text-sm font-black text-dark">{title}</h2>
            <p className="text-[13px] font-semibold leading-relaxed text-muted">{body}</p>
          </div>
        ))}
      </div>
    </aside>
  )
}
