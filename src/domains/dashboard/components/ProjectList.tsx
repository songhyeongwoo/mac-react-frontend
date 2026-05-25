import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../../../shared/constants/routes'
import type { Project } from '../../../shared/types/project.types'
import { ProjectCard } from './ProjectCard'
import { ProjectEmptyState } from './ProjectEmptyState'

const mockProjects: Project[] = [
  {
    id: 'project-1',
    name: 'Academy score dashboard',
    description: 'Student progress and subject performance.',
    status: 'draft',
    updatedAt: '2026-05-19T09:30:00.000Z',
    charts: [
      {
        id: 'chart-1',
        type: 'bar',
        data: [],
        settings: {
          title: 'Subject average',
          color: '#4F46E5',
          showLegend: true,
          showLabels: true,
          labelSize: 12,
          opacity: 0.92,
        },
      },
    ],
  },
]

export function ProjectList() {
  const [query, setQuery] = useState('')
  const projects = useMemo(
    () => mockProjects.filter((project) => project.name.toLowerCase().includes(query.toLowerCase())),
    [query],
  )

  return (
    <div className="flex h-full flex-col">
      <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-border bg-white px-8 py-5">
        <h1 className="text-xl font-black text-dark">Projects</h1>
        <div className="flex items-center gap-3">
          <input
            className="inp w-64 bg-surface focus:bg-white"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects"
            type="search"
            value={query}
          />
          <Link
            className="inline-flex items-center justify-center rounded-xl bg-accent px-4 py-2.5 text-sm font-black text-white shadow-md shadow-accent/20 transition hover:bg-indigo-700"
            to={ROUTES.newVisualization}
          >
            Create visualization
          </Link>
        </div>
      </header>
      <div className="border-b border-border bg-white px-8 py-2.5">
        <div className="flex gap-2 text-xs font-black">
          <button className="rounded-lg bg-slate-100 px-4 py-1.5 text-dark" type="button">
            All
          </button>
          <button className="rounded-lg px-4 py-1.5 text-muted transition hover:bg-surface hover:text-dark" type="button">
            Recently edited
          </button>
        </div>
      </div>
      {projects.length === 0 ? (
        <ProjectEmptyState />
      ) : (
        <div className="grid flex-1 grid-cols-1 gap-5 overflow-y-auto p-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  )
}
