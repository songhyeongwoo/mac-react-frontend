import { EmptyState } from '../../../shared/components/EmptyState'
import type { ChartType } from '../../../shared/types/chart.types'
import { DashboardWidget } from './DashboardWidget'

interface DashboardBoardProps {
  widgets: Array<{ id: string; title: string; type: ChartType }>
}

export function DashboardBoard({ widgets }: DashboardBoardProps) {
  return (
    <div className="relative flex-1 overflow-auto bg-[#EEF2F7] p-5">
      {widgets.length === 0 && (
        <div className="sticky left-0 top-0 flex h-full min-h-[520px] items-center justify-center">
          <EmptyState description="Click a chart type in the right panel to add a placeholder widget." title="Dashboard is empty" />
        </div>
      )}
      <div className="relative min-h-[1000px] min-w-[1600px]">
        {widgets.map((widget) => (
          <DashboardWidget key={widget.id} title={widget.title} type={widget.type} />
        ))}
      </div>
    </div>
  )
}
