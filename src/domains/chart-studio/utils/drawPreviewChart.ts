import type { ChartType } from '../../../shared/types/chart.types'
import { drawChart } from './drawChart'

export function drawPreviewChart(canvas: HTMLCanvasElement, type: ChartType, color = '#4F46E5') {
  drawChart(canvas, { type, color })
}
