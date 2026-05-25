import { useState } from 'react'
import type { ChartType } from '../../../shared/types/chart.types'
import { chartGalleryItems } from '../../gallery/data/chartGallery.data'
import { ChartPropertyPanel } from '../../chart-studio/components/ChartPropertyPanel'
import { StudioCanvas } from '../../chart-studio/components/StudioCanvas'

export function ChartStudioTab() {
  const [chartType, setChartType] = useState<ChartType>('bar')
  const [color, setColor] = useState('#4F46E5')
  const [title, setTitle] = useState('Untitled visualization')

  return (
    <section className="flex min-h-0 flex-1">
      <div className="flex w-52 shrink-0 flex-col border-r border-border bg-white">
        <header className="border-b border-border px-4 py-3">
          <h3 className="text-xs font-black text-dark">Chart type</h3>
          <p className="mt-1 text-[10px] font-semibold text-muted">Gallery shortcut for the editor.</p>
        </header>
        <div className="flex-1 space-y-2 overflow-y-auto p-3">
          {chartGalleryItems.slice(0, 8).map((item) => (
            <button
              className={`w-full rounded-xl border p-3 text-left transition ${
                chartType === item.chartType ? 'border-accent bg-indigo-50 text-accent' : 'border-border text-dark hover:border-accent'
              }`}
              key={item.id}
              onClick={() => setChartType(item.chartType)}
              type="button"
            >
              <p className="text-xs font-black">{item.title}</p>
              <p className="mt-1 text-[10px] font-semibold text-muted">{item.category}</p>
            </button>
          ))}
        </div>
      </div>
      <StudioCanvas chartType={chartType} color={color} title={title} />
      <ChartPropertyPanel chartType={chartType} color={color} onColorChange={setColor} onTitleChange={setTitle} title={title} />
    </section>
  )
}
