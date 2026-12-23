// Hình: đồ thị phấn trên bảng, chấm là nam châm tròn, bên phải là thước đo r từ −1 tới 1 hoặc sơ đồ nguyên nhân. Chỉ có hình học và màu.
import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { canhNay } from '../../../../engine/models/kichBan.ts'
import type { DiemVe, KeoDef, Palette, Params, View } from '../../../../engine/models/types.ts'
import { veBieuTuong } from '../../../../engine/views/bieuTuong.ts'
import { drawArrow, phaMau } from '../../../../engine/views/drawing.ts'
import { mauToi } from '../../../../engine/views/khoi3d.ts'
import { chu, haiCanh, lan } from '../../../../engine/views/veChu.ts'
import { vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import { giaySang } from '../../../../engine/views/veKhoiXien.ts'
import { chuaNut, coTo, nenPhang, veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU } from './model.ts'

type Ctx = CanvasRenderingContext2D
/** Khung đồ thị và phép đổi từ số (0 tới 10) sang px, tính trên cả hình. */
function khungDo(W: number, H: number, tren: number, co: number) {
  const x = Math.max(co * 2.6, W * 0.06)
  const y = Math.min(tren, co * 2.4)
  const w = W * 0.62 - x
  const h = H - y - co * 3.5
  return { x, y, w, h, px: (v: number) => x + (v / 10) * w, py: (v: number) => y + h - (v / 10) * h }
}
function veCham(ctx: Ctx, x: number, y: number, r: number, mau: string, c: Palette, dau = ''): void {
  ctx.beginPath()
  ctx.arc(x + 1.5, y + 3, r, 0, Math.PI * 2)
  ctx.fillStyle = mauToi(ctx, c)
  ctx.globalAlpha *= 0.5
  ctx.fill()
  ctx.globalAlpha /= 0.5
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fillStyle = mau
  ctx.fill()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.2 * c.line
  ctx.stroke()
  if (dau) chu(ctx, dau, x, y + r * 0.05, r * 1.7, r * 1.7, c.text, c)
}
function veDo(ctx: Ctx, k: ReturnType<typeof khungDo>, a: Canh, b: Canh, u: number, c: Palette, s: Palette, co: number): void {
  // Lưới phấn mờ và hai trục.
  ctx.strokeStyle = c.muted
  ctx.lineWidth = 1 * c.line
  ctx.globalAlpha = 0.35
  ctx.beginPath()
  for (let v = 2; v <= 10; v += 2) {
    ctx.moveTo(k.px(v), k.y)
    ctx.lineTo(k.px(v), k.y + k.h)
    ctx.moveTo(k.x, k.py(v))
    ctx.lineTo(k.x + k.w, k.py(v))
  }
  ctx.stroke()
  ctx.globalAlpha = 1
  if (b.tb) {
    // Bốn góc: góc + tô sáng, góc − để tối, mỗi góc có dấu ở rìa.
    const [mx, my] = [k.px(b.tb[0]), k.py(b.tb[1])]
    const v = b.goc ? (a.goc ? 1 : u) : 0
    if (v > 0) {
      ctx.globalAlpha = 0.24 * v
      ctx.fillStyle = c.green
      ctx.fillRect(mx, k.y, k.x + k.w - mx, my - k.y)
      ctx.fillRect(k.x, my, mx - k.x, k.y + k.h - my)
      ctx.fillStyle = c.red
      ctx.fillRect(k.x, k.y, mx - k.x, my - k.y)
      ctx.fillRect(mx, my, k.x + k.w - mx, k.y + k.h - my)
      ctx.globalAlpha = v
      for (const [x, y, t] of [[k.x + k.w - co, k.y + co, CHU.cung], [k.x + co, k.y + k.h - co, CHU.cung], [k.x + co, k.y + co, CHU.nguoc], [k.x + k.w - co, k.y + k.h - co, CHU.nguoc]] as const) chu(ctx, t, x, y, co * 2, co * 2, c.text, c)
      ctx.globalAlpha = 1
    }
    const t = a.tb ? 1 : u
    ctx.strokeStyle = c.yellow
    ctx.lineWidth = 3.4 * c.line
    ctx.setLineDash([9, 6])
    ctx.beginPath()
    ctx.moveTo(mx, k.y + k.h)
    ctx.lineTo(mx, k.y + k.h - k.h * t)
    ctx.moveTo(k.x, my)
    ctx.lineTo(k.x + k.w * t, my)
    ctx.stroke()
    ctx.setLineDash([])
  }
  drawArrow(ctx, k.x, k.y + k.h, k.x + k.w + co * 0.9, k.y + k.h, c.text, 3 * c.line)
  drawArrow(ctx, k.x, k.y + k.h, k.x, k.y - co * 0.9, c.text, 3 * c.line)
  for (let v = 2; v <= 10; v += 2) {
    chu(ctx, String(v), k.px(v), k.y + k.h + co * 0.85, co * 2, co * 0.9, c.muted, c)
    chu(ctx, String(v), k.x - co * 0.5, k.py(v), co * 2, co * 0.9, c.muted, c, 'right')
  }
  chu(ctx, b.tenX, k.x + k.w / 2, k.y + k.h + co * 2.1, k.w, co * 1.05, c.text, c)
  chu(ctx, b.tenY, k.x + co * 0.7, k.y - co * 1.1, k.w * 0.7, co * 1.05, c.text, c, 'left')
  const r = Math.max(5, Math.min(co * 0.72, k.h * 0.045))
  b.ds.slice(0, b.hien).forEach(([vx, vy], i) => {
    const la = b.la !== null && i === b.ds.length - 1
    const moi = i >= a.hien && a !== b
    const t = moi ? Math.min(1, Math.max(0, u * (b.hien - a.hien) - (i - a.hien))) : 1
    if (t === 0) return
    const [x, y] = [k.px(vx), k.py(vy)]
    if (moi && b.hien - a.hien <= 1) {
      // Hai đường gióng từ hai trục tới chỗ chấm.
      ctx.strokeStyle = c.yellow
      ctx.lineWidth = 2.4 * c.line
      ctx.setLineDash([5, 5])
      ctx.beginPath()
      ctx.moveTo(x, k.y + k.h)
      ctx.lineTo(x, lan(k.y + k.h, y, t))
      ctx.moveTo(k.x, y)
      ctx.lineTo(lan(k.x, x, t), y)
      ctx.stroke()
      ctx.setLineDash([])
    }
    const g = b.goc?.[i]
    ctx.globalAlpha = t
    veCham(ctx, x, y - (1 - t) * co * 2, r * (la ? 1.35 : g ? 1.15 : 1), la ? s.red : g === 'nguoc' ? phaMau(ctx, s.surface, s.red, 0.6) : g === 'cung' ? phaMau(ctx, s.surface, s.green, 0.6) : s.yellow, s, g && g !== 'giua' ? CHU[g] : '')
    if (la) {
      const wN = co * 5
      const xN = Math.max(k.x + wN / 2 + 2, Math.min(k.x + k.w - wN / 2, x))
      const yN = y < k.y + co * 3.2 ? y + co * 2.3 : y - co * 2.3
      veKhung(ctx, xN - wN / 2, yN - co * 0.85, wN, co * 1.7, co * 0.85, phaMau(ctx, s.surface, s.red, 0.3), s.ink, 2 * c.line)
      chu(ctx, CHU.la, xN, yN + 1, wN * 0.86, co, s.text, s)
    }
    ctx.globalAlpha = 1
  })
}
/** Thước đứng từ −1 tới 1, con trỏ là hình thoi. */
function veThuoc(ctx: Ctx, x: number, y: number, w: number, h: number, a: Canh, b: Canh, u: number, c: Palette, s: Palette, co: number): void {
  const t = a.chuR ? 1 : u
  const hT = co * 2.5
  ctx.globalAlpha = t
  veKhung(ctx, x, y, w, hT + co * 1.9, 9, phaMau(ctx, s.surface, s.yellow, 0.5), s.ink, 2.4 * c.line)
  chu(ctx, b.chuR ?? '', x + w / 2, y + hT * 0.56, w * 0.88, co * 1.7, s.text, s)
  chu(ctx, b.ten, x + w / 2, y + hT + co * 0.6, w * 0.9, co * 0.95, s.text, s)
  ctx.globalAlpha = 1
  const [y1, y2] = [y + hT + co * 3.6, y + h - co * 1.2]
  const xT = x + w * 0.42
  const wT = Math.min(co * 1.5, w * 0.16)
  const cho = (r: number) => lan(y2, y1, (r + 1) / 2)
  veKhung(ctx, xT - wT / 2, y1 - 4, wT, y2 - y1 + 8, 6, s.surface, s.ink, 2.2 * c.line)
  veKhung(ctx, xT - wT / 2 + 3, y1, wT - 6, (y2 - y1) / 2, 3, phaMau(ctx, s.surface, s.green, 0.55), null)
  veKhung(ctx, xT - wT / 2 + 3, (y1 + y2) / 2, wT - 6, (y2 - y1) / 2, 3, phaMau(ctx, s.surface, s.red, 0.45), null)
  for (const [v, ten] of [[1, '1'], [0, '0'], [-1, '−1']] as const) chu(ctx, ten, xT - wT / 2 - co * 0.5, cho(v), co * 2, co, c.text, c, 'right')
  if (b.r === null || !b.chuR) return
  const yR = cho(lan(a.chuR && a.r !== null ? a.r : 0, b.r, u))
  const q = co * 0.8
  ctx.beginPath()
  ctx.moveTo(xT + wT / 2 + 2, yR)
  ctx.lineTo(xT + wT / 2 + 2 + q * 1.3, yR - q)
  ctx.lineTo(xT + wT / 2 + 2 + q * 1.3, yR + q)
  ctx.closePath()
  ctx.fillStyle = c.yellow
  ctx.fill()
  ctx.strokeStyle = s.ink
  ctx.lineWidth = 2 * c.line
  ctx.stroke()
  ctx.strokeStyle = c.yellow
  ctx.lineWidth = 4 * c.line
  ctx.beginPath()
  ctx.moveTo(xT - wT / 2, yR)
  ctx.lineTo(xT + wT / 2, yR)
  ctx.stroke()
}
/** Sơ đồ nguyên nhân: kem và bơi ở dưới, mặt trời ở trên nối xuống cả hai. */
function veNhan(ctx: Ctx, x: number, y: number, w: number, h: number, a: Canh, b: Canh, u: number, c: Palette, s: Palette, co: number): void {
  const wO = w * 0.42
  const hO = Math.min(wO * 1.05, h * 0.36)
  const yO = y + h - hO
  const o = (xO: number, ten: string, ve: () => void) => {
    veKhung(ctx, xO, yO, wO, hO, 9, s.surface, s.ink, 2.4 * c.line)
    ve()
    chu(ctx, ten, xO + wO / 2, yO + hO - co * 0.95, wO * 0.9, co, s.text, s)
  }
  const rI = Math.min(wO * 0.34, (hO - co * 1.8) * 0.5)
  const yI = yO + (hO - co * 1.6) / 2
  o(x, CHU.kem, () => {
    const X = x + wO / 2
    ctx.beginPath()
    ctx.moveTo(X - rI * 0.55, yI)
    ctx.lineTo(X + rI * 0.55, yI)
    ctx.lineTo(X, yI + rI)
    ctx.closePath()
    ctx.fillStyle = phaMau(ctx, s.yellow, s.ink, 0.2)
    ctx.fill()
    ctx.strokeStyle = s.ink
    ctx.lineWidth = 2.2 * c.line
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(X, yI - rI * 0.3, rI * 0.6, 0, Math.PI * 2)
    ctx.fillStyle = phaMau(ctx, s.surface, s.red, 0.5)
    ctx.fill()
    ctx.stroke()
  })
  o(x + w - wO, CHU.boi, () => {
    const X = x + w - wO / 2
    ctx.strokeStyle = s.blue
    ctx.lineWidth = 4.5 * c.line
    for (const d of [0.35, 0.8]) {
      ctx.beginPath()
      for (let i = 0; i <= 16; i++) ctx.lineTo(X + (i / 8 - 1) * rI * 1.1, yI + rI * d + Math.sin((i / 16) * Math.PI * 4) * rI * 0.12)
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.arc(X + rI * 0.35, yI - rI * 0.25, rI * 0.36, 0, Math.PI * 2)
    ctx.fillStyle = phaMau(ctx, s.surface, s.yellow, 0.5)
    ctx.fill()
    ctx.strokeStyle = s.ink
    ctx.lineWidth = 2.2 * c.line
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(X + rI * 0.1, yI + rI * 0.12)
    ctx.lineTo(X - rI * 0.75, yI - rI * 0.05)
    ctx.lineWidth = 6 * c.line
    ctx.stroke()
  })
  const [x1, x2] = [x + wO, x + w - wO]
  if (b.chung === 1) {
    drawArrow(ctx, x1 + 2, yI, x2 - 2, yI, c.yellow, 5 * c.line)
    chu(ctx, CHU.hoi, x + w / 2, yI - co * 1.7, co * 3, co * 2.6, c.yellow, c)
  }
  if (b.chung === 2) {
    const t = a.chung === 2 ? 1 : u
    const rS = Math.min(w * 0.2, h * 0.15)
    const yS = y + rS + co * 0.3
    ctx.globalAlpha = t
    veBieuTuong(ctx, 'nang', x + w / 2, yS, rS, { ...s, ink: c.yellow })
    chu(ctx, CHU.nong, x + w / 2, yS + rS + co * 0.8, w * 0.6, co * 1.1, c.text, c)
    ctx.globalAlpha = 1
    const yD = yS + rS + co * 1.7
    for (const X of [x + wO / 2, x + w - wO / 2]) drawArrow(ctx, x + w / 2 + (X < x + w / 2 ? -co : co) * 0.8, yD, lan(x + w / 2, X, t), lan(yD, yO - 6, t), c.yellow, 5 * c.line)
  }
}
export function draw(ctx: Ctx, st: KeVaChoi<Canh>, _p: Params, view: View): void {
  nenPhang(ctx, view)
  const { palette: c } = view
  const { a, b, u } = haiCanh(st)
  const tren = chuaNut(view)
  const [w, h, co] = [view.width, view.height, coTo(view)]
  const s = giaySang(ctx, c)
  const k = khungDo(w, h, tren, co)
  veDo(ctx, k, a, b, u, c, s, co)
  const x = k.x + k.w + co * 1.7
  const wP = w - x - co * 0.8
  if (b.chung > 0) {
    ctx.globalAlpha = a.chung > 0 ? 1 : u
    const cao = co * 1.9
    if (b.chuR && b.chung === 1) {
      veKhung(ctx, x, tren + co * 0.4, wP, cao, 8, phaMau(ctx, s.surface, s.yellow, 0.5), s.ink, 2.2 * c.line)
      chu(ctx, b.chuR, x + wP / 2, tren + co * 0.4 + cao * 0.53, wP * 0.88, co * 1.4, s.text, s)
    }
    ctx.globalAlpha = 1
    veNhan(ctx, x, tren + co * 0.3, wP, h - tren - co * 1.2, a, b, u, c, s, co)
  } else if (b.chuR) veThuoc(ctx, x, tren + co * 0.3, wP, h - tren - co * 0.9, a, b, u, c, s, co)
}
export const drawPhu = vePhuKe<Canh>
/** Kéo thẳng chấm đỏ. Khung đồ thị tính với cỡ chữ gần đúng, sai lệch vài px không đáng kể khi kéo theo độ dời. */
const tyLe = (d: DiemVe) => {
  const k = khungDo(d.width, d.height, d.height * 0.13, Math.min(d.width / 25, d.height / 15))
  return { sx: 10 / k.w, sy: 10 / k.h }
}
export const keo: KeoDef<KeVaChoi<Canh>> = {
  tim: (s, p, d) => (canhNay(s).la !== null || (p.buoc === 2 && d.x < d.width * 0.62) ? 'la' : null),
  toi: (_s, p, _ten, d, dau): Params => {
    if (!dau) return p
    const { sx, sy } = tyLe(d)
    return { ...p, xLa: dau.p.xLa + (d.x - dau.d.x) * sx, yLa: dau.p.yLa - (d.y - dau.d.y) * sy }
  },
}
