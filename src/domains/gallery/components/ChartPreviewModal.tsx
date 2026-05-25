import { useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/components/Button'
import { Modal } from '../../../shared/components/Modal'
import { ROUTES } from '../../../shared/constants/routes'
import type { ChartGalleryItem } from '../../../shared/types/chart.types'
import { ChartCanvas } from '../../chart-studio/components/ChartCanvas'

interface ChartPreviewModalProps {
  item: ChartGalleryItem | null
  onClose: () => void
}

export function ChartPreviewModal({ item, onClose }: ChartPreviewModalProps) {
  const navigate = useNavigate()

  return (
    <Modal
      description={item?.description}
      footer={
        <div className="flex items-center gap-4">
          <span className="text-xs font-black text-muted">Sample preview color</span>
          <div className="ml-auto flex gap-2">
            {['#4F46E5', '#FF6B35', '#10B981', '#F59E0B'].map((color) => (
              <span className="h-5 w-5 rounded-full border-2 border-white shadow" key={color} style={{ backgroundColor: color }} />
            ))}
          </div>
        </div>
      }
      onClose={onClose}
      open={Boolean(item)}
      title={item?.title}
    >
      {item && (
        <div className="bg-surface p-8">
          <div className="mx-auto h-[340px] max-w-2xl rounded-xl border border-border bg-white shadow-sm">
            <ChartCanvas type={item.chartType} />
          </div>
          <div className="mt-6 flex justify-end">
            <Button
              onClick={() => {
                onClose()
                navigate(ROUTES.dataEditor)
              }}
            >
              Edit this chart
            </Button>
          </div>
        </div>
      )}
    </Modal>
  )
}
