import type { ChartType } from '../../../shared/types/chart.types'
import { ChartCanvas } from './ChartCanvas'

interface StudioCanvasProps {
  chartType: ChartType
  color: string
  title: string
}

export function StudioCanvas({ chartType, color, title }: StudioCanvasProps) {
  return (
    <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-surface">
      <div className="flex items-center justify-between border-b border-border bg-white px-5 py-3">
        <div>
          <input className="w-full bg-transparent text-sm font-black text-dark outline-none" readOnly value={title} />
          <p className="mt-1 text-[10px] font-semibold text-slate-400">
            Project title will later be persisted through PUT /api/projects/:id.
          </p>
        </div>
        <button className="rounded-lg bg-accent px-4 py-2 text-xs font-black text-white transition hover:bg-indigo-700" type="button">
          Add to dashboard
        </button>
      </div>
      <div className="flex flex-1 items-center justify-center overflow-hidden p-4">
        <div className="h-full max-h-[700px] w-full max-w-[1100px] overflow-hidden rounded-2xl border border-border bg-white shadow-lg">
          <ChartCanvas color={color} title={title} type={chartType} />
        </div>
      </div>
    </div>
  )
}
