import { useEffect, useRef } from 'react'
import type { ChartType } from '../../../shared/types/chart.types'
import { drawChart } from '../utils/drawChart'

interface ChartCanvasProps {
  type: ChartType
  color?: string
  title?: string
  className?: string
}

export function ChartCanvas({ type, color = '#4F46E5', title, className }: ChartCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return
    drawChart(canvasRef.current, { type, color, title })
  }, [color, title, type])

  return <canvas className={className ?? 'h-full w-full'} ref={canvasRef} />
}
