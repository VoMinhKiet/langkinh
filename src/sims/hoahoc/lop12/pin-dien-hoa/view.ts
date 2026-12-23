import type { DiemVe, Palette, Params, View } from '../../../../engine/models/types.ts'
import { drawArrow, drawBang, drawLabel, phaMau, rongChu } from '../../../../engine/views/drawing.ts'
import { veMat } from '../../../../engine/views/nhanVat.ts'
import {
  anionCau, bacThang, BUOC, canBang, chieuIon, chuE, cucAm, cucDuong, doSang, hienTenCuc, KIM_LOAI, N_TOI_DA, NHAN, NHAN_THANG, PHUONG_TRINH, type PinState,
} from './model.ts'

const TAU = Math.PI * 2
const kep = (v: number) => Math.min(1, Math.max(0, v))
/** Chuyển động êm ở hai đầu, chỉ chạy trong khoảng [a; b] của một chu kì. */
const doan = (q: number, a: number, b: number) => {
  const k = kep((q - a) / (b - a))
  return k * k * (3 - 2 * k)
}

/** Hai cốc đặt đối xứng, dây dẫn và bóng đèn ở trên, cầu muối bắc qua hai cốc. */
function boCuc(w: number, h: number) {
  const U = Math.min(h, w * 0.625) / 10
  const X = (x: number) => w / 2 + (x - 8) * U
  const Y = (y: number) => h / 2 + (y - 5) * U
  return {
    U,
    ban: Y(9.05),
    cocTren: Y(5.1),
    nuoc: Y(5.75),
    coc: [X(4.6), X(11.4)] as const,
    nuaCoc: 2.05 * U,
    thanh: [X(3.75), X(12.25)] as const,
    thanhTren: Y(3.65),
    thanhDuoi: Y(8.35),
    day: Y(2.75),
    den: X(8),
    congTac: [X(9.7), X(11.2)] as const,
    chanCau: [X(5.75), X(10.25)] as const,
    cauTren: Y(4.45),
    cauDuoi: Y(7.5),
  }
}
type BoCuc = ReturnType<typeof boCuc>

/** Bấm được công tắc và cầu muối ở những bước có chúng trong bảng tham số. */
export function timNut(p: Params, d: DiemVe): 'cong-tac' | 'cau-muoi' | null {
  const b = boCuc(d.width, d.height)
  const cham = Math.max(22, 0.8 * b.U)
  if (p.buoc === BUOC.lapPin || p.buoc === BUOC.electron) {
    if (d.x > b.congTac[0] - cham * 0.6 && d.x < b.congTac[1] + cham * 0.6 && Math.abs(d.y - b.day + 0.2 * b.U) < cham) return 'cong-tac'
  }
  if (p.buoc === BUOC.lapPin || p.buoc === BUOC.cauMuoi) {
    if (d.x > b.chanCau[0] - cham * 0.6 && d.x < b.chanCau[1] + cham * 0.6 && d.y > b.day + cham * 0.9 && d.y < b.cocTren + cham * 0.5) return 'cau-muoi'
  }
  return null
}

const mauKimLoai = (ctx: CanvasRenderingContext2D, i: number, c: Palette) =>
  [phaMau(ctx, c.surface, c.muted, 0.45), phaMau(ctx, c.surface, c.ink, 0.55), phaMau(ctx, c.red, c.yellow, 0.35), phaMau(ctx, c.surface, c.muted, 0.18)][i]
const mauIon = (ctx: CanvasRenderingContext2D, i: number, c: Palette) =>
  [phaMau(ctx, c.surface, c.muted, 0.3), phaMau(ctx, c.surface, c.green, 0.5), c.blue, phaMau(ctx, c.surface, c.muted, 0.12)][i]
const mauNuoc = (ctx: CanvasRenderingContext2D, i: number, c: Palette) =>
  [phaMau(ctx, c.surface, c.sky, 0.55), phaMau(ctx, phaMau(ctx, c.surface, c.sky, 0.5), c.green, 0.25), phaMau(ctx, c.surface, c.blue, 0.5), phaMau(ctx, c.surface, c.sky, 0.55)][i]

