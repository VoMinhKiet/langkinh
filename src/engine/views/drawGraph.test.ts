import { describe, expect, it } from 'vitest'
import { GraphHistory } from '../models/history.ts'
import type { GraphDef, Palette, View } from '../models/types.ts'
import { drawGraph } from './drawGraph.ts'

/** Canvas giả: ghi lại các chữ đã vẽ và số lần stroke/lineTo, đủ để kiểm tra nhãn trục và số đường. */
function taoCtx() {
  const chu: string[] = []
  const toaDo: Record<string, number[]> = {}
  const ghi = { lineTo: 0, setLineDash: [] as number[][] }
  const ctx = new Proxy(
    {},
    {
      get: (_t, name: string) => {
        if (name === 'fillText')
          return (s: string, x: number, y: number) => {
            chu.push(s)
            toaDo[s] = [x, y]
          }
        if (name === 'measureText') return (s: string) => ({ width: s.length * 7 })
        if (name === 'lineTo') return () => ghi.lineTo++
        if (name === 'setLineDash') return (d: number[]) => ghi.setLineDash.push(d)
        return () => {}
      },
      set: () => true,
    },
  ) as unknown as CanvasRenderingContext2D
  return { ctx, chu, ghi, toaDo }
}

const mau = '#000'
const palette: Palette = {
  text: mau, muted: mau, accent: mau, surface: mau, border: mau, ink: mau, blue: mau, red: mau, green: mau, yellow: mau,
  sky: mau, ground: mau, grid: mau, vectorV: mau, vectorA: mau, vectorF: mau, particle1: mau, particle2: mau, particle3: mau,
  font: 'sans-serif', fontPx: 16, line: 1,
}
const view: View = { width: 480, height: 300, dpr: 1, palette }

type S = { t: number }
const graph = (nSeries: number): GraphDef<S> => ({
  title: 'Đồ thị y theo t',
  x: (s) => s.t,
  xLabel: 't',
  xUnit: 's',
  yLabel: 'y',
  yUnit: 'm',
  series: Array.from({ length: nSeries }, (_, i) => ({ label: i === 0 ? 'y₁' : 'y₂', value: () => 0 })),
})

describe('drawGraph', () => {
  it('đồ thị y = 2t + 1 (t từ 0 đến 5): trục có nhãn kèm đơn vị và vạch chia đẹp', () => {
    const h = new GraphHistory(1)
    for (let i = 0; i <= 50; i++) h.record(i / 10, [2 * (i / 10) + 1])
    const { ctx, chu } = taoCtx()
    drawGraph(ctx, view, graph(1), h)
    expect(chu).toContain('t (s)')
    expect(chu).toContain('y (m)')
    expect(chu).toContain('Đồ thị y theo t')
    // y chạy từ 0 đến 11 -> vạch trục tung là 0, 2, 4, ..., 12; trục hoành 0..5.
    for (const v of ['0', '2', '4', '6', '8', '10', '12', '1', '3', '5']) expect(chu).toContain(v)
  })
  it('một đường thì không có chú giải; hai đường thì có chú giải cả hai', () => {
    const h1 = new GraphHistory(1)
    h1.record(0, [0])
    h1.record(1, [1])
    const a = taoCtx()
    drawGraph(a.ctx, view, graph(1), h1)
    expect(a.chu).not.toContain('y₁')

    const h2 = new GraphHistory(2)
    h2.record(0, [0, 0])
    h2.record(1, [1, 5])
    const b = taoCtx()
    drawGraph(b.ctx, view, graph(2), h2)
    expect(b.chu).toContain('y₁')
    expect(b.chu).toContain('y₂')
  })
  it('chú giải nằm dưới tiêu đề (không đè lên) và xuống hàng khi quá nhiều đường/hẹp', () => {
    const nhieu: GraphDef<S> = { ...graph(1), series: ['đường thứ nhất', 'đường thứ hai', 'đường thứ ba', 'đường thứ tư'].map((label) => ({ label, value: () => 0 })) }
    const h = new GraphHistory(4)
    h.record(0, [0, 0, 0, 0])
    h.record(1, [1, 2, 3, 4])
    const { ctx, toaDo } = taoCtx()
    drawGraph(ctx, { ...view, width: 300 }, nhieu, h)
    const yTieuDe = toaDo['Đồ thị y theo t'][1]
    const yChuGiai = nhieu.series.map((s) => toaDo[s.label][1])
    for (const y of yChuGiai) expect(y).toBeGreaterThan(yTieuDe + 16 * 0.8)
    expect(new Set(yChuGiai).size).toBeGreaterThan(1) // hẹp nên phải xuống hàng
    for (const s of nhieu.series) expect(toaDo[s.label][0]).toBeLessThan(300)
  })
  it('hai đường khác nhau dùng hai kiểu nét khác nhau (không chỉ khác màu)', () => {
    const h = new GraphHistory(2)
    h.record(0, [0, 0])
    h.record(1, [1, 2])
    const { ctx, ghi } = taoCtx()
    drawGraph(ctx, view, graph(2), h)
    const kieu = new Set(ghi.setLineDash.map((d) => d.join(',')))
    expect(kieu.size).toBeGreaterThanOrEqual(2)
  })
  it('có vạch đứt nét tại thời điểm hiện tại', () => {
    const h = new GraphHistory(1)
    h.record(0, [0])
    h.record(2, [4])
    const { ctx, ghi } = taoCtx()
    drawGraph(ctx, view, graph(1), h)
    expect(ghi.setLineDash.some((d) => d.length === 2 && d[0] === 4)).toBe(true)
  })
  it('lịch sử rỗng hoặc khung quá bé thì không lỗi', () => {
    const { ctx } = taoCtx()
    expect(() => drawGraph(ctx, view, graph(1), new GraphHistory(1))).not.toThrow()
    expect(() => drawGraph(ctx, { ...view, width: 20, height: 20 }, graph(1), new GraphHistory(1))).not.toThrow()
  })
})
