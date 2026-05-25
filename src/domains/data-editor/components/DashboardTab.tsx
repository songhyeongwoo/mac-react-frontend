import { useState } from 'react'
import type { ChartType } from '../../../shared/types/chart.types'
import { DashboardAddPanel } from '../../dashboard-builder/components/DashboardAddPanel'
import { DashboardBoard } from '../../dashboard-builder/components/DashboardBoard'

export function DashboardTab() {
  const [widgets, setWidgets] = useState<Array<{ id: string; title: string; type: ChartType }>>([])

  return (
    <section className="flex min-h-0 flex-1">
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <div className="flex h-11 shrink-0 items-center gap-3 border-b border-border bg-white px-5">
          <span className="text-sm font-black text-dark">Dashboard board</span>
          <span className="rounded-full border border-border bg-surface px-2 py-0.5 text-[11px] font-bold text-muted">
            {widgets.length} charts
          </span>
          <span className="ml-auto rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-600">
            Autosave mock
          </span>
        </div>
        <DashboardBoard widgets={widgets} />
      </div>
      <DashboardAddPanel
        onAdd={(type, title) =>
          setWidgets((items) => [...items, { id: `widget-${Date.now()}`, title, type }])
        }
      />
    </section>
  )
}
