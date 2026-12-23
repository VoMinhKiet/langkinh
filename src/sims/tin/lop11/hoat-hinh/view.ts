// Hình: ba tấm phác thảo của bảng phân cảnh, và quả bóng nảy trên cỏ có vệt các khung kèm dải phim ở dưới. Chỉ có hình học và màu.
import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { canhNay } from '../../../../engine/models/kichBan.ts'
import type { KeoDef, Palette, Params, View } from '../../../../engine/models/types.ts'
import { drawArrow, phaMau } from '../../../../engine/views/drawing.ts'
import { mauToi } from '../../../../engine/views/khoi3d.ts'
import { veMat } from '../../../../engine/views/nhanVat.ts'
import { chu, haiCanh, lan } from '../../../../engine/views/veChu.ts'
import { veBanNho, veDau, veLoiThoai } from '../../../../engine/views/veDoVat.ts'
import { vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import { chuaNut, coTo, nenPhang, veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, doCao, PHAN } from './model.ts'

type Ctx = CanvasRenderingContext2D
type C<K extends Canh['kieu']> = Extract<Canh, { kieu: K }>
function veBong(ctx: Ctx, x: number, y: number, r: number, c: Palette, mat: 'vui' | 'cuoi' | null, xoay = 0): void {
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fillStyle = c.red
  ctx.fill()
  ctx.save()
  ctx.clip()
  ctx.translate(x, y)
  ctx.rotate(xoay)
  ctx.fillStyle = c.yellow
  ctx.fillRect(-r, r * 0.42, r * 2, r * 0.3)
  ctx.fillRect(-r, -r * 0.78, r * 2, r * 0.3)
  ctx.restore()
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.4 * c.line
  ctx.stroke()
  if (mat) veMat(ctx, x, y, r * 0.86, mat, c)
}
function veCay(ctx: Ctx, x: number, y: number, h: number, c: Palette): void {
  veKhung(ctx, x - h * 0.07, y - h * 0.5, h * 0.14, h * 0.5, 2, phaMau(ctx, c.yellow, c.ink, 0.4), c.ink, 2 * c.line)
  ctx.beginPath()
  for (const [dx, dy, r] of [[-0.2, -0.56, 0.2], [0.2, -0.56, 0.2], [0, -0.76, 0.24]] as const) {
    ctx.moveTo(x + dx * h + r * h, y + dy * h)
    ctx.arc(x + dx * h, y + dy * h, r * h, 0, Math.PI * 2)
  }
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 4 * c.line
  ctx.stroke()
  ctx.fillStyle = phaMau(ctx, c.green, c.surface, 0.15)
  ctx.fill()
}
/** Một tấm phác thảo: 0 chơi bóng, 1 bóng mắc cây, 2 có thang lấy được bóng. */
function veTam(ctx: Ctx, i: number, x: number, y: number, w: number, h: number, c: Palette): void {
  ctx.save()
  ctx.beginPath()
  ctx.rect(x, y, w, h)
  ctx.clip()
  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.6)
  ctx.fillRect(x, y, w, h)
  ctx.fillStyle = phaMau(ctx, c.surface, c.green, 0.5)
  ctx.fillRect(x, y + h * 0.78, w, h * 0.22)
  const [dat, cB] = [y + h * 0.92, Math.min(h * 0.6, w * 0.5)]
  const rB = cB * 0.15
  if (i > 0) veCay(ctx, x + w * 0.7, dat - h * 0.04, h * 0.86, c)
  if (i === 0) veBong(ctx, x + w * 0.72, y + h * 0.48, rB * 1.2, c, null, 0.4)
  if (i === 1) veBong(ctx, x + w * 0.7, y + h * 0.28, rB, c, null, -0.3)
  if (i === 2) {
    ctx.strokeStyle = phaMau(ctx, c.yellow, c.ink, 0.35)
    ctx.lineWidth = 4 * c.line
    ctx.beginPath()
    const [x1, x2, yT] = [x + w * 0.5, x + w * 0.62, y + h * 0.3]
    for (const d of [0, w * 0.1]) { ctx.moveTo(x1 + d, dat); ctx.lineTo(x2 + d, yT) }
    for (let k = 1; k < 6; k++) { ctx.moveTo(lan(x1, x2, k / 6), lan(dat, yT, k / 6)); ctx.lineTo(lan(x1, x2, k / 6) + w * 0.1, lan(dat, yT, k / 6)) }
    ctx.stroke()
  }
  veBanNho(ctx, x + w * 0.28, dat, cB, cB * 0.5, c.blue, i === 1 ? 'ngac' : i === 2 ? 'cuoi' : 'vui', c, 0)
  if (i === 2) veBong(ctx, x + w * 0.28 + cB * 0.34, dat - cB * 0.26, rB, c, null, 0.2)
  ctx.restore()
}
function vePhanCanh(ctx: Ctx, w: number, h: number, a: C<'phan'>, b: C<'phan'>, u: number, c: Palette, co: number, tren: number): void {
  const wT = w * 0.295
  const hA = Math.min(h * 0.6, wT * 0.86)
  const hT = hA + co * (h < co * 18 ? 2.2 : 3.6)
  const y = Math.max(co * 0.5, (h - hT) * 0.32)
  PHAN.forEach((p, i) => {
    const x = w * 0.028 + i * w * 0.325
    const v = b.hien[i] ? (a.hien[i] ? 1 : u) : 0
    ctx.save()
    ctx.translate(x + wT / 2, y + hT / 2)
    ctx.rotate([-0.02, 0.014, -0.012][i])
    ctx.translate(-wT / 2, -hT / 2)
    veKhung(ctx, 5, 7, wT, hT, 5, phaMau(ctx, c.surface, mauToi(ctx, c), 0.32), null)
    veKhung(ctx, 0, 0, wT, hT, 5, c.surface, b.dang === i ? c.accent : c.ink, (b.dang === i ? 4.5 : 2.2) * c.line)
    const m = wT * 0.05
    veKhung(ctx, m, m, wT - 2 * m, hA - m, 3, phaMau(ctx, c.surface, c.grid, 0.5), null)
    chu(ctx, CHU.trong, wT / 2, hA / 2 + m / 2, wT, hA * 0.45, c.muted, c)
    if (v > 0) {
      ctx.globalAlpha = v
      veTam(ctx, i, m, m, wT - 2 * m, hA - m, c)
      ctx.globalAlpha = 1
    }
    veKhung(ctx, m, m, wT - 2 * m, hA - m, 3, null, c.ink, 1.8 * c.line)
    const cao = hT - hA
    chu(ctx, p.ten, wT / 2, hA + cao * (cao > co * 3 ? 0.32 : 0.52), wT * 0.9, co * 1.15, c.text, c)
    if (cao > co * 3 && v > 0) chu(ctx, p.ta, wT / 2, hA + cao * 0.72, wT * 0.9, co * 0.95, c.text, c)
    // Đinh ghim.
    ctx.beginPath()
    ctx.arc(wT / 2, 2, co * 0.42, 0, Math.PI * 2)
    ctx.fillStyle = c.red
    ctx.fill()
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 2 * c.line
    ctx.stroke()
    ctx.restore()
  })
  if (b.xem) {
    // Khung thấp (điện thoại): người xem đứng ở hàng trống bên trái nút mở bảng khung.
    const thap = h < co * 18
    const r = thap ? Math.min(co * 1.4, tren * 0.36) : Math.min(co * 1.9, h * 0.13)
    const yD = thap ? -tren * 0.42 : h - r * 0.95
    const xD = thap ? r * 1.5 : w * 0.2
    ctx.globalAlpha = a.xem ? 1 : u
    veDau(ctx, xD, yD, r, b.xem === 'hieu' ? 'cuoi' : 'ngac', c, 1)
    const wL = Math.min(thap ? w - 134 - xD - r * 1.9 : w * 0.5, co * 13)
    const hL = co * 2.2
    veLoiThoai(ctx, xD + r * 1.9, yD - r * 0.9 - hL * 0.2, wL, hL, xD + r * 1.1, yD, c, phaMau(ctx, c.surface, b.xem === 'hieu' ? c.green : c.yellow, 0.4))
    chu(ctx, CHU[b.xem], xD + r * 1.9 + wL / 2, yD - r * 0.9 + hL * 0.32, wL * 0.88, co * 1.2, c.text, c)
    ctx.globalAlpha = 1
  }
}
/** Khung toạ độ của đường bóng: dùng chung cho vẽ và kéo. */
function khungBong(w: number, h: number, co: number) {
  const r = Math.min(h * 0.085, w * 0.045)
  const phim = Math.min(co * 3, h * 0.19)
  const dat = h - phim - co * 1.1
  const o = Math.min((w * 0.84) / 12, (dat - r * 2.4) / 6)
  return { r, phim, dat, x0: w * 0.08, dai: w * 0.84, o }
}
function vePhim(ctx: Ctx, w: number, h: number, a: C<'phim'>, b: C<'phim'>, u: number, c: Palette, co: number): void {
  const k = khungBong(w, h, co)
  const n = b.khung.length
  const cho = (x: number): readonly [number, number] => [k.x0 + x * k.dai, k.dat - k.r - doCao(x, b.cao) * k.o]
  // Mặt đất và vạch chia ô.
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.6 * c.line
  ctx.beginPath()
  ctx.moveTo(k.x0 - k.r * 1.4, k.dat)
  ctx.lineTo(k.x0 + k.dai + k.r * 1.4, k.dat)
  for (let i = 0; i <= 12; i++) { ctx.moveTo(k.x0 + (i / 12) * k.dai, k.dat); ctx.lineTo(k.x0 + (i / 12) * k.dai, k.dat + 6) }
  ctx.stroke()
  // Đường đi mờ.
  if (b.ve.length > 2) {
    ctx.beginPath()
    for (let i = 0; i <= 30; i++) ctx.lineTo(...cho(i / 30))
    ctx.setLineDash([3, 7])
    ctx.lineWidth = 2.2 * c.line
    ctx.stroke()
    ctx.setLineDash([])
  }
  // Vệt các khung: khung khóa vẽ đậm có vòng, khung chen mờ.
  const chay = b.chay ? (a.chay ? n - 1 : u * (n - 1)) : b.o
  b.ve.forEach((i) => {
    const [x, y] = cho(b.khung[i])
    const khoa = b.khoa.includes(i)
    const moi = a.ve.includes(i) ? 1 : u
    if (!b.chay && i === b.o) return
    ctx.globalAlpha = (khoa ? 0.72 : 0.34) * moi
    veBong(ctx, x, y, k.r, c, null, i * 0.7)
    ctx.globalAlpha = 1
  })
  // Khi chiếu, bóng nhảy đúng theo từng khung.
  const nay = b.chay ? Math.round(chay) : b.o
  const [x, y] = cho(b.khung[nay])
  veBong(ctx, x, y, k.r * 1.08, c, b.chay ? 'cuoi' : 'vui', nay * 0.7)
  if (!b.chay)
    b.khoa.filter((i) => b.ve.includes(i) && b.ve.length <= 3).forEach((i) => {
      const [xk, yk] = cho(b.khung[i])
      const wN = Math.min(co * 7, w * 0.22)
      const xN = Math.min(w - wN - 6, Math.max(6, xk - wN / 2))
      ctx.globalAlpha = a.ve.includes(i) ? 1 : u
      veKhung(ctx, xN, yk - k.r - co * 2.5, wN, co * 1.8, co * 0.9, phaMau(ctx, c.surface, c.yellow, 0.65), c.ink, 2 * c.line)
      chu(ctx, CHU.khoa, xN + wN / 2, yk - k.r - co * 1.58, wN * 0.86, co, c.text, c)
      ctx.globalAlpha = 1
    })
  if (b.dinh) {
    // Tay nắm ở đỉnh cú nảy: hình thoi có mũi tên lên xuống.
    const [xD, yD] = cho(0.5)
    const q = co * 0.75
    for (const h1 of [-1, 1]) drawArrow(ctx, xD, yD + h1 * q * 1.2, xD, yD + h1 * q * 2.7, c.accent, 4 * c.line)
    ctx.beginPath()
    ctx.moveTo(xD, yD - q)
    ctx.lineTo(xD + q, yD)
    ctx.lineTo(xD, yD + q)
    ctx.lineTo(xD - q, yD)
    ctx.closePath()
    ctx.fillStyle = c.surface
    ctx.fill()
    ctx.strokeStyle = c.accent
    ctx.lineWidth = 4 * c.line
    ctx.stroke()
  }
  // Đo khoảng cách giữa hai khung liền nhau.
  b.do.forEach((i) => {
    const [x1, x2] = [cho(b.khung[i])[0], cho(b.khung[i + 1])[0]]
    const yD = k.dat - k.r * 2 - co * 1.1
    ctx.globalAlpha = u
    ctx.strokeStyle = c.accent
    ctx.lineWidth = 3.4 * c.line
    ctx.beginPath()
    ctx.moveTo(x1, yD - 8)
    ctx.lineTo(x1, yD + 8)
    ctx.moveTo(x1, yD)
    ctx.lineTo(x2, yD)
    ctx.moveTo(x2, yD - 8)
    ctx.lineTo(x2, yD + 8)
    ctx.stroke()
    const s = `${String(Math.round((b.khung[i + 1] - b.khung[i]) * 120) / 10).replace('.', ',')} ô`
    chu(ctx, s, Math.max(co * 2, Math.min(w - co * 2, (x1 + x2) / 2)), yD - co * 1.3, co * 6, co * 1.3, c.text, c)
    ctx.globalAlpha = 1
  })
  // Dải phim: mỗi ô một khung, ô khóa có dấu thoi.
  const wO = Math.min((w * 0.94) / n, k.phim * 1.7)
  const [xP, yP] = [(w - wO * n) / 2, h - k.phim - 3]
  const toi = mauToi(ctx, c)
  veKhung(ctx, xP - 5, yP, wO * n + 10, k.phim, 4, toi, null)
  for (let i = 0; i < n; i++) {
    const co_ = b.ve.includes(i)
    const xO = xP + i * wO
    for (const yL of [yP + k.phim * 0.06, yP + k.phim * 0.84]) for (const t of [0.25, 0.75]) veKhung(ctx, xO + wO * t - 3, yL, 6, k.phim * 0.1, 1.5, c.surface, null)
    veKhung(ctx, xO + 2, yP + k.phim * 0.2, wO - 4, k.phim * 0.6, 3, !co_ ? phaMau(ctx, toi, c.surface, 0.25) : i === nay ? phaMau(ctx, c.surface, c.yellow, 0.8) : c.surface, i === nay ? c.accent : null, 3.4 * c.line)
    if (!co_) continue
    const yS = yP + k.phim * 0.52
    chu(ctx, String(i + 1), xO + wO * (b.khoa.includes(i) && wO > co * 2.2 ? 0.64 : 0.5), yS, wO * 0.5, Math.min(co, k.phim * 0.4), c.text, c)
    if (b.khoa.includes(i) && wO > co * 2.2) {
      const q = Math.min(co * 0.42, wO * 0.14)
      ctx.beginPath()
      ctx.moveTo(xO + wO * 0.3, yS - q)
      ctx.lineTo(xO + wO * 0.3 + q, yS)
      ctx.lineTo(xO + wO * 0.3, yS + q)
      ctx.lineTo(xO + wO * 0.3 - q, yS)
      ctx.closePath()
      ctx.fillStyle = c.accent
      ctx.fill()
    }
  }
}
export function draw(ctx: Ctx, s: KeVaChoi<Canh>, _p: Params, view: View): void {
  nenPhang(ctx, view)
  const { palette: c } = view
  const { a, b, u } = haiCanh(s)
  const tren = chuaNut(view)
  const [w, h, co] = [view.width, view.height - tren, coTo(view)]
  ctx.save()
  ctx.translate(0, tren)
  if (b.kieu === 'phan') vePhanCanh(ctx, w, h, a as C<'phan'>, b, u, c, co, tren)
  else vePhim(ctx, w, h, a as C<'phim'>, b, u, c, co)
  ctx.restore()
}
export const drawPhu = vePhuKe<Canh>
/** Bước cuối: kéo lên xuống để đổi độ cao của khung khóa ở giữa. */
export const keo: KeoDef<KeVaChoi<Canh>> = {
  tim: (s, p, d) => (canhNay(s).kieu === 'phim' && p.buoc === 3 && d.y < d.height * 0.8 ? 'dinh' : null),
  toi: (_s, p, _ten, d, dau): Params => (dau ? { ...p, cao: dau.p.cao - ((d.y - dau.d.y) / d.height) * 9 } : p),
}