export function drawPin(ctx: CanvasRenderingContext2D, s: PinState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const b = boCuc(w, h)
  const fs = Math.min(c.fontPx, w / 26)
  ctx.lineJoin = 'round'
  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.28)
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = phaMau(ctx, c.surface, c.yellow, 0.35)
  ctx.fillRect(0, b.ban, w, h - b.ban)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.2 * c.line
  ctx.beginPath()
  ctx.moveTo(0, b.ban)
  ctx.lineTo(w, b.ban)
  ctx.stroke()

  veDay(ctx, b, p, c)
  veCoc(ctx, b, s, c)
  veCauMuoi(ctx, b, s, p, fs, c)
  if (p.buoc !== BUOC.lapPin && s.chay) {
    veIonHaiCoc(ctx, b, s, fs, c)
    veElectronTrenDay(ctx, b, s, c)
  }
  veDen(ctx, b, s, c)

  // Chữ.
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  for (const [k, i] of [s.trai, s.phai].entries()) {
    ctx.font = `bold ${Math.max(fs, b.U * 0.5)}px ${c.font}`
    drawLabel(ctx, KIM_LOAI[i].kiHieu, b.thanh[k], b.thanhTren + 0.75 * b.U, c)
    ctx.font = `bold ${fs}px ${c.font}`
    drawLabel(ctx, KIM_LOAI[i].dungDich, b.coc[k], b.ban + Math.min((h - b.ban) / 2, fs), c)
  }
  const hien = hienTenCuc(s, p)
  const benAm = s.huong >= 0 ? 0 : 1
  const tenCuc = (ben: number, ten: string, phu: string, mau: string) => {
    ctx.font = `bold ${fs}px ${c.font}`
    // Sát mép ngoài của thanh, nhưng không ra khỏi khung.
    const nua = Math.max(rongChu(ctx, ten) / 2, fs * 2.4)
    const cach = nua + 0.65 * b.U
    const x = ben === 0 ? Math.max(nua + 3, b.thanh[0] - cach) : Math.min(w - nua - 3, b.thanh[1] + cach)
    drawLabel(ctx, ten, x, b.thanhTren + 0.1 * b.U, c, mau)
    ctx.font = `${fs * 0.85}px ${c.font}`
    drawLabel(ctx, phu, x, b.thanhTren + 0.1 * b.U + fs * 1.15, c)
  }
  if (hien.am) tenCuc(benAm, NHAN.cucAm, NHAN.anode, c.blue)
  if (hien.duong) tenCuc(1 - benAm, NHAN.cucDuong, NHAN.cathode, c.red)
  if (p.buoc === BUOC.doiThanh) {
    const { rong } = drawBang(ctx, [chuE(s)], -4000, 0, c, fs)
    drawBang(ctx, [chuE(s)], b.den - rong / 2, b.cauTren + 0.75 * b.U, c, fs)
  }
  if (p.buoc === BUOC.lapPin && s.soPhanUng === 0) {
    ctx.font = `bold ${fs * 0.95}px ${c.font}`
    ctx.textAlign = 'left'
    if (p.day === 0) drawLabel(ctx, NHAN.congTac, b.congTac[0] + 0.1 * b.U, b.day - 1.05 * b.U - fs * 0.5, c, c.accent)
    ctx.textAlign = 'center'
    if (p.cauMuoi === 0) drawLabel(ctx, NHAN.cauMuoi, b.den, (b.day + b.cauTren) / 2 + 0.1 * b.U, c, c.accent)
  }
}

/** Dây dẫn và công tắc. */
function veDay(ctx: CanvasRenderingContext2D, b: BoCuc, p: Params, c: Palette): void {
  const [k1, k2] = b.congTac
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 0.13 * b.U + 1
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(b.thanh[0], b.thanhTren)
  ctx.lineTo(b.thanh[0], b.day)
  ctx.lineTo(k1, b.day)
  ctx.moveTo(k2, b.day)
  ctx.lineTo(b.thanh[1], b.day)
  ctx.lineTo(b.thanh[1], b.thanhTren)
  ctx.stroke()
  // Cần công tắc: nằm ngang khi đóng, chếch lên khi mở.
  const goc = p.day === 1 ? 0 : -0.62
  const dai = k2 - k1
  ctx.strokeStyle = p.day === 1 ? c.green : c.red
  ctx.lineWidth = 0.2 * b.U + 1
  ctx.beginPath()
  ctx.moveTo(k1, b.day)
  ctx.lineTo(k1 + Math.cos(goc) * dai, b.day + Math.sin(goc) * dai)
  ctx.stroke()
  ctx.lineCap = 'butt'
  ctx.fillStyle = c.surface
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  for (const x of [k1, k2]) {
    ctx.beginPath()
    ctx.arc(x, b.day, 0.17 * b.U + 1, 0, TAU)
    ctx.fill()
    ctx.stroke()
  }
}

