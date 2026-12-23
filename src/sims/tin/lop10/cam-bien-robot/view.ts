// Hình: robot hai bánh nhìn ngang (thấy cả ruột), sóng siêu âm lan tới thùng hàng, hai mắt dò vạch nhìn từ dưới, và robot quay đầu nhìn từ trên. Chỉ có hình học và màu.
import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { canhNay } from '../../../../engine/models/kichBan.ts'
import { buocCu, vaoBuoc } from '../../../../engine/models/tungDong.ts'
import type { KeoDef, Palette, Params, View } from '../../../../engine/models/types.ts'
import { drawArrow, phaMau } from '../../../../engine/views/drawing.ts'
import { mauToi } from '../../../../engine/views/khoi3d.ts'
import { vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import { veBongDat, veHopXien } from '../../../../engine/views/veKhoiXien.ts'
import { chuaNut, chuVua, coTo, nenPhang, veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, GOC_QUET, MAT, NUA_VACH, type Phan } from './model.ts'

type Ctx = CanvasRenderingContext2D
type C<K extends Canh['kieu']> = Extract<Canh, { kieu: K }>
const lan = (a: number, b: number, u: number) => a + (b - a) * u
const DO = Math.PI / 180
const tron = (ctx: Ctx, x: number, y: number, r: number, nen: string | null, vien: string | null, net: number) => {
  ctx.beginPath()
  ctx.arc(x, y, Math.max(0, r), 0, Math.PI * 2)
  if (nen) { ctx.fillStyle = nen; ctx.fill() }
  if (vien) { ctx.strokeStyle = vien; ctx.lineWidth = net; ctx.stroke() }
}
function veBanh(ctx: Ctx, x: number, y: number, r: number, goc: number, c: Palette): void {
  const toi = mauToi(ctx, c)
  tron(ctx, x, y, r, phaMau(ctx, toi, c.surface, 0.12), c.ink, 2 * c.line)
  tron(ctx, x, y, r * 0.62, c.yellow, c.ink, 1.6 * c.line)
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(goc * DO)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.4 * c.line
  ctx.beginPath()
  for (let i = 0; i < 3; i++) {
    ctx.moveTo(0, 0)
    ctx.lineTo(Math.cos(i * 120 * DO) * r * 0.58, Math.sin(i * 120 * DO) * r * 0.58)
  }
  ctx.stroke()
  ctx.restore()
  tron(ctx, x, y, r * 0.16, c.surface, c.ink, 1.4 * c.line)
}
/** Robot nhìn ngang, mũi quay sang phải. (x, y) là chỗ giữa hai bánh chạm sàn, `r` là nửa chiều dài thân. Trả về chỗ của từng phần. */
function veXe(ctx: Ctx, x: number, y: number, r: number, goc: number, noi: readonly Phan[], c: Palette): Record<Phan, readonly [number, number]> {
  const net = 2.2 * c.line
  const [yT, yD] = [y - r * 1.12, y - r * 0.36]
  const sang = (p: Phan) => noi.includes(p)
  veBongDat(ctx, x, y + r * 0.03, r * 1.15, c)
  // Vỏ nhựa trong để thấy bảng mạch và động cơ bên trong.
  veKhung(ctx, x - r, yT, r * 2, yD - yT, r * 0.24, phaMau(ctx, c.surface, c.sky, 0.55), c.ink, net)
  veKhung(ctx, x - r * 0.9, yT + r * 0.06, r * 1.8, r * 0.09, r * 0.04, phaMau(ctx, c.surface, c.sky, 0.15), null)
  // Bảng mạch.
  const [mx, my, mw, mh] = [x - r * 0.52, yT + r * 0.24, r * 0.98, r * 0.24]
  if (sang('mach')) veKhung(ctx, mx - 7, my - 7, mw + 14, mh + 14, 8, phaMau(ctx, c.surface, c.yellow, 0.6), c.accent, 3 * c.line)
  veKhung(ctx, mx, my, mw, mh, 3, c.green, c.ink, net * 0.8)
  veKhung(ctx, mx + mw * 0.36, my + mh * 0.2, mw * 0.28, mh * 0.6, 2, mauToi(ctx, c), null)
  ctx.fillStyle = c.yellow
  for (let i = 0; i < 4; i++) ctx.fillRect(mx + mw * (0.06 + i * 0.07), my + mh * 0.3, mw * 0.035, mh * 0.4)
  for (let i = 0; i < 3; i++) tron(ctx, mx + mw * (0.74 + i * 0.09), my + mh * 0.5, mh * 0.13, [c.red, c.yellow, c.blue][i], null, 0)
  // Động cơ, trục nối tới bánh sau.
  const [dx, dy, dw, dh] = [x - r * 0.22, yD - r * 0.25, r * 0.46, r * 0.21]
  ctx.strokeStyle = c.ink
  ctx.lineWidth = r * 0.06
  ctx.beginPath()
  ctx.moveTo(dx, dy + dh * 0.6)
  ctx.lineTo(x - r * 0.58, dy + dh * 0.6)
  ctx.stroke()
  if (sang('dongCo')) veKhung(ctx, dx - 7, dy - 7, dw + 14, dh + 14, 8, phaMau(ctx, c.surface, c.yellow, 0.6), c.accent, 3 * c.line)
  veKhung(ctx, dx, dy, dw, dh, dh * 0.3, c.grid, c.ink, net * 0.8)
  veKhung(ctx, dx + dw * 0.7, dy, dw * 0.3, dh, dh * 0.3, c.red, c.ink, net * 0.8)
  // Đầu cảm biến siêu âm: hai ống tròn như hai con mắt.
  const [sx, sy] = [x + r * 0.98, yT + r * 0.24]
  if (sang('mat')) veKhung(ctx, sx - r * 0.13, sy - r * 0.3, r * 0.5, r * 0.6, 8, phaMau(ctx, c.surface, c.yellow, 0.6), c.accent, 3 * c.line)
  veKhung(ctx, sx - r * 0.06, sy - r * 0.24, r * 0.16, r * 0.48, 4, c.blue, c.ink, net * 0.8)
  for (const k of [-1, 1]) {
    veKhung(ctx, sx + r * 0.08, sy + k * r * 0.115 - r * 0.09, r * 0.2, r * 0.18, r * 0.05, c.surface, c.ink, net * 0.8)
    veKhung(ctx, sx + r * 0.2, sy + k * r * 0.115 - r * 0.09, r * 0.08, r * 0.18, r * 0.03, mauToi(ctx, c), null)
  }
  // Dây nối.
  ctx.strokeStyle = c.red
  ctx.lineWidth = 2.4 * c.line
  ctx.beginPath()
  ctx.moveTo(mx + mw, my + mh * 0.5)
  ctx.quadraticCurveTo(mx + mw + r * 0.22, my + mh * 1.3, sx - r * 0.06, sy + r * 0.1)
  ctx.moveTo(mx + mw * 0.1, my + mh)
  ctx.quadraticCurveTo(mx + mw * 0.05, my + mh * 2, dx + dw * 0.5, dy)
  ctx.stroke()
  for (const k of [-0.58, 0.58]) veBanh(ctx, x + k * r, y - r * 0.32, r * 0.32, goc, c)
  return { mat: [sx + r * 0.08, sy], mach: [mx + mw * 0.5, my + mh * 0.5], dongCo: [dx + dw * 0.5, dy + dh * 0.5] }
}
/** Robot nhìn từ trên, mũi hướng lên. `dau` là góc servo của cảm biến. */
function veXeTren(ctx: Ctx, x: number, y: number, r: number, than: number, dau: number, c: Palette): void {
  const net = 2.2 * c.line
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(than * DO)
  for (const k of [-1, 1]) veKhung(ctx, k * r * 0.86 - r * 0.15, -r * 0.42, r * 0.3, r * 0.84, r * 0.1, phaMau(ctx, mauToi(ctx, c), c.surface, 0.15), c.ink, net)
  veKhung(ctx, -r * 0.72, -r * 0.9, r * 1.44, r * 1.8, r * 0.3, phaMau(ctx, c.surface, c.blue, 0.5), c.ink, net)
  veKhung(ctx, -r * 0.45, -r * 0.1, r * 0.9, r * 0.72, 4, c.green, c.ink, net * 0.8)
  veKhung(ctx, -r * 0.16, r * 0.1, r * 0.32, r * 0.32, 2, mauToi(ctx, c), null)
  ctx.translate(0, -r * 0.62)
  ctx.rotate(dau * DO)
  tron(ctx, 0, 0, r * 0.2, c.grid, c.ink, net * 0.8)
  veKhung(ctx, -r * 0.46, -r * 0.3, r * 0.92, r * 0.22, 4, c.blue, c.ink, net * 0.8)
  for (const k of [-1, 1]) veKhung(ctx, k * r * 0.24 - r * 0.15, -r * 0.46, r * 0.3, r * 0.18, 3, c.surface, c.ink, net * 0.8)
  ctx.restore()
}
/** Thẻ chữ nhỏ có nền giấy. */
function veNhan(ctx: Ctx, chu: string, x: number, y: number, co: number, c: Palette, nen: string = c.surface, rong = 9): void {
  const [w, h] = [Math.min(rong, Math.max(3.4, chu.length * 0.62 + 1)) * co, co * 1.7]
  veKhung(ctx, x - w / 2, y - h / 2, w, h, h * 0.3, nen, c.ink, 1.8 * c.line)
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  chuVua(ctx, chu, x, y + co * 0.05, w - co * 0.6, co, c.font, true)
}
const TREN = (view: View) => (view.haiHinh === false && view.width > 480 ? 8 : chuaNut(view))

function vePhan(ctx: Ctx, view: View, a: C<'phan'>, b: C<'phan'>, u: number): void {
  const { width: w, height: h, palette: c } = view
  const co = coTo(view)
  const r = Math.min(w * 0.23, h * 0.34)
  const [x, y] = [w * 0.5, h * 0.8]
  const cho = veXe(ctx, x, y, r, lan(a.quay, b.quay, u), b.noi, c)
  const nhan: Record<Phan, readonly [number, number]> = { mat: [Math.min(w - co * 3.6, x + r * 1.85), y - r * 1.62], mach: [x - r * 0.05, y - r * 1.72], dongCo: [Math.max(co * 3.4, x - r * 1.75), y - r * 1.25] }
  for (const p of ['mat', 'mach', 'dongCo'] as const) {
    if (b.noi.length > 0 && !b.noi.includes(p)) continue
    const [[nx, ny], [px, py]] = [nhan[p], cho[p]]
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 2 * c.line
    ctx.beginPath()
    ctx.moveTo(nx, ny)
    ctx.lineTo(px, py)
    ctx.stroke()
    tron(ctx, px, py, 4 * c.line, c.yellow, c.ink, 1.4 * c.line)
    veNhan(ctx, CHU[p], nx, ny, co, c, phaMau(ctx, c.surface, p === 'mat' ? c.blue : p === 'mach' ? c.green : c.red, 0.35))
  }
  // Tín hiệu chạy theo dây: cảm biến tới mạch, mạch tới động cơ.
  if (u >= 1 || b.noi.length === 0) return
  const chay = (p: readonly [number, number], q: readonly [number, number], t: number) => { if (t > 0 && t < 1) tron(ctx, lan(p[0], q[0], t), lan(p[1], q[1], t), r * 0.06, c.yellow, c.ink, 2 * c.line) }
  if (b.noi.length > 1) {
    chay(cho.mat, cho.mach, u * 2)
    chay(cho.mach, cho.dongCo, u * 2 - 1)
  } else if (b.noi[0] === 'mach') chay(cho.mat, cho.mach, u)
  else if (b.noi[0] === 'dongCo') chay(cho.mach, cho.dongCo, u)
}
/** Chỗ đặt robot, sàn và thước đo của bước siêu âm; dùng chung cho vẽ và kéo. */
function khungSong(view: { width: number; height: number }) {
  const { width: w, height: h } = view
  const r = Math.min(w * 0.12, h * 0.2)
  const x = r * 1.2 + 8
  const san = h * 0.74
  const mui = x + r * 1.26
  return { r, x, san, mui, px: (w - mui - Math.min(w * 0.13, h * 0.22) - 16) / 200, mat: san - r * 0.88 }
}
function veSong(ctx: Ctx, view: View, b: C<'song'>, u: number): void {
  const { width: w, height: h, palette: c } = view
  const co = coTo(view)
  const k = khungSong(view)
  const xT = k.mui + b.kc * k.px
  // Sàn và thước.
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.4 * c.line
  ctx.beginPath()
  ctx.moveTo(0, k.san)
  ctx.lineTo(w, k.san)
  ctx.stroke()
  veKhung(ctx, k.mui, k.san + 8, 200 * k.px, co * 1.75, 4, phaMau(ctx, c.surface, c.yellow, 0.5), c.ink, 1.6 * c.line)
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.lineWidth = 1.6 * c.line
  ctx.beginPath()
  for (let v = 0; v <= 200; v += 10) {
    const xv = k.mui + v * k.px
    ctx.moveTo(xv, k.san + 8)
    ctx.lineTo(xv, k.san + 8 + co * (v % 50 ? 0.3 : 0.55))
  }
  ctx.stroke()
  for (let v = 50; v < 200; v += 50) chuVua(ctx, String(v), k.mui + v * k.px, k.san + 8 + co * 1.12, 40 * k.px, co * 0.8, c.font, true)
  // Thùng hàng.
  const t = Math.min(w * 0.12, h * 0.2, w - xT - 14)
  const cao = Math.min(h * 0.34, k.r * 1.6)
  veBongDat(ctx, xT + t * 0.55, k.san + 3, t * 0.7, c)
  veHopXien(ctx, xT, k.san - cao, t, cao, t * 0.2, phaMau(ctx, c.yellow, c.red, 0.25), c)
  veKhung(ctx, xT + t * 0.4, k.san - cao, t * 0.2, cao, 0, phaMau(ctx, c.yellow, c.surface, 0.5), null)
  veXe(ctx, k.x, k.san, k.r, 0, [], c)
  // Sóng: ba cung tròn đi cùng nhau.
  if (b.song && u < 1) {
    const s = lan(b.song[0], b.song[1], u)
    const di = b.song[1] > b.song[0]
    ctx.lineCap = 'round'
    for (let i = 0; i < 4; i++) {
      const q = s + (di ? -1 : 1) * i * 0.055
      if (q < 0 || q > 1) continue
      const x = k.mui + q * b.kc * k.px
      const cung = Math.min(k.r * 0.75, 10 + (di ? q : 1 - q) * k.r * 0.7)
      ctx.globalAlpha = 1 - i * 0.2
      ctx.strokeStyle = di ? c.blue : c.red
      ctx.lineWidth = 5 * c.line
      ctx.beginPath()
      if (di) ctx.arc(x - cung, k.mat, cung, -0.9, 0.9)
      else ctx.arc(x + cung, k.mat, cung, Math.PI - 0.9, Math.PI + 0.9)
      ctx.stroke()
    }
    ctx.globalAlpha = 1
  } else if (b.song) {
    // Sóng vừa tới nơi: vệt đường đã đi.
    ctx.strokeStyle = b.song[1] ? c.blue : c.red
    ctx.lineWidth = 3 * c.line
    ctx.setLineDash([3, 9])
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(k.mui, k.mat)
    ctx.lineTo(xT, k.mat)
    ctx.stroke()
    ctx.setLineDash([])
  }
  // Đồng hồ bấm giờ điện tử.
  const yH = Math.min(h * 0.2, k.san - k.r * 1.3 - co * 2.4)
  const ms = b.song ? lan(b.song[0] === 0 ? 0 : b.ms / 2, b.ms, u) : b.ms
  const [wD, hD] = [Math.min(w * 0.36, co * 9.5), co * 2.5]
  veKhung(ctx, w * 0.5 - wD / 2, yH - hD / 2, wD, hD, co * 0.5, mauToi(ctx, c), c.ink, 2.4 * c.line)
  ctx.fillStyle = c.yellow
  chuVua(ctx, `${ms.toFixed(2).replace('.', ',')} ${CHU.ms}`, w * 0.5, yH + co * 0.08, wD * 0.86, co * 1.6, c.font, true)
  if (b.ketQua) {
    const yM = k.san - k.r * 1.45
    drawArrow(ctx, (k.mui + xT) / 2, yM, k.mui, yM, c.accent, 4 * c.line)
    drawArrow(ctx, (k.mui + xT) / 2, yM, xT, yM, c.accent, 4 * c.line)
    veNhan(ctx, `${b.kc} ${CHU.cm}`, Math.max((k.mui + xT) / 2, k.mui + co * 2), yM - co * 1.35, co * 1.1, c, phaMau(ctx, c.surface, c.green, 0.4))
  }
}
function veVach(ctx: Ctx, view: View, b: C<'vach'>, u: number): void {
  const { width: w, height: h, palette: c } = view
  const co = coTo(view)
  const toi = mauToi(ctx, c)
  // Nhìn ngang sát sàn: tấm sàn trắng, vạch đen, hai mắt ở gầm xe chiếu xuống.
  const [san, day] = [h * 0.72, h * 0.15]
  const cm = Math.min((w * 0.86) / 10, h * 0.13)
  const [xV, xX] = [w / 2, w / 2 + b.lech * cm]
  veKhung(ctx, w * 0.04, san, w * 0.92, day, 6, phaMau(ctx, c.surface, c.grid, 0.25), c.ink, 2.2 * c.line)
  veKhung(ctx, xV - NUA_VACH * cm, san, NUA_VACH * 2 * cm, day * 0.45, 0, toi, null)
  // Gầm xe.
  const [yG, rG] = [h * 0.2, cm * 3.1]
  for (const k of [-1, 1]) veKhung(ctx, xX + k * rG - cm * 0.42, yG - cm * 0.1, cm * 0.84, san - yG + cm * 0.06, cm * 0.24, phaMau(ctx, toi, c.surface, 0.15), c.ink, 2.2 * c.line)
  veKhung(ctx, xX - rG, yG, rG * 2, h * 0.17, cm * 0.3, phaMau(ctx, c.surface, c.blue, 0.5), c.ink, 2.4 * c.line)
  const ds = [[-1, b.trai, CHU.matTrai], [1, b.phai, CHU.matPhai]] as const
  ds.forEach(([k, den, ten], i) => {
    const x = xX + k * MAT * cm
    const yM = yG + h * 0.17
    const nay = b.soi === i + 1
    const roi = b.soi === 0 || b.soi > i // mắt này đã soi xong hoặc đang soi
    const t = nay ? u : 1
    if (nay) veKhung(ctx, x - cm * 0.62, yM - cm * 0.18, cm * 1.24, cm * 0.86, 8, phaMau(ctx, c.surface, c.yellow, 0.6), c.accent, 3 * c.line)
    veKhung(ctx, x - cm * 0.46, yM, cm * 0.92, cm * 0.48, 4, toi, c.ink, 2 * c.line)
    tron(ctx, x - cm * 0.2, yM + cm * 0.27, cm * 0.13, c.red, c.surface, 1.4 * c.line)
    tron(ctx, x + cm * 0.2, yM + cm * 0.27, cm * 0.13, c.surface, c.surface, 1.4 * c.line)
    ctx.fillStyle = c.text
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    chuVua(ctx, ten, x, yG + h * 0.085, cm * 2.8, co * 0.95, c.font, true)
    if (!roi) return
    // Tia chiếu xuống, rồi tia dội lên: nhiều khi sàn trắng, gần như không có khi vạch đen.
    const [y1, y2] = [yM + cm * 0.42, san]
    const xuong = Math.min(1, t * 2)
    drawArrow(ctx, x - cm * 0.2, y1, lan(x - cm * 0.2, x, xuong), lan(y1, y2, xuong), c.red, 4 * c.line)
    const len = t * 2 - 1
    if (len > 0 && !den) for (const [g, n] of [[0.2, 4], [0.55, 3], [-0.5, 3]]) drawArrow(ctx, x, y2, lan(x, x + cm * g, len), lan(y2, y1 + (g === 0.2 ? 0 : cm * 0.4), len), c.yellow, n * c.line)
    if (len > 0) veNhan(ctx, den ? CHU.den : CHU.trang, x, san + day + co * 1.1, co, c, den ? phaMau(ctx, c.surface, c.muted, 0.6) : c.surface)
  })
  if (b.lai) {
    const y = yG - co * 1.5
    veNhan(ctx, CHU.lai[b.lai], w / 2, Math.max(co, y), co * 1.1, c, phaMau(ctx, c.surface, b.lai === 'lac' ? c.red : c.green, 0.45))
    const huong = b.lai === 'trai' ? -1 : b.lai === 'phai' ? 1 : 0
    if (huong) drawArrow(ctx, w / 2 + huong * co * 5, Math.max(co, y), w / 2 + huong * co * 8.2, Math.max(co, y), c.accent, 6 * c.line)
  }
}
/** Tâm robot và tỉ lệ cm của bước quay đầu. */
function khungQuet(view: { width: number; height: number }) {
  const { width: w, height: h } = view
  const r = Math.min(w, h) * 0.12
  return { r, x: w / 2, y: h * 0.82, k: Math.min((w * 0.5 - 26) / (150 * Math.sin(60 * DO)), (h * 0.8 - r - 26) / 175) }
}
const choTuong = (view: { width: number; height: number }, i: number, kc: number): readonly [number, number] => {
  const g = khungQuet(view)
  const d = g.r * 0.95 + kc * g.k
  return [g.x + Math.sin(GOC_QUET[i] * DO) * d, g.y - g.r * 0.62 - Math.cos(GOC_QUET[i] * DO) * d]
}
function veQuet(ctx: Ctx, view: View, a: C<'quet'>, b: C<'quet'>, u: number, tren: number): void {
  const { palette: c, width: w, height: h } = view
  const co = coTo(view)
  const g = khungQuet(view)
  // Tấm thảm nhìn từ trên, có vòng chia 50 cm quanh cảm biến.
  veKhung(ctx, 8 + 4, 8 - tren + 5, w - 16, h + tren - 16, 14, phaMau(ctx, c.surface, mauToi(ctx, c), 0.35), null)
  veKhung(ctx, 8, 8 - tren, w - 16, h + tren - 16, 14, phaMau(ctx, c.surface, c.green, 0.16), c.ink, 2.4 * c.line)
  veKhung(ctx, 16, 16 - tren, w - 32, h + tren - 32, 9, null, phaMau(ctx, c.surface, c.green, 0.5), 2 * c.line)
  ctx.save()
  ctx.beginPath()
  ctx.rect(16, 16 - tren, w - 32, h + tren - 32)
  ctx.clip()
  ctx.strokeStyle = phaMau(ctx, c.surface, c.green, 0.5)
  ctx.lineWidth = 1.8 * c.line
  for (const v of [50, 100, 150]) {
    ctx.beginPath()
    ctx.arc(g.x, g.y - g.r * 0.62, g.r * 0.95 + v * g.k, Math.PI * 1.02, Math.PI * 1.98)
    ctx.stroke()
  }
  ctx.restore()
  const goc = lan(a.goc, b.goc, Math.min(1, u * 1.8))
  b.kc.forEach((kc, i) => {
    const [x, y] = choTuong(view, i, kc)
    const da = i < b.da
    const moi = i === b.da - 1 && b.chon === null
    if (da) {
      // Vùng quét hình quạt, thoáng thì xanh.
      const d = g.r * 0.9 + kc * g.k * (moi ? Math.max(0, u * 2.2 - 1.2) : 1)
      ctx.globalAlpha = 0.34
      ctx.fillStyle = b.chon === i ? c.green : c.blue
      ctx.beginPath()
      ctx.moveTo(g.x, g.y - g.r * 0.62)
      ctx.arc(g.x, g.y - g.r * 0.62, d, (GOC_QUET[i] - 90 - 14) * DO, (GOC_QUET[i] - 90 + 14) * DO)
      ctx.closePath()
      ctx.fill()
      ctx.globalAlpha = 1
    }
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(GOC_QUET[i] * DO)
    const rT = g.r * 0.95
    veHopXien(ctx, -rT, -g.r * 0.5, rT * 2, g.r * 0.5, g.r * 0.2, phaMau(ctx, c.yellow, c.red, 0.3), c)
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 1.4 * c.line
    ctx.beginPath()
    ctx.moveTo(-rT, -g.r * 0.25)
    ctx.lineTo(rT, -g.r * 0.25)
    for (const q of [-0.5, 0, 0.5]) { ctx.moveTo(rT * q, -g.r * 0.5); ctx.lineTo(rT * q, -g.r * 0.25) }
    for (const q of [-0.25, 0.25, 0.75]) { ctx.moveTo(rT * q, -g.r * 0.25); ctx.lineTo(rT * q, 0) }
    ctx.stroke()
    ctx.restore()
    if (da && (!moi || u > 0.7)) {
      // Số đo nằm phía sau bức tường, để không che vùng quét và không đè lên nhau.
      const [nx, ny] = choTuong(view, i, kc + (g.r * 0.62 + co * (i === 1 ? 1 : 2)) / g.k)
      veNhan(ctx, `${kc} ${CHU.cm}`, Math.max(co * 3.4, Math.min(w - co * 3.4, nx)), Math.max(co * 1.9 - (i === 1 ? tren : 0), ny), co, c, b.chon === i ? phaMau(ctx, c.surface, c.green, 0.5) : c.surface)
    }
  })
  const than = lan(a.than, b.than, u)
  veXeTren(ctx, g.x, g.y, g.r, than, goc, c)
  if (b.than !== 0 || (b.chon === 1 && a.chon === 1)) {
    const [x1, y1] = [g.x + Math.sin(than * DO) * g.r * 1.2, g.y - Math.cos(than * DO) * g.r * 1.2]
    if (u >= 0.6) drawArrow(ctx, x1, y1, x1 + Math.sin(than * DO) * g.r * 1.1, y1 - Math.cos(than * DO) * g.r * 1.1, c.accent, 7 * c.line)
  }
  if (b.chon === -1) {
    drawArrow(ctx, g.x, g.y + g.r * 0.95, g.x, g.y + g.r * 1.45, c.red, 7 * c.line)
    veNhan(ctx, CHU.lui, g.x + g.r * 1.9, g.y + g.r * 0.8, co, c, phaMau(ctx, c.surface, c.red, 0.4))
  }
}
export function draw(ctx: Ctx, s: KeVaChoi<Canh>, _p: Params, view: View): void {
  nenPhang(ctx, view)
  const u = vaoBuoc(s)
  const [a, b] = [s.canh[buocCu(s)], canhNay(s)]
  const tren = b.phu ? TREN(view) : 0
  // Có nút mở hình thứ hai ở góc trên thì cả cảnh lùi xuống một hàng.
  const v = tren ? { ...view, height: view.height - tren } : view
  ctx.save()
  ctx.translate(0, tren)
  if (b.kieu === 'phan') vePhan(ctx, v, a as C<'phan'>, b, u)
  else if (b.kieu === 'song') veSong(ctx, v, b, u)
  else if (b.kieu === 'vach') veVach(ctx, v, b, u)
  else veQuet(ctx, v, a as C<'quet'>, b, u, tren)
  ctx.restore()
}
export const drawPhu = vePhuKe<Canh>

const DAU = ['trai', 'giua', 'phai'] as const
/** Kéo thùng hàng, kéo xe trên vạch, kéo ba bức tường. */
export const keo: KeoDef<KeVaChoi<Canh>> = {
  tim(s, _p, d) {
    const c = canhNay(s)
    if (c.kieu === 'song') {
      const k = khungSong(d)
      return Math.abs(d.x - (k.mui + c.kc * k.px + d.width * 0.05)) < d.width * 0.09 && d.y > d.height * 0.3 ? 'thung' : null
    }
    if (c.kieu === 'vach') return d.y < d.height * 0.68 && Math.abs(d.x - d.width / 2) < d.width * 0.42 ? 'xe' : null
    if (c.kieu !== 'quet') return null
    const i = c.kc.findIndex((kc, j) => { const [x, y] = choTuong(d, j, kc); return Math.hypot(d.x - x, d.y - y) < Math.max(30, khungQuet(d).r * 1.1) })
    return i < 0 ? null : DAU[i]
  },
  toi(_s, _p, ten, d, dau): Params {
    if (ten === 'thung') {
      const k = khungSong(d)
      return { kc: (d.x - d.width * 0.05 - k.mui) / k.px }
    }
    if (ten === 'xe') return { lech: (dau?.p.lech ?? 0) + (d.x - (dau?.d.x ?? d.x)) / Math.min((d.width * 0.86) / 10, d.height * 0.13) }
    const i = DAU.indexOf(ten as 'trai')
    const g = khungQuet(d)
    const [vx, vy] = [Math.sin(GOC_QUET[i] * DO), -Math.cos(GOC_QUET[i] * DO)]
    return { [ten]: ((d.x - g.x) * vx + (d.y - g.y + g.r * 0.62) * vy - g.r * 0.95) / g.k }
  },
}
