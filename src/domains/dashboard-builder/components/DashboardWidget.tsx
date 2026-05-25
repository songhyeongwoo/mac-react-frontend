import type { ChartType } from '../../../shared/types/chart.types'
import { ChartCanvas } from '../../chart-studio/components/ChartCanvas'

interface DashboardWidgetProps {
  title: string
  type: ChartType
}

export function DashboardWidget({ title, type }: DashboardWidgetProps) {
  return (
    <article className="absolute left-8 top-8 h-72 w-[460px] rounded-2xl border border-border bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-black text-dark">{title}</h3>
        <span className="text-[10px] font-black text-muted">Mock widget</span>
      </div>
      <div className="h-[220px] rounded-xl border border-border">
        <ChartCanvas type={type} />
      </div>
    </article>
  )
}