/** Bóng đèn có mặt: ngủ khi tắt, cười khi sáng; quầng sáng rộng theo sức điện động. */
function veDen(ctx: CanvasRenderingContext2D, b: BoCuc, s: PinState, c: Palette): void {
  const { U, den: x, day } = b
  const r = 0.88 * U
  const y = day - 0.48 * U - r
  const sang = doSang(s)
  if (sang > 0) {
    ctx.save()
    ctx.fillStyle = c.yellow
    ctx.globalAlpha = 0.16
    for (const k of [1.35, 1.35 + 0.55 * sang]) {
      ctx.beginPath()
      ctx.arc(x, y, r * k, 0, TAU)
      ctx.fill()
    }
    ctx.globalAlpha = 1
    ctx.strokeStyle = c.yellow
    ctx.lineWidth = 0.13 * U
    ctx.lineCap = 'round'
    ctx.beginPath()
    for (let i = 0; i < 7; i++) {
      const g = Math.PI + (i / 6) * Math.PI
      ctx.moveTo(x + Math.cos(g) * r * 1.22, y + Math.sin(g) * r * 1.22)
      ctx.lineTo(x + Math.cos(g) * r * (1.28 + 0.24 * sang), y + Math.sin(g) * r * (1.28 + 0.24 * sang))
    }
    ctx.stroke()
    ctx.restore()
  }
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.2 * c.line
  ctx.fillStyle = phaMau(ctx, c.surface, c.muted, 0.45)
  ctx.beginPath()
  ctx.roundRect(x - 0.42 * U, day - 0.62 * U, 0.84 * U, 0.72 * U, 0.12 * U)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = sang > 0 ? phaMau(ctx, c.surface, c.yellow, 0.35 + 0.65 * sang) : phaMau(ctx, c.surface, c.muted, 0.22)
  ctx.beginPath()
  ctx.arc(x, y, r, 0, TAU)
  ctx.fill()
  ctx.stroke()
  veMat(ctx, x, y, r, sang > 0 ? 'cuoi' : 'ngu', c)
}

/** Hai cốc dung dịch và hai thanh kim loại. Cực âm mòn dần, cực dương dày lên. */
function veCoc(ctx: CanvasRenderingContext2D, b: BoCuc, s: PinState, c: Palette): void {
  const { U } = b
  const am = s.huong >= 0 ? 0 : 1
  for (const [k, i] of [s.trai, s.phai].entries()) {
    const x = b.coc[k]
    ctx.fillStyle = c.surface
    ctx.beginPath()
    ctx.roundRect(x - b.nuaCoc, b.cocTren, 2 * b.nuaCoc, b.ban - b.cocTren, [0, 0, 0.45 * U, 0.45 * U])
    ctx.fill()
    ctx.fillStyle = mauNuoc(ctx, i, c)
    ctx.beginPath()
    ctx.roundRect(x - b.nuaCoc, b.nuoc, 2 * b.nuaCoc, b.ban - b.nuoc, [0, 0, 0.45 * U, 0.45 * U])
    ctx.fill()
    // Thanh kim loại: phần nhúng trong dung dịch thay đổi bề dày.
    const n = Math.min(N_TOI_DA, s.soPhanUng + s.pha) / N_TOI_DA
    const nua = 0.42 * U
    const nuaDuoi = s.huong === 0 ? nua : nua * (k === am ? 1 - 0.55 * n : 1 + 0.5 * n)
    const xt = b.thanh[k]
    ctx.fillStyle = mauKimLoai(ctx, i, c)
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 2.2 * c.line
    ctx.beginPath()
    ctx.moveTo(xt - nua, b.thanhTren)
    ctx.lineTo(xt + nua, b.thanhTren)
    ctx.lineTo(xt + nua, b.nuoc)
    ctx.lineTo(xt + nuaDuoi, b.nuoc + 0.35 * U)
    ctx.lineTo(xt + nuaDuoi, b.thanhDuoi)
    ctx.lineTo(xt - nuaDuoi, b.thanhDuoi)
    ctx.lineTo(xt - nuaDuoi, b.nuoc + 0.35 * U)
    ctx.lineTo(xt - nua, b.nuoc)
    ctx.closePath()
    ctx.fill()
    ctx.stroke()
    ctx.strokeStyle = phaMau(ctx, c.blue, c.ink, 0.2)
    ctx.lineWidth = 1.8 * c.line
    ctx.beginPath()
    ctx.moveTo(x - b.nuaCoc, b.nuoc)
    ctx.lineTo(xt - nua, b.nuoc)
    ctx.moveTo(xt + nua, b.nuoc)
    ctx.lineTo(x + b.nuaCoc, b.nuoc)
    ctx.stroke()
    // Thành cốc.
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 2.6 * c.line
    ctx.beginPath()
    ctx.moveTo(x - b.nuaCoc - 0.12 * U, b.cocTren)
    ctx.lineTo(x - b.nuaCoc, b.cocTren)
    ctx.lineTo(x - b.nuaCoc, b.ban - 0.45 * U)
    ctx.quadraticCurveTo(x - b.nuaCoc, b.ban, x - b.nuaCoc + 0.45 * U, b.ban)
    ctx.lineTo(x + b.nuaCoc - 0.45 * U, b.ban)
    ctx.quadraticCurveTo(x + b.nuaCoc, b.ban, x + b.nuaCoc, b.ban - 0.45 * U)
    ctx.lineTo(x + b.nuaCoc, b.cocTren)
    ctx.lineTo(x + b.nuaCoc + 0.12 * U, b.cocTren)
    ctx.stroke()
  }
}

