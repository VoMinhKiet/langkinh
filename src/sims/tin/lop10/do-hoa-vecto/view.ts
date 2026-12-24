import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { KeoDef, Palette, Params, View } from '../../../../engine/models/types.ts'
import { drawArrow, phaMau } from '../../../../engine/views/drawing.ts'
import { chuVua, coTo, nenPhang, veKhung } from '../../../../engine/views/veTin.ts'
import { bezier, type Canh, CHU, type Diem, DIEM_ANH, LUOI, P0, P3, SAO } from './model.ts'

type Ctx = CanvasRenderingContext2D
const giua = (ctx: Ctx, chu: string, x: number, y: number, rong: number, co: number, c: Palette) => {
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  chuVua(ctx, chu, x, y, rong, co, c.font, true)
}
export function draw(ctx: Ctx, _s: KeVaChoi<Canh>, p: Params, view: View): void {
  nenPhang(ctx, view)
  ;[vePhong, veTo, veGhep, veCong][p.buoc](ctx, p, view)
}
function vePhong(ctx: Ctx, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const co = coTo(view)
  const a = Math.min(w * 0.44, h - co * 3)
  const z = p.phong
  // Nhìn vào cánh trên bên phải của ngôi sao, chỗ có cả đường xiên lẫn góc nhọn.
  const [fx, fy] = z === 1 ? [0.5, 0.5] : [0.6, 0.33]
  const goc = [Math.min(1 - 1 / z, Math.max(0, fx - 0.5 / z)), Math.min(1 - 1 / z, Math.max(0, fy - 0.5 / z))]
  for (const k of [0, 1]) {
    const [x, y] = [w * (0.255 + k * 0.49) - a / 2, co * 2.2]
    giua(ctx, k ? CHU.vecto : CHU.bitmap, x + a / 2, co * 1.2, a * 1.1, co * 1.1, c)
    veKhung(ctx, x, y, a, a, 0, c.surface, null)
    ctx.save()
    ctx.beginPath()
    ctx.rect(x, y, a, a)
    ctx.clip()
    ctx.translate(x - goc[0] * z * a, y - goc[1] * z * a)
    ctx.fillStyle = c.red
    if (k) {
      ctx.beginPath()
      for (const [u, v] of SAO) ctx.lineTo(u * z * a, v * z * a)
      ctx.closePath()
      ctx.fill()
    } else {
      const o = (z * a) / LUOI
      DIEM_ANH.forEach((d, i) => d.forEach((co_, j) => co_ && ctx.fillRect(j * o, i * o, o + 0.5, o + 0.5)))
    }
    ctx.restore()
    veKhung(ctx, x, y, a, a, 0, null, c.ink, 2.6 * c.line)
  }
}
function veTo(ctx: Ctx, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const R = Math.min(h * 0.4, w * 0.26)
  // Hình phía sau để thấy độ đục.
  veKhung(ctx, w * 0.5, h * 0.2, w * 0.36, h * 0.6, 12, phaMau(ctx, c.surface, c.green, 0.7), c.ink, 2.4 * c.line)
  const [x, y] = [w * 0.42, h * 0.5]
  let mau: string | CanvasGradient = c.red
  if (p.to >= 2) {
    const g = p.to === 2 ? ctx.createLinearGradient(x - R, y, x + R, y) : ctx.createRadialGradient(x, y, R * 0.05, x, y, R)
    g.addColorStop(0, c.yellow)
    g.addColorStop(1, c.red)
    mau = g
  }
  ctx.save()
  ctx.globalAlpha = p.duc / 100
  ctx.beginPath()
  ctx.arc(x, y, R, 0, Math.PI * 2)
  if (p.to) {
    ctx.fillStyle = mau
    ctx.fill()
  }
  if (p.net) {
    ctx.strokeStyle = c.ink
    ctx.lineWidth = p.net * 1.5
    ctx.stroke()
  }
  ctx.restore()
}
function veGhep(ctx: Ctx, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const co = coTo(view)
  const a = Math.min(w * 0.2, h * 0.48)
  const d = (a * p.lech) / 100
  const cy = h * 0.46
  const hinh = (cx: number, nao: 'vuong' | 'tron') => {
    if (nao === 'vuong') ctx.rect(cx - d / 2 - a / 2, cy - a / 2 + a * 0.08, a, a)
    else {
      ctx.moveTo(cx + d / 2 + a * 0.55, cy - a * 0.08)
      ctx.arc(cx + d / 2, cy - a * 0.08, a * 0.55, 0, Math.PI * 2)
    }
  }
  const [x1, x2] = [w * 0.25, w * 0.75]
  // Bên trái: hai hình chồng nhau.
  for (const [n, m] of [['vuong', c.blue], ['tron', c.yellow]] as const) {
    ctx.beginPath()
    hinh(x1, n)
    ctx.fillStyle = phaMau(ctx, c.surface, m, 0.7)
    ctx.fill()
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 2.4 * c.line
    ctx.stroke()
  }
  drawArrow(ctx, w * 0.47, h * 0.46, w * 0.54, h * 0.46, c.ink, 3.6 * c.line)
  // Bên phải: kết quả, tô màu một mảng; hai đường viền gốc vẽ mờ bằng nét đứt.
  ctx.fillStyle = c.accent
  if (p.phep === 0) {
    for (const n of ['vuong', 'tron'] as const) {
      ctx.beginPath()
      hinh(x2, n)
      ctx.fill()
    }
  } else if (p.phep === 3) {
    ctx.beginPath()
    hinh(x2, 'vuong')
    hinh(x2, 'tron')
    ctx.fill('evenodd')
  } else {
    ctx.save()
    ctx.beginPath()
    if (p.phep === 1) {
      // Vùng ngoài hình tròn: khung lớn trừ hình tròn.
      ctx.rect(0, 0, w, h)
      hinh(x2, 'tron')
      ctx.clip('evenodd')
    } else {
      hinh(x2, 'tron')
      ctx.clip()
    }
    ctx.beginPath()
    hinh(x2, 'vuong')
    ctx.fill()
    ctx.restore()
  }
  ctx.setLineDash([6, 5])
  ctx.strokeStyle = c.muted
  ctx.lineWidth = 1.6 * c.line
  for (const n of ['vuong', 'tron'] as const) {
    ctx.beginPath()
    hinh(x2, n)
    ctx.stroke()
  }
  ctx.setLineDash([])
  giua(ctx, `${CHU.duoi}: vuông, ${CHU.tren.toLowerCase()}: tròn`, x1, h * 0.92, w * 0.46, co * 1.05, c)
  giua(ctx, CHU.ket, x2, h * 0.92, w * 0.4, co * 1.1, c)
}
/** Đổi tọa độ 0–100 (dọc hướng lên) ra màn hình. */
const cho = (w: number, h: number, [x, y]: Diem): readonly [number, number] => [(x / 100) * w, h * (1 - y / 100)]
const diemCong = (p: Params): Diem[] => [P0, [p.x1, p.y1], [p.x2, p.y2], P3]
function veCong(ctx: Ctx, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const co = coTo(view)
  const d = diemCong(p)
  const D = d.map((q) => cho(w, h, q))
  ctx.setLineDash([7, 6])
  ctx.strokeStyle = c.blue
  ctx.lineWidth = 2.4 * c.line
  for (const [a, b] of [[0, 1], [3, 2]]) {
    ctx.beginPath()
    ctx.moveTo(...D[a])
    ctx.lineTo(...D[b])
    ctx.stroke()
  }
  ctx.setLineDash([])
  ctx.strokeStyle = c.red
  ctx.lineWidth = 6 * c.line
  ctx.lineCap = 'round'
  ctx.beginPath()
  for (let i = 0; i <= 60; i++) ctx.lineTo(...cho(w, h, bezier(d, i / 60)))
  ctx.stroke()
  const r = Math.max(9, co * 0.62)
  D.forEach(([x, y], i) => {
    const neo = i === 0 || i === 3
    if (neo) veKhung(ctx, x - r, y - r, r * 2, r * 2, 2, c.surface, c.ink, 3 * c.line)
    else {
      ctx.beginPath()
      ctx.arc(x, y, r * 1.15, 0, Math.PI * 2)
      ctx.fillStyle = phaMau(ctx, c.surface, c.blue, 0.55)
      ctx.fill()
      ctx.strokeStyle = c.ink
      ctx.lineWidth = 3 * c.line
      ctx.stroke()
    }
    // Tên điểm đứng phía bên kia tay kéo; phía đó hết chỗ thì đứng ngang.
    const [xK, yK] = D[[1, 0, 3, 2][i]]
    const dai = Math.hypot(x - xK, y - yK) || 1
    const [ux, uy] = [(x - xK) / dai, (y - yK) / dai]
    const xa = r + co * 1.15
    const [xN, yN] = [[ux, uy], [-uy, ux], [uy, -ux], [-ux, -uy]].map(([a, b]) => [x + a * xa, y + b * xa]).find(([a, b]) => a > co && a < w - co && b > co && b < h - co) ?? [x, y - xa]
    giua(ctx, CHU.diem[i], xN, yN, co * 3, co * 1.1, c)
  })
}
export const keo: KeoDef<KeVaChoi<Canh>> = {
  tim(_s, p, d) {
    if (p.buoc !== 3) return null
    const D = diemCong(p).map((q) => cho(d.width, d.height, q))
    return [1, 2].find((i) => Math.hypot(d.x - D[i][0], d.y - D[i][1]) < 26)?.toString() ?? null
  },
  toi(_s, p, ten, d) {
    const kep = (v: number) => Math.max(0, Math.min(100, Math.round(v)))
    return { ...p, [`x${ten}`]: kep((d.x / d.width) * 100), [`y${ten}`]: kep((1 - d.y / d.height) * 100) }
  },
}
