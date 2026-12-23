import type { GraphHistory } from '../models/history.ts'
import { createScale } from '../models/scale.ts'
import { formatNumber, niceTicks } from '../models/ticks.ts'
import { rongChu } from './drawing.ts'
import type { GraphDef, View } from '../models/types.ts'

// Nhiều đường thì phân biệt bằng kiểu nét (không chỉ bằng màu) và chú thích.
const DASHES: number[][] = [[], [8, 4], [2, 3], [10, 3, 2, 3]]
const COLORS = ['accent', 'red', 'blue', 'green'] as const

const withUnit = (label: string, unit?: string) => (unit ? `${label} (${unit})` : label)

export function drawGraph<S>(
  ctx: CanvasRenderingContext2D,
  view: View,
  graph: GraphDef<S>,
  history: GraphHistory,
): void {
  const { width: w, height: h, palette: c } = view
  const fs = c.fontPx * 0.8
  const font = `${fs}px ${c.font}`
  const left = fs * 4.5
  const right = fs

  // Chú giải (chỉ khi từ 2 đường): xếp từ trái sang phải dưới tiêu đề, hết chỗ thì xuống hàng, nên không đè lên tiêu đề.
  const LEGEND_ROW = fs * 1.5
  const LEGEND_TOP = fs * 1.8
  const legend: { s: number; x: number; row: number }[] = []
  let legendRows = 0
  if (graph.series.length > 1) {
    ctx.font = font
    let lx = left
    for (let s = 0; s < graph.series.length; s++) {
      const entryW = fs * 2.2 + rongChu(ctx, graph.series[s].label)
      if (lx > left && lx + entryW > w - right) {
        lx = left
        legendRows++
      }
      legend.push({ s, x: lx, row: legendRows })
      lx += entryW + fs * 1.2
    }
    legendRows++
  }
  const top = legendRows > 0 ? LEGEND_TOP + legendRows * LEGEND_ROW + fs * 0.4 : fs * 2.2
  const bottom = fs * 3
  const pw = w - left - right
  const ph = h - top - bottom
  if (pw <= 10 || ph <= 10) return

  // Phạm vi dữ liệu (luôn gồm gốc 0 trên trục y).
  const { xs, ys } = history
  let xMin = xs.length ? xs[0] : 0
  let xMax = xs.length ? xs[xs.length - 1] : 1
  if (xMax <= xMin) xMax = xMin + 1
  let yMin = 0
  let yMax = 0
  for (const series of ys) {
    for (let i = 0; i < series.length; i++) {
      if (series[i] < yMin) yMin = series[i]
      if (series[i] > yMax) yMax = series[i]
    }
  }
  const tx = niceTicks(xMin, xMax, Math.max(2, Math.floor(pw / (fs * 6))))
  const ty = niceTicks(yMin, yMax, Math.max(2, Math.floor(ph / (fs * 3))))
  xMin = tx.min
  xMax = tx.max
  yMin = ty.min
  yMax = ty.max
  const scale = createScale({ xMin, xMax, yMin, yMax }, { left, top, width: pw, height: ph })
  const px = scale.px
  const py = scale.py

  ctx.font = font
  ctx.lineWidth = c.line

  // Lưới + nhãn trục.
  ctx.fillStyle = c.muted
  ctx.strokeStyle = c.grid
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  for (const t of tx.ticks) {
    const x = px(t)
    ctx.beginPath()
    ctx.moveTo(x, top)
    ctx.lineTo(x, top + ph)
    ctx.stroke()
    ctx.fillText(formatNumber(t), x, top + ph + fs * 0.4)
  }
  ctx.textAlign = 'right'
  ctx.textBaseline = 'middle'
  for (const t of ty.ticks) {
    const y = py(t)
    ctx.beginPath()
    ctx.moveTo(left, y)
    ctx.lineTo(left + pw, y)
    ctx.stroke()
    ctx.fillText(formatNumber(t), left - fs * 0.4, y)
  }

  // Trục: đường y = 0 và x = xMin đậm hơn.
  ctx.strokeStyle = c.text
  ctx.lineWidth = 1.5 * c.line
  ctx.beginPath()
  ctx.moveTo(left, top)
  ctx.lineTo(left, top + ph)
  ctx.moveTo(left, py(0))
  ctx.lineTo(left + pw, py(0))
  ctx.stroke()

  // Các đường dữ liệu.
  ctx.save()
  ctx.beginPath()
  ctx.rect(left, top, pw, ph)
  ctx.clip()
  ctx.lineWidth = 2.5 * c.line
  ctx.lineJoin = 'round'
  for (let s = 0; s < ys.length; s++) {
    ctx.strokeStyle = c[graph.series[s].mau ?? COLORS[s % COLORS.length]]
    ctx.setLineDash(DASHES[s % DASHES.length])
    ctx.beginPath()
    for (let i = 0; i < xs.length; i++) {
      if (i === 0) ctx.moveTo(px(xs[i]), py(ys[s][i]))
      else ctx.lineTo(px(xs[i]), py(ys[s][i]))
    }
    ctx.stroke()
  }
  ctx.restore()

  // Vạch dọc đứt nét tại thời điểm hiện tại (điểm cuối của dữ liệu).
  if (xs.length > 0) {
    const xNow = xs[xs.length - 1]
    const x = px(xNow)
    ctx.save()
    ctx.strokeStyle = c.muted
    ctx.lineWidth = c.line
    ctx.setLineDash([4, 4])
    ctx.beginPath()
    ctx.moveTo(x, top)
    ctx.lineTo(x, top + ph)
    ctx.stroke()
    ctx.restore()
  }

  // Tiêu đề, nhãn trục, chú thích.
  ctx.fillStyle = c.text
  ctx.font = `bold ${fs * 1.05}px ${c.font}`
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'
  ctx.fillText(graph.title, left, fs * 0.5)

  ctx.font = font
  ctx.fillStyle = c.muted
  ctx.textAlign = 'center'
  ctx.textBaseline = 'bottom'
  ctx.fillText(withUnit(graph.xLabel, graph.xUnit), left + pw / 2, h - fs * 0.2)

  ctx.save()
  ctx.translate(fs * 0.9, top + ph / 2)
  ctx.rotate(-Math.PI / 2)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(withUnit(graph.yLabel, graph.yUnit), 0, 0)
  ctx.restore()

  for (const e of legend) {
    const y = LEGEND_TOP + (e.row + 0.5) * LEGEND_ROW
    ctx.strokeStyle = c[graph.series[e.s].mau ?? COLORS[e.s % COLORS.length]]
    ctx.setLineDash(DASHES[e.s % DASHES.length])
    ctx.lineWidth = 2.5 * c.line
    ctx.beginPath()
    ctx.moveTo(e.x, y)
    ctx.lineTo(e.x + fs * 1.8, y)
    ctx.stroke()
    ctx.setLineDash([])
    ctx.fillStyle = c.text
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillText(graph.series[e.s].label, e.x + fs * 2.2, y)
  }
}