/** Ống chữ U úp ngược. Chưa đặt thì chỉ có nét đứt chỉ chỗ. */
function veCauMuoi(ctx: CanvasRenderingContext2D, b: BoCuc, s: PinState, p: Params, fs: number, c: Palette): void {
  const { U } = b
  const [x1, x2] = b.chanCau
  const r = 0.6 * U
  const duong = new Path2D()
  duong.moveTo(x1, b.cauDuoi)
  duong.lineTo(x1, b.cauTren + r)
  duong.quadraticCurveTo(x1, b.cauTren, x1 + r, b.cauTren)
  duong.lineTo(x2 - r, b.cauTren)
  duong.quadraticCurveTo(x2, b.cauTren, x2, b.cauTren + r)
  duong.lineTo(x2, b.cauDuoi)
  ctx.save()
  if (p.cauMuoi === 0) {
    ctx.strokeStyle = c.muted
    ctx.lineWidth = 2 * c.line
    ctx.setLineDash([6 * c.line, 6 * c.line])
    ctx.stroke(duong)
    ctx.restore()
    return
  }
  ctx.lineCap = 'butt'
  for (const [mau, day] of [[c.ink, 0.78], [phaMau(ctx, c.surface, c.yellow, 0.4), 0.78 - (4.4 * c.line) / U]] as const) {
    ctx.strokeStyle = mau
    ctx.lineWidth = day * U
    ctx.stroke(duong)
  }
  ctx.restore()
  // Ion trong cầu muối: âm về phía cực âm, dương về phía cực dương.
  if (p.buoc !== BUOC.cauMuoi || !s.chay) return
  const dai = b.cauDuoi - b.cauTren
  const tong = 2 * dai + (x2 - x1)
  // Hai làn trong ống: ion dương đi làn ngoài, ion âm đi làn trong, ngược chiều nhau.
  const tai = (u: number, lech: number): [number, number] => {
    const d = u * tong
    if (d < dai) return [x1 - lech, Math.max(b.cauTren - lech, b.cauDuoi - d)]
    if (d < dai + x2 - x1) return [Math.min(x2 + lech, Math.max(x1 - lech, x1 + d - dai)), b.cauTren - lech]
    return [x2 + lech, Math.max(b.cauTren - lech, b.cauTren + d - dai - (x2 - x1))]
  }
  const rIon = Math.max(4.2, 0.17 * U)
  const lan = 0.18 * U
  const xuoi = s.huong >= 0
  for (let i = 0; i < 5; i++) {
    const u = (i / 5 + (s.soPhanUng + s.pha) / 5) % 1
    veDauIon(ctx, ...tai(xuoi ? u : 1 - u, lan), rIon, true, phaMau(ctx, c.surface, c.particle2, 0.6), c)
    veDauIon(ctx, ...tai(xuoi ? 1 - u : u, -lan), rIon, false, phaMau(ctx, c.surface, c.green, 0.5), c)
  }
  const chieu = chieuIon(s)
  ctx.font = `bold ${fs}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const yChu = b.cauTren + 0.5 * U + fs * 0.75
  drawLabel(ctx, chieu.trai, b.den - Math.max(0.95 * U, fs * 1.5), yChu, c, xuoi ? c.green : c.particle2)
  drawLabel(ctx, chieu.phai, b.den + Math.max(0.95 * U, fs * 1.5), yChu, c, xuoi ? c.particle2 : c.green)
}

/** Ion nhỏ trong cầu muối, chỉ mang dấu điện tích. */
function veDauIon(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, duong: boolean, mau: string, c: Palette): void {
  ctx.fillStyle = mau
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.3 * c.line
  ctx.beginPath()
  ctx.arc(x, y, r, 0, TAU)
  ctx.fill()
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(x - r * 0.5, y)
  ctx.lineTo(x + r * 0.5, y)
  if (duong) {
    ctx.moveTo(x, y - r * 0.5)
    ctx.lineTo(x, y + r * 0.5)
  }
  ctx.stroke()
}

function veHatIon(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, ten: string, co: number, mau: string, c: Palette): void {
  ctx.fillStyle = mau
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.6 * c.line
  ctx.beginPath()
  ctx.arc(x, y, Math.max(r, co * 1.12), 0, TAU)
  ctx.fill()
  ctx.stroke()
  ctx.font = `bold ${co}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = c.text
  ctx.fillText(ten, x, y + co * 0.05)
}

