import type { Project } from '../../../shared/types/project.types'
import { formatDate } from '../../../shared/utils/format'
import { ChartCanvas } from '../../chart-studio/components/ChartCanvas'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const firstChart = project.charts[0]

  return (
    <article className="hcard overflow-hidden rounded-2xl border border-border bg-white">
      <div className="h-40 border-b border-border bg-surface p-3">
        <div className="h-full rounded-xl border border-border bg-white">
          {firstChart ? <ChartCanvas type={firstChart.type} /> : null}
        </div>
      </div>
      <div className="p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-black text-dark">{project.name}</h3>
            <p className="mt-1 text-xs font-semibold text-muted">{project.description}</p>
          </div>
          <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-black text-emerald-600">
            {project.status}
          </span>
        </div>
        <div className="flex items-center justify-between text-xs font-bold text-muted">
          <span>{project.charts.length} charts</span>
          <span>{formatDate(project.updatedAt)}</span>
        </div>
      </div>
    </article>
  )
}
