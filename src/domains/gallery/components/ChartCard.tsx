import type { ChartGalleryItem } from '../../../shared/types/chart.types'
import { ChartCanvas } from '../../chart-studio/components/ChartCanvas'

interface ChartCardProps {
  item: ChartGalleryItem
  onPreview: (item: ChartGalleryItem) => void
}

export function ChartCard({ item, onPreview }: ChartCardProps) {
  return (
    <article className="gallery-card hcard overflow-hidden rounded-2xl border border-border bg-white">
      <div className="h-36 bg-surface p-3">
        <div className="h-full rounded-xl border border-border bg-white">
          <ChartCanvas className="h-full w-full" type={item.chartType} />
        </div>
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <h3 className="text-sm font-black text-dark">{item.title}</h3>
          <span className="rounded-full bg-surface px-2 py-0.5 text-[10px] font-black text-muted">
            {item.category}
          </span>
        </div>
        <p className="min-h-10 text-xs font-semibold leading-relaxed text-muted">{item.description}</p>
        <button
          className="mt-4 w-full rounded-xl bg-dark py-2.5 text-xs font-black text-white transition hover:bg-accent disabled:cursor-not-allowed disabled:bg-slate-300"
          disabled={!item.available}
          onClick={() => onPreview(item)}
          type="button"
        >
          Preview
        </button>
      </div>
    </article>
  )
}