/** Một ion rời cực âm đi vào dung dịch, một (hoặc hai) ion trong dung dịch tới bám vào cực dương. */
function veIonHaiCoc(ctx: CanvasRenderingContext2D, b: BoCuc, s: PinState, fs: number, c: Palette): void {
  const { U } = b
  const am = s.huong >= 0 ? 0 : 1
  const trong = (ben: number) => (ben === 0 ? 1 : -1) // hướng từ thanh vào giữa cốc
  const co = Math.max(9, Math.min(fs * 0.92, 0.44 * U))
  const r = 0.42 * U
  const y = b.nuoc + 1.35 * U
  const ra = doan(s.pha, 0.05, 0.95)
  const iAm = cucAm(s)
  ctx.save()
  ctx.globalAlpha = Math.min(1, (1 - s.pha) * 5)
  veHatIon(ctx, b.thanh[am] + trong(am) * U * (0.5 + 0.55 * ra), y + 1.15 * U * ra, r, KIM_LOAI[iAm].ion, co, mauIon(ctx, iAm, c), c)
  const iD = cucDuong(s)
  const soIon = 2 / KIM_LOAI[iD].n
  ctx.globalAlpha = Math.min(1, s.pha * 5)
  for (let k = 0; k < soIon; k++) {
    veHatIon(ctx, b.thanh[1 - am] + trong(1 - am) * U * (1.05 - 0.5 * ra), y + ((soIon === 1 ? 1.15 : 0.5) * (1 - ra) + k * 1.05) * U, r, KIM_LOAI[iD].ion, co, mauIon(ctx, iD, c), c)
  }
  ctx.restore()
}

/** Electron trên dây: hạt vàng có dấu trừ, đi đều từ cực âm sang cực dương. */
function veElectronTrenDay(ctx: CanvasRenderingContext2D, b: BoCuc, s: PinState, c: Palette): void {
  const cao = b.thanhTren - b.day
  const ngang = b.thanh[1] - b.thanh[0]
  const tong = 2 * cao + ngang
  const N = 8
  for (let i = 0; i < N; i++) {
    let u = (i + (s.soPhanUng + s.pha) * 2) / N
    u -= Math.floor(u)
    const d = (s.huong >= 0 ? u : 1 - u) * tong
    const [x, y] = d < cao ? [b.thanh[0], b.thanhTren - d] : d < cao + ngang ? [b.thanh[0] + d - cao, b.day] : [b.thanh[1], b.day + d - cao - ngang]
    // Khuất sau đui đèn.
    if (Math.abs(x - b.den) < 0.3 * b.U) continue
    veElectron(ctx, x, y, Math.max(5.5, 0.24 * b.U), c)
  }
}

function veElectron(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, c: Palette): void {
  ctx.fillStyle = c.yellow
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.6 * c.line
  ctx.beginPath()
  ctx.arc(x, y, r, 0, TAU)
  ctx.fill()
  ctx.stroke()
  ctx.lineWidth = Math.max(1.6, r * 0.28)
  ctx.beginPath()
  ctx.moveTo(x - r * 0.45, y)
  ctx.lineTo(x + r * 0.45, y)
  ctx.stroke()
}

