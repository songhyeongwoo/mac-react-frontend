export const ROUTES = {
  landing: '/',
  login: '/login',
  dashboard: '/dashboard',
  newVisualization: '/visualizations/new',
  tutorialFirstChart: '/tutorials/first-chart',
  dataCheck: '/data-check',
  dataEditor: '/editor',
  academyInfo: '/academy/info',
  academyDataMethod: '/academy/data-method',
  academyDataType: '/academy/data-type',
  upload: '/upload',
  uploadColumnMapping: '/upload/column-mapping',
} as const

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]
