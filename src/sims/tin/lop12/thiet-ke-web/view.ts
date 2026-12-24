import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { KeoDef, Palette, Params, View } from '../../../../engine/models/types.ts'
import { veBieuTuong } from '../../../../engine/views/bieuTuong.ts'
import { keoKe, veKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import { giaySang } from '../../../../engine/views/veKhoiXien.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { chuaNut, chuVua, coTo, type Khung, nenPhang, veKhung } from '../../../../engine/views/veTin.ts'
import { bamTrang, BUOC, type Canh, CHA, CHU, DE, tenMuc } from './model.ts'
import { veTrinhDuyet } from '../../../../engine/views/veHtml.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'

/** Chỗ các ý trả lời của lần vẽ gần nhất, để biết bấm vào ý nào. */
const choY = new WeakMap<object, { x: number; y: number; w: number; h: number }[]>()
const X_CAY = [0.5, 0.135, 0.41, 0.795, 0.31, 0.51, 0.7, 0.895]
const san = (cd: Canh): San => {
  const y = (k: number) => (k === 0 ? 0.2 : k < 4 ? 0.52 : 0.84)
  return {
    chua: true,
    vat: [
      ...CHA.map((_, k): Vat => ({ k: `t${k}`, hinh: 'o', x: X_CAY[k], y: y(k), r: k ? 0.075 : 0.085, rk: k === 0 ? 0.3 : k < 4 ? 0.235 : 0.17, rong: k < 4 ? 2 : 1.6, chu: tenMuc(cd.de, k), mau: cd.qua?.includes(k) ? 'yellow' : k === cd.dich ? 'green' : 'surface', noi: k === cd.o })),
      { k: 'nguoi', hinh: 'dau0', x: X_CAY[cd.o ?? 0], y: y(cd.o ?? 0), dy: -0.12, r: 0.045, net: cd.o === cd.dich ? 'cuoi' : 'vui' },
    ],
    noi: CHA.flatMap((cha, k) => (cha < 0 ? [] : [{ a: `t${cha}`, b: `t${k}`, dam: cd.qua?.includes(k), mau: cd.qua?.includes(k) ? 'accent' as const : 'muted' as const }])),
  }
}
/** Trang web đang lắp: phần chưa có thì để trống, phần đang nói thì có viền đậm. */
function veLap(ctx: CanvasRenderingContext2D, cd: Canh, k: Khung, co: number, c: Palette): void {
  const D = DE[cd.de]
  const phan = cd.phan ?? 0
  const t = veTrinhDuyet(ctx, k, { ten: phan >= 1 ? D.ten : '', diaChi: k.h < 300 ? undefined : phan >= 1 ? D.diaChi : '', hinh: phan >= 1 ? D.hinh : undefined }, c, co)
  const cao = [0.26, 0.17, 0.39, 0.18].map((f) => f * t.h)
  const y = [0, 1, 2, 3].map((i) => t.y + cao.slice(0, i).reduce((a, b) => a + b, 0))
  ctx.textBaseline = 'middle'
  const vien = (i: number) => { if (cd.noi === i + 2) veKhung(ctx, t.x + 1, y[i] + 1, t.w - 2, cao[i] - 2, 5, null, c.accent, 4.5 * c.line) }
  if (phan >= 2) {
    veKhung(ctx, t.x, y[0], t.w, cao[0] - 2, 5, phaMau(ctx, c.surface, c.blue, 0.4), null)
    const r = Math.min(cao[0] * 0.33, t.w * 0.08)
    veKhung(ctx, t.x + t.w * 0.05, y[0] + cao[0] / 2 - r, r * 2, r * 2, r, c.surface, c.ink, 2 * c.line)
    veBieuTuong(ctx, D.hinh, t.x + t.w * 0.05 + r, y[0] + cao[0] / 2, r * 0.68, c)
    ctx.fillStyle = c.text
    ctx.textAlign = 'left'
    chuVua(ctx, D.ten, t.x + t.w * 0.05 + r * 2.6, y[0] + cao[0] / 2, t.w * 0.9 - r * 2.8, Math.min(co * 1.7, cao[0] * 0.5), c.font, true)
  }
  if (phan >= 3) {
    veKhung(ctx, t.x, y[1], t.w, cao[1] - 2, 5, phaMau(ctx, c.surface, c.accent, 0.3), null)
    ctx.fillStyle = c.text
    ctx.textAlign = 'center'
    ;[CHU.chuTrang, ...D.muc].forEach((m, i) => chuVua(ctx, m, t.x + (t.w * (i + 0.5)) / 4, y[1] + cao[1] / 2, t.w * 0.23, Math.min(co, cao[1] * 0.6), c.font, true))
  }
  if (phan >= 4) D.khoi.forEach((b, i) => {
    const w = t.w / 3
    const x = t.x + i * w
    veKhung(ctx, x + w * 0.06, y[2] + cao[2] * 0.07, w * 0.88, cao[2] * 0.86, 7, phaMau(ctx, c.surface, c.yellow, 0.3), c.ink, 1.6 * c.line)
    veBieuTuong(ctx, b.hinh, x + w / 2, y[2] + cao[2] * 0.37, Math.min(cao[2] * 0.22, w * 0.2), c)
    ctx.fillStyle = c.text
    ctx.textAlign = 'center'
    chuVua(ctx, b.ten, x + w / 2, y[2] + cao[2] * 0.77, w * 0.8, Math.min(co, cao[2] * 0.24), c.font, true)
  })
  if (phan >= 5) {
    veKhung(ctx, t.x, y[3], t.w, cao[3], 5, phaMau(ctx, c.surface, c.muted, 0.35), null)
    ctx.fillStyle = c.text
    ctx.textAlign = 'center'
    chuVua(ctx, CHU.lienHe, t.x + t.w / 2, y[3] + cao[3] / 2, t.w * 0.9, Math.min(co, cao[3] * 0.6), c.font)
  }
  // Phần chưa lắp: ô nét đứt.
  for (let i = 0; i < 4; i++) if (phan < i + 2) {
    ctx.setLineDash([6, 6])
    veKhung(ctx, t.x + 2, y[i] + 2, t.w - 4, cao[i] - 5, 5, null, c.muted, 1.5 * c.line)
    ctx.setLineDash([])
  }
  for (let i = 0; i < 4; i++) vien(i)
  if (cd.noi === 1) veKhung(ctx, k.x + co * 0.4, k.y + co * 0.2, Math.min(k.w - co * 1.5, co * 17), co * 1.7, 6, null, c.accent, 4 * c.line)
}
function veMau(ctx: CanvasRenderingContext2D, s: object, cd: Canh, k: Khung, co: number, c: Palette): void {
  const D = DE[cd.de]
  const gd = cd.gd ?? 0
  const t = gd >= 2 ? veTrinhDuyet(ctx, k, { ten: D.ten, hinh: D.hinh }, c, co) : k
  if (gd < 2) veKhung(ctx, k.x, k.y, k.w, k.h, 10, c.surface, c.ink, 2.6 * c.line)
  const h = t.h / 5.2
  const x = t.x + t.w * 0.05
  const w = t.w * 0.9
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'left'
  ctx.fillStyle = c.text
  chuVua(ctx, gd === 4 ? `${CHU.ketQua}: ${D.hoi}` : D.hoi, x, t.y + h * 0.65, w, Math.min(co * 1.3, h * 0.62), c.font, true)
  const cho: { x: number; y: number; w: number; h: number }[] = []
  if (gd >= 1) D.y.forEach((y, i) => {
    const yo = t.y + h * (1.35 + i)
    const chon = cd.chon === i
    cho.push({ x, y: yo, w, h: h * 0.84 })
    const ch = Math.min(co * 1.1, h * 0.52)
    if (gd < 4) {
      veKhung(ctx, x, yo, w, h * 0.84, 8, chon ? phaMau(ctx, c.surface, c.yellow, 0.6) : phaMau(ctx, c.surface, c.grid, 0.4), chon ? c.accent : c.muted, (chon ? 3 : 1.4) * c.line)
      const r = h * 0.2
      ctx.beginPath()
      ctx.arc(x + r * 2.2, yo + h * 0.42, r, 0, Math.PI * 2)
      ctx.fillStyle = c.surface
      ctx.fill()
      ctx.strokeStyle = c.ink
      ctx.lineWidth = 2 * c.line
      ctx.stroke()
      if (chon) {
        ctx.beginPath()
        ctx.arc(x + r * 2.2, yo + h * 0.42, r * 0.55, 0, Math.PI * 2)
        ctx.fillStyle = c.accent
        ctx.fill()
      }
      ctx.fillStyle = c.text
      chuVua(ctx, y, x + r * 4.2, yo + h * 0.43, w - r * 5, ch, c.font, true)
    } else if (cd.dem) {
      // Thanh ngang dài theo số người chọn.
      const [xt, wt] = [x + w * 0.34, w * 0.5]
      const n = cd.dem[i]
      ctx.fillStyle = c.text
      chuVua(ctx, y, x, yo + h * 0.43, w * 0.32, ch, c.font, chon)
      veKhung(ctx, xt, yo + h * 0.12, Math.max(4, (wt * n) / Math.max(...cd.dem)), h * 0.6, 4, [c.blue, c.green, c.yellow][i], c.ink, (chon ? 3 : 1.6) * c.line)
      ctx.fillStyle = c.text
      chuVua(ctx, `${n}`, xt + (wt * n) / Math.max(...cd.dem) + co * 0.5, yo + h * 0.43, w * 0.12, ch, c.font, true)
    }
  })
  choY.set(s, gd < 1 ? [] : cho)
  if (gd >= 1 && gd < 4) {
    const wn = Math.min(w * 0.3, co * 6)
    const yn = t.y + h * 4.38
    veKhung(ctx, x + w - wn, yn, wn, h * 0.68, 8, gd === 3 ? c.accent : c.muted, c.ink, 2 * c.line)
    ctx.fillStyle = c.surface
    ctx.textAlign = 'center'
    chuVua(ctx, CHU.gui, x + w - wn / 2, yn + h * 0.35, wn * 0.8, Math.min(co, h * 0.48), c.font, true)
  }
}
export function draw(ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void {
  const cd = s.canh[s.i]
  if (s.the || cd.loai === 'cay') return veKe(ctx, s, view, san)
  nenPhang(ctx, view)
  const { width: w, height: h, palette: c } = view
  const tren = chuaNut(view)
  const k: Khung = { x: w * 0.04, y: tren, w: w * 0.92, h: h - tren - h * 0.03 }
  const co = coTo(view) * (view.width < 480 ? 0.95 : 1)
  if (cd.loai === 'lap') veLap(ctx, cd, k, co, giaySang(ctx, c))
  else veMau(ctx, s, cd, k, co, giaySang(ctx, c))
}
export const drawPhu = vePhuKe<Canh>
const goc = keoKe<Canh>(san, bamTrang)
export const keo: KeoDef<KeVaChoi<Canh>> = {
  ...goc,
  tim: (s, p, d) => {
    if (s.the || p.buoc !== BUOC.mau) return s.the || p.buoc === BUOC.cay ? goc.tim(s, p, d) : null
    const i = (choY.get(s) ?? []).findIndex((o) => d.x >= o.x && d.x <= o.x + o.w && d.y >= o.y && d.y <= o.y + o.h)
    return i < 0 ? null : `y${i}`
  },
  bam: (s, p, ten) => (ten[0] === 'y' && !s.the ? { ...p, tl: Number(ten[1]) } : goc.bam!(s, p, ten)),
}