/** Hình thứ hai của bước Electron: mặt thanh kẽm và mặt thanh đồng nhìn thật gần, theo dõi đúng một phản ứng. */
export function drawNhinGan(ctx: CanvasRenderingContext2D, s: PinState, _p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = Math.min(c.fontPx, w / 26)
  // Chừa phía trên cho tên hình và nút đóng, dây dẫn nằm dưới chúng.
  const tren = Math.max(h * 0.25, fs * 5.5)
  const duoi = h - fs * 2.5
  const cao = duoi - tren
  const HANG = 4
  const r = Math.min(cao / HANG / 2, w * 0.062)
  const xZn = w * 0.03 + r
  const xCu = w * 0.97 - r
  const yHang = (i: number) => tren + (cao * (i + 0.5)) / HANG
  // Hai dung dịch, vách ngăn ở giữa.
  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.45)
  ctx.fillRect(0, 0, w / 2, h)
  ctx.fillStyle = phaMau(ctx, c.surface, c.blue, 0.32)
  ctx.fillRect(w / 2, 0, w / 2, h)
  ctx.fillStyle = c.surface
  ctx.fillRect(0, 0, w, tren - r * 0.25)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.moveTo(0, tren - r * 0.25)
  ctx.lineTo(w, tren - r * 0.25)
  ctx.moveTo(w / 2, tren - r * 0.25)
  ctx.lineTo(w / 2, h)
  ctx.stroke()
  // Dây dẫn chạy phía trên.
  const yDay = tren - r * 0.25 - Math.max(r * 0.75, fs * 0.9)
  ctx.lineWidth = Math.max(4, r * 0.22)
  ctx.beginPath()
  ctx.moveTo(xZn, tren)
  ctx.lineTo(xZn, yDay)
  ctx.lineTo(xCu, yDay)
  ctx.lineTo(xCu, tren)
  ctx.stroke()

  const nguyenTu = (x: number, y: number, ten: string, mau: string) => {
    ctx.fillStyle = mau
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 1.8 * c.line
    ctx.beginPath()
    ctx.arc(x, y, r * 0.98, 0, TAU)
    ctx.fill()
    ctx.stroke()
    ctx.fillStyle = c.text
    ctx.font = `bold ${Math.min(fs, r * 0.75)}px ${c.font}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(ten, x, y)
  }
  const mZn = mauKimLoai(ctx, 0, c)
  const mCu = mauKimLoai(ctx, 2, c)
  const xong = s.soPhanUng % HANG
  const q = s.pha
  for (let i = 0; i < HANG; i++) {
    nguyenTu(xZn, yHang(i), 'Zn', mZn)
    if (i > xong) nguyenTu(xZn + 2 * r, yHang(i), 'Zn', mZn)
    nguyenTu(xCu, yHang(i), 'Cu', mCu)
    if (i < xong) nguyenTu(xCu - 2 * r, yHang(i), 'Cu', mCu)
  }
  // Nguyên tử Zn thành ion Zn²⁺ rồi trôi vào dung dịch; ion Cu²⁺ đi tới, nhận electron rồi thành nguyên tử.
  const y = yHang(xong)
  const co = Math.min(fs, r * 0.72)
  const ra = doan(q, 0.22, 0.95)
  if (q < 0.22) nguyenTu(xZn + 2 * r, y, 'Zn', mZn)
  else veHatIon(ctx, xZn + 2 * r + (w * 0.44 - xZn - 2 * r) * ra, y, r * (0.98 - 0.22 * Math.min(1, ra * 4)), KIM_LOAI[0].ion, co, mauIon(ctx, 0, c), c)
  const vao = doan(q, 0.05, 0.8)
  if (q > 0.9) nguyenTu(xCu - 2 * r, y, 'Cu', mCu)
  else veHatIon(ctx, w * 0.56 + (xCu - 2 * r - w * 0.56) * vao, y, r * 0.78, KIM_LOAI[2].ion, co, phaMau(ctx, c.surface, c.blue, 0.6), c)
  // Hai electron: từ nguyên tử Zn lên dây, sang bên kia, xuống gặp ion Cu²⁺.
  if (q > 0.08 && q < 0.92) {
    const u = kep((q - 0.12) / 0.78)
    const chang = [
      [xZn + 1.15 * r, y],
      [xZn, tren],
      [xZn, yDay],
      [xCu, yDay],
      [xCu, tren],
      [xCu - 1.15 * r, y],
    ]
    for (const lech of [0, 0.055]) {
      const [ex, ey] = diemTren(chang, kep(u * 1.055 - lech))
      veElectron(ctx, ex, ey + (u <= 0 || u >= 1 ? (lech === 0 ? -0.35 : 0.35) * r : 0), Math.max(5.5, r * 0.3), c)
    }
  }
  ctx.font = `bold ${fs}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  drawLabel(ctx, PHUONG_TRINH.am, w * 0.25, h - fs * 1.15, c)
  drawLabel(ctx, PHUONG_TRINH.duong, w * 0.75, h - fs * 1.15, c)
}

/** Điểm nằm ở phần `u` (0–1) của đường gấp khúc. */
function diemTren(d: number[][], u: number): [number, number] {
  let tong = 0
  for (let i = 1; i < d.length; i++) tong += Math.hypot(d[i][0] - d[i - 1][0], d[i][1] - d[i - 1][1])
  let con = u * tong
  for (let i = 1; i < d.length; i++) {
    const dai = Math.hypot(d[i][0] - d[i - 1][0], d[i][1] - d[i - 1][1])
    if (con <= dai || i === d.length - 1) {
      const k = dai === 0 ? 0 : Math.min(1, con / dai)
      return [d[i - 1][0] + (d[i][0] - d[i - 1][0]) * k, d[i - 1][1] + (d[i][1] - d[i - 1][1]) * k]
    }
    con -= dai
  }
  return [d[0][0], d[0][1]]
}

