import { useMemo, useState } from 'react'
import type { ChartGalleryItem } from '../../../shared/types/chart.types'
import { chartGalleryItems } from '../data/chartGallery.data'
import { ChartCard } from './ChartCard'
import { ChartCategoryFilter, type GalleryFilter } from './ChartCategoryFilter'
import { ChartPreviewModal } from './ChartPreviewModal'

export function ChartGallery() {
  const [filter, setFilter] = useState<GalleryFilter>('all')
  const [previewItem, setPreviewItem] = useState<ChartGalleryItem | null>(null)

  const items = useMemo(() => {
    if (filter === 'all') return chartGalleryItems
    return chartGalleryItems.filter((item) => item.category === filter)
  }, [filter])

  return (
    <>
      <div className="mb-6">
        <ChartCategoryFilter onChange={setFilter} value={filter} />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-5">
        {items.map((item) => (
          <ChartCard item={item} key={item.id} onPreview={setPreviewItem} />
        ))}
      </div>
      <ChartPreviewModal item={previewItem} onClose={() => setPreviewItem(null)} />
    </>
  )
}
