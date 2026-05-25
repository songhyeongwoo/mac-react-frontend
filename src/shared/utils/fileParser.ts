import type { DatasetPreview } from '../types/dataset.types'

// TODO: Replace this mock parser with xlsx/csv parsing before POST /api/datasets/upload.
export async function createMockDatasetPreview(file: File): Promise<DatasetPreview> {
  return {
    id: `dataset-${Date.now()}`,
    name: file.name,
    columns: [
      { id: 'quarter', name: 'Quarter', detectedType: 'text' },
      { id: 'revenue', name: 'Revenue', detectedType: 'number' },
      { id: 'growth', name: 'Growth', detectedType: 'number' },
    ],
    rows: [
      { id: 'row-1', values: { quarter: 'Q1', revenue: 120, growth: 6 } },
      { id: 'row-2', values: { quarter: 'Q2', revenue: 188, growth: 11 } },
      { id: 'row-3', values: { quarter: 'Q3', revenue: 164, growth: 8 } },
    ],
  }
}
