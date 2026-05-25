import type { ChartType } from '../../../shared/types/chart.types'
import { LabelSettingsPanel } from './LabelSettingsPanel'
import { LegendSettingsPanel } from './LegendSettingsPanel'
import { PropertyAccordion } from './PropertyAccordion'
import { RacingChartSettingsPanel } from './RacingChartSettingsPanel'
import { StyleSettingsPanel } from './StyleSettingsPanel'
import { TitleSettingsPanel } from './TitleSettingsPanel'

interface ChartPropertyPanelProps {
  chartType: ChartType
  title: string
  color: string
  onTitleChange: (title: string) => void
  onColorChange: (color: string) => void
}

export function ChartPropertyPanel({ chartType, title, color, onTitleChange, onColorChange }: ChartPropertyPanelProps) {
  return (
    <aside className="flex w-72 shrink-0 flex-col overflow-hidden border-l border-border bg-white">
      <header className="border-b border-border bg-surface/60 px-4 py-3">
        <h3 className="text-xs font-black text-dark">Chart style editor</h3>
      </header>
      <div className="flex-1 overflow-y-auto">
        <PropertyAccordion defaultOpen title="Title settings">
          <TitleSettingsPanel onTitleChange={onTitleChange} title={title} />
        </PropertyAccordion>
        <PropertyAccordion defaultOpen title="Style settings">
          <StyleSettingsPanel color={color} onColorChange={onColorChange} />
        </PropertyAccordion>
        <PropertyAccordion title="Labels">
          <LabelSettingsPanel />
        </PropertyAccordion>
        <PropertyAccordion title="Legend and axis">
          <LegendSettingsPanel />
        </PropertyAccordion>
        {chartType === 'racing-bar' && (
          <PropertyAccordion defaultOpen title="Racing chart">
            <RacingChartSettingsPanel />
          </PropertyAccordion>
        )}
      </div>
    </aside>
  )
}
