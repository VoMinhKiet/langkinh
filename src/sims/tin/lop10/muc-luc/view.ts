// Hình: trang dàn ý, ba trang sách với chai màu của mẫu định dạng, và tập trang xếp như thẻ thư viện có số trang ở góc. Chỉ có hình học và màu.
import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { canhNay } from '../../../../engine/models/kichBan.ts'
import { buocCu, vaoBuoc } from '../../../../engine/models/tungDong.ts'
import type { Palette, Params, View } from '../../../../engine/models/types.ts'
import { veBieuTuong } from '../../../../engine/views/bieuTuong.ts'
import { mauChu, phaMau } from '../../../../engine/views/drawing.ts'
import { mauToi } from '../../../../engine/views/khoi3d.ts'
import { chuVua, coTo, nenPhang, veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHEN_SAU, CHU, CHUONG, chuongCua, DAN_Y, SO_TRANG } from './model.ts'

type Ctx = CanvasRenderingContext2D
type C<K extends Canh['kieu']> = Extract<Canh, { kieu: K }>
const lan = (a: number, b: number, u: number) => a + (b - a) * u
/** Tờ giấy có bóng và mép giấy phía sau. */
function veTo(ctx: Ctx, x: number, y: number, w: number, h: number, c: Palette, nen = c.surface): void {
  veKhung(ctx, x + 6, y + 7, w, h, 6, phaMau(ctx, c.surface, mauToi(ctx, c), 0.24), null)
  veKhung(ctx, x + 3, y + 3, w, h, 6, phaMau(ctx, c.surface, c.grid, 0.5), c.ink, 1.4 * c.line)
  veKhung(ctx, x, y, w, h, 6, nen, c.ink, 2.2 * c.line)
}
const chu = (ctx: Ctx, s: string, x: number, y: number, w: number, co: number, mau: string, c: Palette, can: CanvasTextAlign = 'left', dam = true) => {
  ctx.fillStyle = mau
  ctx.textAlign = can
  ctx.textBaseline = 'middle'
  chuVua(ctx, s, x, y, w, co, c.font, dam)
}
const mauChuong = (c: Palette) => [c.blue, c.green, c.yellow]
function veDanY(ctx: Ctx, { width: w, height: h }: View, a: C<'danY'>, b: C<'danY'>, u: number, c: Palette, co: number): void {
  const wT = Math.min(w * 0.86, h * 1.25)
  const [x, y, hT] = [(w - wT) / 2, h * 0.05, h * 0.88]
  veTo(ctx, x, y, wT, hT, c)
  const d = hT / (DAN_Y.length + 0.6)
  DAN_Y.forEach((m, i) => {
    const xong = (k: C<'danY'>) => k.cap >= m.cap
    const [co1, co2] = [xong(a) && m.cap === 1 ? 1.5 : 1, xong(b) && m.cap === 1 ? 1.5 : 1]
    const thut = lan(a.thut && m.cap === 2 ? 1 : 0, b.thut && m.cap === 2 ? 1 : 0, u) * co * 3.2
    const yD = y + d * (i + 0.8)
    const moi = b.cap === m.cap && a.cap < m.cap
    if (moi) veKhung(ctx, x + 10, yD - d * 0.44, (wT - 20) * u, d * 0.88, 6, phaMau(ctx, c.surface, c.yellow, 0.5), null)
    if (b.thut && m.cap === 2) {
      ctx.strokeStyle = c.muted
      ctx.lineWidth = 2 * c.line
      ctx.globalAlpha = u
      ctx.beginPath()
      ctx.moveTo(x + co * 5.8, yD - d * (DAN_Y[i - 1].cap === 1 ? 0.52 : 1))
      ctx.lineTo(x + co * 5.8, yD)
      ctx.lineTo(x + co * 7.2, yD)
      ctx.stroke()
      ctx.globalAlpha = 1
    }
    if (xong(b)) {
      const t = moi ? u : 1
      const wN = co * 3.6
      ctx.globalAlpha = t
      veKhung(ctx, x + co * 0.9, yD - co * 0.75, wN, co * 1.5, co * 0.4, phaMau(ctx, c.surface, m.cap === 1 ? c.red : c.blue, 0.4), c.ink, 1.6 * c.line)
      chu(ctx, CHU.cap[m.cap], x + co * 0.9 + wN / 2, yD + 1, wN * 0.86, co * 0.85, c.text, c, 'center')
      ctx.globalAlpha = 1
    }
    chu(ctx, m.ten, x + co * lan(a.cap ? 5.2 : 1.6, b.cap ? 5.2 : 1.6, u) + thut, yD, wT - co * 6 - thut, Math.min(co * lan(co1, co2, u), d * 0.7), xong(b) && m.cap === 1 ? mauChu(ctx, c.red, c) : c.text, c, 'left', xong(b))
  })
}
/** Một trang sách nhỏ: đề mục, vài dòng chữ mờ và một tấm ảnh. */
function veTrangSach(ctx: Ctx, x: number, y: number, w: number, h: number, ten: string, mau: string, so: number, c: Palette, co: number, sang: boolean): void {
  veTo(ctx, x, y, w, h, c)
  if (sang) veKhung(ctx, x + 6, y + h * 0.06, w - 12, h * 0.17, 6, phaMau(ctx, c.surface, c.yellow, 0.6), null)
  chu(ctx, ten, x + w * 0.08, y + h * 0.15, w * 0.84, Math.min(co * 1.35, h * 0.12), mauChu(ctx, mau, c), c)
  veKhung(ctx, x + w * 0.08, y + h * 0.235, w * 0.3, h * 0.018, 2, mau, null)
  const dong = (yD: number, r: number) => veKhung(ctx, x + w * 0.08, y + h * yD, w * r, h * 0.026, 3, phaMau(ctx, c.surface, c.muted, 0.35), null)
  dong(0.32, 0.84)
  dong(0.39, 0.78)
  dong(0.46, 0.5)
  const [xa, ya, wa, ha] = [x + w * 0.08, y + h * 0.54, w * 0.84, h * 0.3]
  veKhung(ctx, xa, ya, wa, ha, 4, phaMau(ctx, c.surface, c.sky, 0.8), c.ink, 1.4 * c.line)
  veBieuTuong(ctx, (['lich', 'nang', 'banh'] as const)[so], xa + wa / 2, ya + ha / 2, Math.min(wa, ha) * 0.4, c)
  chu(ctx, String([2, 4, 7][so]), x + w / 2, y + h * 0.92, w * 0.3, co * 0.8, c.muted, c, 'center')
}
function veMau(ctx: Ctx, { width: w, height: h }: View, a: C<'mau'>, b: C<'mau'>, u: number, c: Palette, co: number): void {
  const n = CHUONG.length
  const mauMoi = [c.red, c.green, c.particle2][b.mau]
  const wP = Math.min(w * 0.28, h * 0.5)
  const hP = Math.min(wP * 1.35, h * 0.62)
  const kh = (w - wP * n) / (n + 1)
  const yP = h * 0.34
  // Mẫu định dạng (hoặc cây bút sửa tay) nằm ở trên, nối xuống từng đề mục.
  const [xM, yM, wM, hM] = [w / 2, h * 0.14, Math.min(w * 0.62, co * 16), h * 0.17]
  const cho = (i: number): readonly [number, number] => [kh + i * (wP + kh) + wP * 0.5, yP + hP * 0.07]
  const daSua = b.lan > 0
  if (b.dungMau) {
    CHUONG.forEach((_, i) => {
      const [x, y] = cho(i)
      ctx.strokeStyle = daSua ? mauMoi : c.muted
      ctx.lineWidth = (daSua ? 5 : 2.6) * c.line
      ctx.lineCap = 'round'
      ctx.setLineDash(daSua ? [] : [6, 7])
      ctx.beginPath()
      ctx.moveTo(xM, yM + hM / 2)
      const t = daSua && a.lan === 0 ? u : 1
      ctx.quadraticCurveTo(xM, y - (y - yM) * 0.2, lan(xM, x, t), lan(yM + hM / 2, y, t))
      ctx.stroke()
      ctx.setLineDash([])
    })
    veKhung(ctx, xM - wM / 2, yM - hM / 2, wM, hM, 12, phaMau(ctx, c.surface, daSua ? mauMoi : c.blue, 0.3), c.ink, 2.6 * c.line)
    ctx.beginPath()
    ctx.arc(xM - wM / 2 + hM * 0.6, yM, hM * 0.3, 0, Math.PI * 2)
    ctx.fillStyle = daSua ? mauMoi : c.blue
    ctx.fill()
    ctx.strokeStyle = c.ink
    ctx.stroke()
    chu(ctx, CHU.mau, xM - wM / 2 + hM * 1.1, yM, wM - hM * 1.4, co * 1.25, c.text, c)
  }
  CHUONG.forEach((t, i) => {
    const doi = b.dungMau ? daSua && (a.lan > 0 || u > 0.75) : i < b.da && (i < a.da || u > 0.6)
    const x = kh + i * (wP + kh)
    veTrangSach(ctx, x, yP, wP, hP, t, doi ? mauMoi : c.blue, i, c, co, i === b.dang || (b.dungMau && a.lan === 0 && daSua))
  })
  if (!b.dungMau) {
    veKhung(ctx, w / 2 - co * 5.4, h * 0.13, co * 10.8, co * 2, co * 0.5, phaMau(ctx, c.surface, b.lan > 1 ? c.red : c.yellow, 0.4), c.ink, 2 * c.line)
    chu(ctx, CHU.lan(b.lan), w / 2, h * 0.13 + co, co * 10, co * 1.1, c.text, c, 'center')
    if (b.dang >= 0) {
      const [x1, y1] = a.dang >= 0 ? cho(a.dang) : [w * 0.5, h * 0.2]
      const [x2, y2] = cho(b.dang)
      const r = Math.min(w, h) * 0.075
      veBieuTuong(ctx, 'but', lan(x1, x2, u) + r * 0.9, lan(y1, y2, u) - r * 0.4 - Math.sin(u * Math.PI) * h * 0.08, r, c)
    }
  }
}
function veMucLuc(ctx: Ctx, { width: w, height: h }: View, a: C<'mucLuc'>, b: C<'mucLuc'>, u: number, c: Palette, co: number): void {
  const wT = w * (w < 480 ? 0.5 : 0.44)
  const [x, y, hT] = [w * 0.025, h * 0.05, h * 0.88]
  veTo(ctx, x, y, wT, hT, c)
  chu(ctx, CHU.mucLuc, x + wT / 2, y + hT * 0.08, wT * 0.8, co * 1.25, c.text, c, 'center')
  const d = (hT * 0.84) / DAN_Y.length
  DAN_Y.forEach((m, i) => {
    const q = b.dong[i]
    const yD = y + hT * 0.14 + d * (i + 0.5)
    const lui = m.cap === 2 ? co * 1.2 : 0
    const mau = mauChuong(c)[chuongCua(m.trang)]
    if (q.sai) veKhung(ctx, x + 6, yD - d * 0.42, wT - 12, d * 0.84, 6, phaMau(ctx, c.surface, c.red, 0.28), c.red, 2 * c.line)
    else if (b.moi) veKhung(ctx, x + 6, yD - d * 0.42, (wT - 12) * u, d * 0.84, 6, phaMau(ctx, c.surface, c.green, 0.3), null)
    if (m.cap === 1) veKhung(ctx, x + co * 0.6, yD - d * 0.26, co * 0.4, d * 0.52, 2, mau, c.ink, 1.2 * c.line)
    const wC = wT - co * 4.2 - lui
    chu(ctx, m.ten, x + co * 1.4 + lui, yD, wC, co * (m.cap === 1 ? 1.05 : 0.92), c.text, c, 'left', m.cap === 1)
    // Số trang lật như bảng số khi cập nhật.
    const doi = a.dong[i].ghi !== q.ghi
    ctx.save()
    const xS = x + wT - co * 1.5
    ctx.translate(xS, yD)
    if (doi) ctx.scale(1, Math.abs(Math.cos(Math.min(1, u) * Math.PI)))
    chu(ctx, String(doi && u < 0.5 ? a.dong[i].ghi : q.ghi), 0, 0, co * 2, co * 1.1, q.sai ? mauChu(ctx, c.red, c) : c.text, c, 'center')
    ctx.restore()
  })
  // Tập trang xếp gối nhau như thẻ thư viện, mỗi trang ló ra mép trái và số trang.
  const x0 = x + wT + w * 0.05
  const n = SO_TRANG + b.them
  const hP = Math.min(h * 0.66, (w - x0) * 1.1)
  const wP = Math.min(hP * 0.66, (w - x0) * 0.42)
  const buoc = (so: number) => (w * 0.975 - x0 - wP) / (so - 1)
  const nghieng = Math.min(h * 0.16, 60)
  const to = (i: number, xT: number, yT: number, so: number, anh: boolean, goc: number) => {
    const k = anh ? -1 : chuongCua(goc)
    const mau = anh ? c.particle2 : k < 0 ? c.grid : mauChuong(c)[k]
    veKhung(ctx, xT + 4, yT + 4, wP, hP, 6, phaMau(ctx, c.surface, mauToi(ctx, c), 0.3), null)
    veKhung(ctx, xT, yT, wP, hP, 6, anh ? phaMau(ctx, c.surface, c.sky, 0.6) : c.surface, c.ink, 2 * c.line)
    veKhung(ctx, xT, yT, Math.min(wP, buoc(n) * 0.96), co * 1.8, 6, phaMau(ctx, c.surface, mau, 0.62), c.ink, 1.6 * c.line)
    chu(ctx, String(so), xT + Math.min(wP, buoc(n) * 0.96) / 2, yT + co * 0.95, buoc(n) * 0.9, co, c.text, c, 'center')
    if (i !== n - 1) return
    for (const q of [0.32, 0.4, 0.48, 0.62, 0.7]) veKhung(ctx, xT + wP * 0.12, yT + hP * q, wP * (q === 0.48 ? 0.45 : 0.74), hP * 0.022, 2, phaMau(ctx, c.surface, c.muted, 0.35), null)
  }
  for (let i = 0; i < n; i++) {
    const anh = i >= CHEN_SAU && i < CHEN_SAU + b.them
    const goc = i < CHEN_SAU ? i + 1 : i - b.them + 1
    const moi = b.them > a.them
    const xM = x0 + i * buoc(n)
    const yM = h * 0.9 - hP - nghieng + (i / Math.max(1, n - 1)) * nghieng
    if (!moi) {
      to(i, xM, yM, i + 1, anh, goc)
      continue
    }
    const xC = x0 + (goc - 1) * buoc(SO_TRANG)
    to(i, anh ? xM : lan(xC, xM, u), anh ? lan(-hP, yM, u) : yM, u > 0.7 || anh || i < CHEN_SAU ? i + 1 : goc, anh, goc)
  }
}
export function draw(ctx: Ctx, s: KeVaChoi<Canh>, _p: Params, view: View): void {
  nenPhang(ctx, view)
  const { palette: c } = view
  const u = vaoBuoc(s)
  const [a, b] = [s.canh[buocCu(s)], canhNay(s)]
  const co = coTo(view)
  ctx.save()
  if (b.kieu === 'danY') veDanY(ctx, view, a as C<'danY'>, b, u, c, co)
  else if (b.kieu === 'mau') veMau(ctx, view, a as C<'mau'>, b, u, c, co)
  else veMucLuc(ctx, view, a as C<'mucLuc'>, b, u, c, co)
  ctx.restore()
}
