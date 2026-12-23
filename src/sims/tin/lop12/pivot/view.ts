// Hình: bàn cờ 3D, mỗi ô một cột khối, khúc mới rơi từ trên xuống. Kéo ngang để xoay. Chỉ có hình học và màu.
import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Palette, Params, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { chieu, datMay, type May, mauToi, veBong, veKhoi, veTheoSau } from '../../../../engine/views/khoi3d.ts'
import { chu, haiCanh, lan } from '../../../../engine/views/veChu.ts'
import { vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import { chuaNut, coTo, nenPhang, veKhung } from '../../../../engine/views/veTin.ts'
import type { Canh } from './model.ts'

type Ctx = CanvasRenderingContext2D
const MAU = ['blue', 'yellow', 'green'] as const
const O = 1.5
/** Nhãn nổi: chữ trong viên thuốc, luôn quay về phía người xem. */
function theNhan(ctx: Ctx, s: string, x: number, y: number, co: number, c: Palette, mau: string, nay = false): void {
  const w = co * (s.length * 0.62 + 1.1)
  veKhung(ctx, x - w / 2, y - co * 0.85, w, co * 1.7, co * 0.5, mau, nay ? c.accent : c.ink, (nay ? 3.4 : 1.8) * c.line)
  chu(ctx, s, x, y + 1, w * 0.9, co, c.text, c)
}
export function draw(ctx: Ctx, s: KeVaChoi<Canh>, p: Params, view: View): void {
  nenPhang(ctx, view)
  const { palette: c } = view
  const { a, b, u } = haiCanh(s)
  const tren = chuaNut(view)
  const [w, h, co] = [view.width, view.height, coTo(view)]
  const [n, k] = [b.hang.length, b.cot.length]
  const [W, D] = [k * O, n * O]
  // Khung thấp (điện thoại): cột ngắn lại để mặt khay rộng ra, các nhãn không đè nhau.
  const thap = h - tren < co * 20
  const CAO = thap ? 1.5 : 2.3
  const cn = thap ? co * 0.86 : co
  const m: May = datMay(46 + (p.goc ?? 0) * 0.7, thap ? 40 : 35, { x: w * 0.12, y: tren + co * (thap ? 0.2 : 1), w: w * 0.76, h: h - tren - co * (thap ? 2.2 : 3.8) }, { x1: -W / 2, x2: W / 2, y1: -0.2, y2: CAO + 0.35, z1: -D / 2, z2: D / 2 }, 14)
  const tam = (i: number, j: number): readonly [number, number] => [(j + 0.5) * O - W / 2, (i + 0.5) * O - D / 2]
  // Khay và các ô.
  veBong(ctx, m, 0, -0.2, 0, W + 0.5, D + 0.5, c, 0.5)
  veKhoi(ctx, m, { x: 0, y: -0.2, z: 0, w: W + 0.24, h: 0.2, d: D + 0.24, mau: phaMau(ctx, c.surface, c.accent, 0.45) }, view)
  const oDat = (i: number, j: number, mau: string, vien: string, net: number) => {
    const [x, z] = tam(i, j)
    const q = O * 0.45
    ctx.beginPath()
    for (const [dx, dz] of [[-q, -q], [q, -q], [q, q], [-q, q]]) { const e = chieu(m, x + dx, 0.005, z + dz); ctx.lineTo(e[0], e[1]) }
    ctx.closePath()
    ctx.fillStyle = mau
    ctx.fill()
    ctx.strokeStyle = vien
    ctx.lineWidth = net
    ctx.stroke()
  }
  const cung = a.tenHang === b.tenHang && a.tenCot === b.tenCot && a !== b
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) {
    const nay = b.dang?.[0] === i && b.dang[1] === j
    oDat(i, j, nay ? phaMau(ctx, c.surface, c.yellow, 0.7) : c.surface, nay ? c.accent : c.grid, (nay ? 4 : 1.6) * c.line)
  }
  const tl = CAO / Math.max(1, b.max)
  const tlA = CAO / Math.max(1, a.max)
  const nhan: { x: number; y: number; y0: number; s: string; nay: boolean }[] = []
  const vat: { x: number; y: number; z: number; ve: () => void }[] = []
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) {
    const [x, z] = tam(i, j)
    const [moi, cu] = [b.khuc[i][j], cung ? a.khuc[i][j] : []]
    const nay = b.dang?.[0] === i && b.dang[1] === j
    const them = cung && tl === tlA && moi.length >= cu.length && cu.every((v, t) => v === moi[t])
    vat.push({
      x, y: 0, z,
      ve: () => {
        let y = 0
        moi.forEach((v, t) => {
          // Khúc mới rơi xuống; khi đổi hàm hoặc đổi bảng thì cả cột mọc lên từ mặt khay.
          const roi = them && t >= cu.length ? Math.min(1, Math.max(0, u * (moi.length - cu.length) - (t - cu.length))) : 1
          if (roi === 0) return
          const lon = them || a === b ? 1 : u
          const cao = v * tl * lon
          veKhoi(ctx, m, { x, y: y + (1 - roi) * (CAO * 0.8), z, w: O * 0.62, h: Math.max(0.02, cao - 0.015), d: O * 0.62, mau: t % 2 ? phaMau(ctx, c[MAU[i % 3]], c.surface, 0.35) : c[MAU[i % 3]], sang: nay && t === moi.length - 1 && b.the ? c.accent : undefined }, view)
          y += cao
        })
        const [lx, ly] = chieu(m, x, y, z)
        if (b.nhanO[i][j] && (u === 1 || !them || moi.length === cu.length)) nhan.push({ x: lx, y: ly - cn * 1.15, y0: ly, s: b.nhanO[i][j], nay })
      },
    })
  }
  veTheoSau(m, vat)
  // Xếp nhãn từ cột trước ra cột sau: nhãn nào đè lên nhãn đã xếp thì nhích lên trên nó, có vạch nối về đúng cột.
  const coN = cn * 1.08
  const rong = (t: string) => coN * (t.length * 0.62 + 1.1)
  for (let i = nhan.length - 2; i >= 0; i--) for (let lap = 0; lap < nhan.length; lap++) {
    const de = nhan.find((o, j) => j > i && Math.abs(o.x - nhan[i].x) < (rong(o.s) + rong(nhan[i].s)) / 2 + 2 && Math.abs(o.y - nhan[i].y) < coN * 1.7 + 2)
    if (!de) break
    nhan[i].y = de.y - coN * 1.7 - 3
  }
  for (const o of nhan) {
    if (o.y0 - o.y < cn * 1.2) continue
    ctx.beginPath()
    ctx.moveTo(o.x, o.y)
    ctx.lineTo(o.x, o.y0)
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 1.8 * c.line
    ctx.stroke()
  }
  for (const o of nhan) theNhan(ctx, o.s, o.x, o.y, coN, c, o.nay ? phaMau(ctx, c.surface, c.yellow, 0.75) : c.surface, o.nay)
  // Tên cột ở mép trước, tên hàng ở mép bên trái (đổi bên khi xoay quá nửa).
  b.cot.forEach((t, j) => {
    const [x, y] = chieu(m, tam(0, j)[0], -0.2, D / 2 + 0.42)
    theNhan(ctx, t, x, y + cn * 0.5, cn, c, phaMau(ctx, c.surface, c.accent, 0.22))
  })
  const ben = m.sy >= 0 ? -1 : 1
  b.hang.forEach((t, i) => {
    const [x, y] = chieu(m, ben * (W / 2 + 0.3), -0.1, tam(i, 0)[1])
    theNhan(ctx, t, x + ben * cn * (t.length * 0.31 + 0.6), y, cn, c, phaMau(ctx, c.surface, c[MAU[i % 3]], 0.45), b.dang?.[0] === i)
  })
  // Thẻ bản ghi đang rơi, ở góc trên bên trái.
  if (b.the) {
    const wT = Math.min(w - 140, co * 12)
    const x = lan(-wT, 10, a.the === b.the ? 1 : Math.min(1, u * 3))
    const y = Math.max(5, (tren - co * 2.1) / 2)
    veKhung(ctx, x + 3, y + 4, wT, co * 2.1, 7, phaMau(ctx, c.surface, mauToi(ctx, c), 0.3), null)
    veKhung(ctx, x, y, wT, co * 2.1, 7, phaMau(ctx, c.surface, c.yellow, 0.6), c.ink, 2.4 * c.line)
    chu(ctx, b.the, x + wT / 2, y + co * 1.1, wT * 0.9, co * 1.15, c.text, c)
  }
}
export const drawPhu = vePhuKe<Canh>
