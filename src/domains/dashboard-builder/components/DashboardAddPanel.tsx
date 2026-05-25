import { chartGalleryItems } from '../../gallery/data/chartGallery.data'
import type { ChartType } from '../../../shared/types/chart.types'

interface DashboardAddPanelProps {
  onAdd: (type: ChartType, title: string) => void
}

export function DashboardAddPanel({ onAdd }: DashboardAddPanelProps) {
  return (
    <aside className="flex w-60 shrink-0 flex-col overflow-hidden border-l border-border bg-white">
      <header className="border-b border-border px-4 py-3">
        <h3 className="text-sm font-black text-dark">Add chart</h3>
        <p className="mt-1 text-[10px] font-semibold leading-relaxed text-muted">Mock panel for future dashboard widget creation.</p>
      </header>
      <div className="flex-1 space-y-2 overflow-y-auto p-2.5">
        {chartGalleryItems.slice(0, 6).map((item) => (
          <button
            className="w-full rounded-xl border border-border bg-white p-3 text-left transition hover:border-accent hover:bg-indigo-50/40"
            key={item.id}
            onClick={() => onAdd(item.chartType, item.title)}
            type="button"
          >
            <p className="text-xs font-black text-dark">{item.title}</p>
            <p className="mt-1 text-[10px] font-semibold text-muted">{item.category}</p>
          </button>
        ))}
      </div>
    </aside>
  )
}
