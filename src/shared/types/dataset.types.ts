export type CellValue = string | number | null
export type DetectedCellType = 'number' | 'date' | 'text' | 'empty'

export interface DatasetColumn {
  id: string
  name: string
  detectedType: DetectedCellType
}

export interface DatasetRow {
  id: string
  values: Record<string, CellValue>
}

export interface DatasetPreview {
  id: string
  name: string
  columns: DatasetColumn[]
  rows: DatasetRow[]
}

export interface ColumnMapping {
  sourceColumnId: string
  targetField: string
  required: boolean
}

// Future backend integration:
// POST /api/datasets/upload accepts CSV/XLSX files and returns DatasetPreview.
// A later endpoint should persist ColumnMapping after upload validation.
