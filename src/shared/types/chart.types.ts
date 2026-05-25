export type ChartCategory =
  | 'comparison'
  | 'trend'
  | 'composition'
  | 'distribution'
  | 'map'
  | 'relationship'

export type ChartType =
  | 'bar'
  | 'line'
  | 'area'
  | 'pie'
  | 'donut'
  | 'scatter'
  | 'heatmap'
  | 'racing-bar'

export interface ChartGalleryItem {
  id: string
  title: string
  description: string
  category: ChartCategory
  chartType: ChartType
  available: boolean
}

export interface ChartDatum {
  label: string
  value: number
  group?: string
}

export interface ChartStyleSettings {
  title: string
  color: string
  showLegend: boolean
  showLabels: boolean
  labelSize: number
  opacity: number
}

// Future backend integration:
// GET /api/projects/:id should return saved chart configs and dashboard widgets.
// PUT /api/projects/:id should persist ChartStyleSettings and selected ChartType.
export interface ChartConfig {
  id: string
  type: ChartType
  data: ChartDatum[]
  settings: ChartStyleSettings
}
