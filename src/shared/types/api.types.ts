export interface ApiError {
  code: string
  message: string
  details?: Record<string, unknown>
}

export interface ApiResponse<T> {
  data: T
  error?: ApiError
}

export interface PaginatedResponse<T> {
  data: T[]
  page: number
  pageSize: number
  total: number
}

// Shared response wrappers for planned endpoints:
// GET /api/projects
// POST /api/projects
// GET /api/projects/:id
// PUT /api/projects/:id
// DELETE /api/projects/:id
// POST /api/datasets/upload
// POST /api/auth/login
// POST /api/auth/signup
