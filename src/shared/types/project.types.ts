import type { ChartConfig } from './chart.types'

export type ProjectStatus = 'draft' | 'published'

export interface Project {
  id: string
  name: string
  description: string
  status: ProjectStatus
  updatedAt: string
  charts: ChartConfig[]
}

export interface ProjectPayload {
  name: string
  description?: string
}

// Future backend integration:
// GET /api/projects lists projects for the signed-in user.
// POST /api/projects creates a project from ProjectPayload.
// GET /api/projects/:id loads a project, charts, and dashboard state.
// PUT /api/projects/:id updates metadata, chart settings, and dashboard widgets.
// DELETE /api/projects/:id removes a project and associated generated assets.