/** Hình thứ hai của bước Cầu muối: hai cốc là hai bạn, cầu muối gửi ion sang để cả hai giữ thăng bằng điện. */
export function drawTrongCau(ctx: CanvasRenderingContext2D, s: PinState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = Math.min(c.fontPx, w / 26)
  const co = p.cauMuoi === 1
  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.28)
  ctx.fillRect(0, 0, w, h)
  const tren = Math.max(h * 0.24, fs * 5.2)
  const duoi = h - fs * 1.2
  const rong = w * 0.27
  const xT = w * 0.04
  const xP = w * 0.96 - rong
  ctx.lineWidth = 2.6 * c.line
  ctx.strokeStyle = c.ink
  const yCau = tren + (duoi - tren) * 0.4
  const nuaCau = Math.min(h * 0.15, w * 0.09)
  if (co) {
    ctx.fillStyle = phaMau(ctx, c.surface, c.yellow, 0.4)
    ctx.fillRect(xT + rong - 2, yCau - nuaCau, xP - xT - rong + 4, 2 * nuaCau)
    ctx.beginPath()
    ctx.moveTo(xT + rong, yCau - nuaCau)
    ctx.lineTo(xP, yCau - nuaCau)
    ctx.moveTo(xT + rong, yCau + nuaCau)
    ctx.lineTo(xP, yCau + nuaCau)
    ctx.stroke()
  }
  const hop = (x: number, mau: string, net: 'vui' | 'ngac') => {
    ctx.fillStyle = mau
    ctx.beginPath()
    ctx.roundRect(x, tren, rong, duoi - tren, fs * 0.8)
    ctx.fill()
    ctx.stroke()
    veMat(ctx, x + rong / 2, duoi - (duoi - tren) * 0.2, Math.min(rong * 0.3, (duoi - tren) * 0.2), net, c)
  }
  const net = co ? 'vui' : 'ngac'
  hop(xT, mauNuoc(ctx, 0, c), net)
  hop(xP, phaMau(ctx, c.surface, c.blue, 0.35), net)

  const r = Math.min(nuaCau * 0.44, rong * 0.17)
  const chu = Math.min(fs, r * 0.95)
  const q = s.chay ? s.pha : 1
  const mZn = mauIon(ctx, 0, c)
  const mCu = phaMau(ctx, c.surface, c.blue, 0.6)
  const mCl = phaMau(ctx, c.surface, c.green, 0.45)
  const mK = phaMau(ctx, c.surface, c.particle2, 0.55)
  const yIon = tren + (duoi - tren) * 0.17
  // Cốc trái: Zn²⁺ mới tan ra từ thanh kẽm. Cốc phải: Cu²⁺ biến mất vào thanh đồng.
  const hien = doan(q, 0, 0.25)
  ctx.save()
  ctx.globalAlpha = hien
  veHatIon(ctx, xT + rong * (0.12 + 0.24 * hien), yIon, r * 1.15, KIM_LOAI[0].ion, chu, mZn, c)
  ctx.globalAlpha = 1 - hien
  if (co) veHatIon(ctx, xP + rong * (0.64 + 0.24 * hien), yIon, r * 1.15, KIM_LOAI[2].ion, chu, mCu, c)
  ctx.restore()
  if (co && s.chay) {
    // Trong mỗi phản ứng: hai Cl⁻ sang trái, hai K⁺ sang phải.
    const di = doan(q, 0.28, 0.95)
    for (const [k, dx] of [0, 0.13].entries()) {
      const xCl = xP - r * 1.4 - dx * w + (xT + rong * (0.35 + 0.34 * (1 - k)) - (xP - r * 1.4 - dx * w)) * di
      const xK = xT + rong + r * 1.4 + dx * w + (xP + rong * (0.35 + 0.34 * k) - (xT + rong + r * 1.4 + dx * w)) * di
      veHatIon(ctx, xCl, yCau - nuaCau * 0.47, r, anionCau(s), chu, mCl, c)
      veHatIon(ctx, xK, yCau + nuaCau * 0.47, r, NHAN.cation, chu, mK, c)
    }
  }
  ctx.font = `bold ${fs}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  drawLabel(ctx, NHAN.cocTrai, xT + rong / 2, tren - fs, c)
  drawLabel(ctx, NHAN.cocPhai, xP + rong / 2, tren - fs, c)
  const cb = canBang(s, p)
  ctx.font = `bold ${fs * 0.92}px ${c.font}`
  drawLabel(ctx, cb.trai, xT + rong / 2, tren + (duoi - tren) * 0.6, c, co ? c.green : c.red)
  drawLabel(ctx, cb.phai, xP + rong / 2, tren + (duoi - tren) * 0.6, c, co ? c.green : c.red)
}

/** Hình thứ hai của bước Đổi thanh: electron chảy từ bậc cao (dễ nhường) xuống bậc thấp như nước. */
export function drawThang(ctx: CanvasRenderingContext2D, s: PinState, _p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = Math.min(c.fontPx, w / 26, h / 13)
  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.28)
  ctx.fillRect(0, 0, w, h)
  const tren = Math.max(h * 0.27, fs * 4.7)
  const duoi = h - fs * 2.6
  const bac = bacThang()
  const e0 = bac[0].E
  const e1 = bac[bac.length - 1].E
  const y = (E: number) => tren + ((duoi - tren) * (E - e0)) / (e1 - e0)
  const xTruc = w * 0.34
  drawArrow(ctx, xTruc, tren - fs * 1.3, xTruc, duoi + fs * 1.3, c.ink, 2.4 * c.line)
  ctx.textBaseline = 'middle'
  const am = cucAm(s)
  const duong = cucDuong(s)
  for (const k of bac) {
    const chon = k.i === am || k.i === duong
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 2 * c.line
    ctx.beginPath()
    ctx.moveTo(xTruc - fs * 0.5, y(k.E))
    ctx.lineTo(xTruc + fs * 0.5, y(k.E))
    ctx.stroke()
    ctx.font = `${chon ? 'bold ' : ''}${fs}px ${c.font}`
    ctx.textAlign = 'right'
    drawLabel(ctx, k.chu, xTruc - fs * 0.9, y(k.E), c)
  }
  ctx.font = `bold ${fs * 0.92}px ${c.font}`
  ctx.textAlign = 'left'
  drawLabel(ctx, NHAN_THANG.tren, xTruc + fs * 1, tren - fs * 1.35, c)
  drawLabel(ctx, NHAN_THANG.duoi, xTruc + fs * 1, duoi + fs * 1.45, c)
  if (s.huong === 0) return

  const yA = y(KIM_LOAI[am].E)
  const yB = y(KIM_LOAI[duong].E)
  const x1 = xTruc + fs * 0.5
  const x2 = w * 0.6
  const x3 = w * 0.95
  const dayBac = Math.max(6, fs * 0.45)
  for (const [a, b, yy, i] of [[x1, x2, yA, am], [x2, x3, yB, duong]] as const) {
    ctx.fillStyle = mauKimLoai(ctx, i, c)
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 2 * c.line
    ctx.beginPath()
    ctx.roundRect(a, yy, b - a, dayBac, dayBac * 0.3)
    ctx.fill()
    ctx.stroke()
  }
  // Electron lăn trên bậc cao, rơi xuống bậc thấp rồi lăn tiếp.
  const r = Math.max(5.5, fs * 0.42)
  if (s.chay) {
    for (let i = 0; i < 4; i++) {
      let u = i / 4 + (s.soPhanUng + s.pha) / 2
      u -= Math.floor(u)
      const x = x1 + r + (x3 - x1 - 2 * r) * u
      const roi = kep((x - x2) / (w * 0.09))
      ctx.save()
      ctx.globalAlpha = Math.min(1, u * 12, (1 - u) * 12)
      veElectron(ctx, x, yA - r + (yB - yA) * roi * roi, r, c)
      ctx.restore()
    }
  }
  const xDo = w * 0.86
  drawArrow(ctx, xDo, (yA + yB) / 2, xDo, yA, c.accent, 2.6 * c.line)
  drawArrow(ctx, xDo, (yA + yB) / 2, xDo, yB - (yB - yA > 5 * r ? 2 * r + 2 : 0), c.accent, 2.6 * c.line)
  ctx.save()
  ctx.strokeStyle = c.accent
  ctx.lineWidth = 1.5 * c.line
  ctx.setLineDash([5 * c.line, 5 * c.line])
  ctx.beginPath()
  ctx.moveTo(x2, yA)
  ctx.lineTo(x3, yA)
  ctx.stroke()
  ctx.restore()
  const { rong, cao } = drawBang(ctx, [chuE(s)], -4000, 0, c, fs)
  drawBang(ctx, [chuE(s)], Math.min(xDo - rong / 2, w - rong - 4), (yA + yB) / 2 - cao / 2, c, fs)
}
