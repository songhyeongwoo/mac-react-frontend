import type { ChartCategory } from '../../../shared/types/chart.types'
import { cn } from '../../../shared/utils/cn'

export type GalleryFilter = 'all' | ChartCategory

const filters: Array<{ label: string; value: GalleryFilter }> = [
  { label: 'All', value: 'all' },
  { label: 'Comparison', value: 'comparison' },
  { label: 'Trend', value: 'trend' },
  { label: 'Composition', value: 'composition' },
  { label: 'Distribution', value: 'distribution' },
  { label: 'Map', value: 'map' },
  { label: 'Relationship', value: 'relationship' },
]

interface ChartCategoryFilterProps {
  value: GalleryFilter
  onChange: (value: GalleryFilter) => void
}

export function ChartCategoryFilter({ value, onChange }: ChartCategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {filters.map((filter) => (
        <button
          className={cn('cat-btn', value === filter.value && 'active')}
          key={filter.value}
          onClick={() => onChange(filter.value)}
          type="button"
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}
