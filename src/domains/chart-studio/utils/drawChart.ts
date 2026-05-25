import type { ChartDatum, ChartType } from '../../../shared/types/chart.types'

export interface DrawChartOptions {
  type: ChartType
  color: string
  title?: string
  data?: ChartDatum[]
}

const fallbackData: ChartDatum[] = [
  { label: 'Q1', value: 120 },
  { label: 'Q2', value: 188 },
  { label: 'Q3', value: 164 },
  { label: 'Q4', value: 230 },
]

export function drawChart(canvas: HTMLCanvasElement, options: DrawChartOptions) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const data = options.data?.length ? options.data : fallbackData
  const ratio = window.devicePixelRatio || 1
  const width = canvas.clientWidth || canvas.width
  const height = canvas.clientHeight || canvas.height
  canvas.width = width * ratio
  canvas.height = height * ratio
  ctx.scale(ratio, ratio)
  ctx.clearRect(0, 0, width, height)
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, width, height)

  ctx.fillStyle = '#0F172A'
  ctx.font = '800 18px Inter, system-ui, sans-serif'
  ctx.fillText(options.title || chartTitle(options.type), 28, 36)

  const plot = { x: 36, y: 58, w: width - 72, h: height - 96 }
  ctx.strokeStyle = '#E2E8F0'
  ctx.lineWidth = 1
  for (let i = 0; i <= 4; i += 1) {
    const y = plot.y + (plot.h / 4) * i
    ctx.beginPath()
    ctx.moveTo(plot.x, y)
    ctx.lineTo(plot.x + plot.w, y)
    ctx.stroke()
  }

  if (options.type === 'line' || options.type === 'area') {
    drawLine(ctx, data, plot, options.color, options.type === 'area')
  } else if (options.type === 'pie' || options.type === 'donut') {
    drawPie(ctx, data, plot, options.color, options.type === 'donut')
  } else if (options.type === 'scatter') {
    drawScatter(ctx, data, plot, options.color)
  } else if (options.type === 'heatmap') {
    drawHeatmap(ctx, plot, options.color)
  } else {
    drawBars(ctx, data, plot, options.color)
  }
}

function chartTitle(type: ChartType) {
  return type === 'racing-bar' ? 'Racing bar preview' : `${type.replace('-', ' ')} preview`
}

function drawBars(ctx: CanvasRenderingContext2D, data: ChartDatum[], plot: DOMRectLike, color: string) {
  const max = Math.max(...data.map((item) => item.value), 1)
  const gap = 18
  const barWidth = (plot.w - gap * (data.length - 1)) / data.length
  data.forEach((item, index) => {
    const h = (item.value / max) * (plot.h - 18)
    const x = plot.x + index * (barWidth + gap)
    const y = plot.y + plot.h - h
    ctx.fillStyle = index === data.length - 1 ? '#FF6B35' : color
    roundRect(ctx, x, y, barWidth, h, 10)
    ctx.fillStyle = '#64748B'
    ctx.font = '700 12px Inter, system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(item.label, x + barWidth / 2, plot.y + plot.h + 24)
  })
}

function drawLine(ctx: CanvasRenderingContext2D, data: ChartDatum[], plot: DOMRectLike, color: string, area: boolean) {
  const max = Math.max(...data.map((item) => item.value), 1)
  const points = data.map((item, index) => ({
    x: plot.x + (plot.w / Math.max(data.length - 1, 1)) * index,
    y: plot.y + plot.h - (item.value / max) * (plot.h - 18),
  }))
  ctx.beginPath()
  points.forEach((point, index) => {
    if (index === 0) ctx.moveTo(point.x, point.y)
    else ctx.lineTo(point.x, point.y)
  })
  if (area) {
    ctx.lineTo(plot.x + plot.w, plot.y + plot.h)
    ctx.lineTo(plot.x, plot.y + plot.h)
    ctx.closePath()
    ctx.fillStyle = `${color}22`
    ctx.fill()
  }
  ctx.beginPath()
  points.forEach((point, index) => {
    if (index === 0) ctx.moveTo(point.x, point.y)
    else ctx.lineTo(point.x, point.y)
  })
  ctx.strokeStyle = color
  ctx.lineWidth = 4
  ctx.stroke()
  points.forEach((point) => {
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.arc(point.x, point.y, 5, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
  })
}

function drawPie(ctx: CanvasRenderingContext2D, data: ChartDatum[], plot: DOMRectLike, color: string, donut: boolean) {
  const total = data.reduce((sum, item) => sum + item.value, 0)
  const colors = [color, '#FF6B35', '#10B981', '#F59E0B']
  const cx = plot.x + plot.w / 2
  const cy = plot.y + plot.h / 2
  const radius = Math.min(plot.w, plot.h) / 2.4
  let start = -Math.PI / 2
  data.forEach((item, index) => {
    const angle = (item.value / total) * Math.PI * 2
    ctx.beginPath()
    ctx.moveTo(cx, cy)
    ctx.arc(cx, cy, radius, start, start + angle)
    ctx.closePath()
    ctx.fillStyle = colors[index % colors.length]
    ctx.fill()
    start += angle
  })
  if (donut) {
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.arc(cx, cy, radius * 0.55, 0, Math.PI * 2)
    ctx.fill()
  }
}

function drawScatter(ctx: CanvasRenderingContext2D, data: ChartDatum[], plot: DOMRectLike, color: string) {
  const max = Math.max(...data.map((item) => item.value), 1)
  data.forEach((item, index) => {
    const x = plot.x + (plot.w / data.length) * (index + 0.6)
    const y = plot.y + plot.h - (item.value / max) * (plot.h - 24)
    ctx.fillStyle = index % 2 ? '#FF6B35' : color
    ctx.beginPath()
    ctx.arc(x, y, 8 + index, 0, Math.PI * 2)
    ctx.fill()
  })
}

function drawHeatmap(ctx: CanvasRenderingContext2D, plot: DOMRectLike, color: string) {
  const rows = 5
  const cols = 7
  const gap = 6
  const cellW = (plot.w - gap * (cols - 1)) / cols
  const cellH = (plot.h - gap * (rows - 1)) / rows
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      ctx.globalAlpha = 0.18 + ((row + col) % 6) * 0.13
      ctx.fillStyle = color
      roundRect(ctx, plot.x + col * (cellW + gap), plot.y + row * (cellH + gap), cellW, cellH, 8)
    }
  }
  ctx.globalAlpha = 1
}

interface DOMRectLike {
  x: number
  y: number
  w: number
  h: number
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const radius = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + w, y, x + w, y + h, radius)
  ctx.arcTo(x + w, y + h, x, y + h, radius)
  ctx.arcTo(x, y + h, x, y, radius)
  ctx.arcTo(x, y, x + w, y, radius)
  ctx.closePath()
  ctx.fill()
}
