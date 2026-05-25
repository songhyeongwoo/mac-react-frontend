interface ExportMenuProps {
  open: boolean
  onClose: () => void
}

export function ExportMenu({ open, onClose }: ExportMenuProps) {
  if (!open) return null

  return (
    <>
      <button aria-label="Close export menu" className="fixed inset-0 z-40 bg-slate-900/20" onClick={onClose} type="button" />
      <aside className="fixed right-8 top-20 z-50 w-[420px] max-w-[calc(100vw-32px)] overflow-hidden rounded-2xl border border-border bg-white shadow-2xl">
        <header className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
          <div>
            <h3 className="text-base font-black text-dark">Export</h3>
            <p className="mt-1 text-xs font-semibold text-muted">
              Prototype export options are represented as UI only.
            </p>
          </div>
          <button className="rounded-lg px-2 py-1 text-muted transition hover:bg-surface hover:text-dark" onClick={onClose} type="button">
            x
          </button>
        </header>
        <div className="border-b border-border bg-surface/70 px-5 py-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-dark">Image scale</span>
            <div className="flex overflow-hidden rounded-lg border border-border bg-white">
              {['1x', '2x', '3x'].map((scale) => (
                <button className="px-3 py-1.5 text-xs font-black text-muted hover:bg-surface" key={scale} type="button">
                  {scale}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-2 p-3">
          {['PNG', 'JPG', 'PDF'].map((format) => (
            <button className="w-full rounded-xl border border-border p-4 text-left transition hover:border-accent hover:bg-indigo-50/40" key={format} type="button">
              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-xs font-black text-accent">
                  {format}
                </div>
                <div>
                  <p className="text-sm font-black text-dark">Export as {format}</p>
                  <p className="mt-1 text-xs font-semibold text-muted">TODO: connect canvas export pipeline.</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </aside>
    </>
  )
}
