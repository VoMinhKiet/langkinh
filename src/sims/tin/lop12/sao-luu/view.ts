// Hình: tờ lịch hai tuần có tệp của từng ngày, kệ thùng sao lưu, và căn nhà cắt ngang với đám mây ở ngoài. Chỉ có hình học và màu.
import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { canhNay } from '../../../../engine/models/kichBan.ts'
import type { DiemVe, KeoDef, Palette, Params, View } from '../../../../engine/models/types.ts'
import { drawArrow, mauChu, phaMau } from '../../../../engine/views/drawing.ts'
import { mauToi } from '../../../../engine/views/khoi3d.ts'
import { chu, haiCanh, lan } from '../../../../engine/views/veChu.ts'
import { veDauDungSai, veKhoa, veMayTinh, veTep } from '../../../../engine/views/veDoVat.ts'
import { vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import { veBongDat, veHopXien } from '../../../../engine/views/veKhoiXien.ts'
import { chuaNut, coTo, nenPhang, veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, CON, NOI, SO_NGAY, tong } from './model.ts'

type Ctx = CanvasRenderingContext2D
type C<K extends Canh['kieu']> = Extract<Canh, { kieu: K }>
type O = { x: number; y: number; w: number; h: number }
const chuNet = (ctx: Ctx, p: readonly number[], mau: string, net: number, kin = false): void => {
  ctx.beginPath()
  for (let i = 0; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1])
  if (kin) ctx.closePath()
  ctx.strokeStyle = mau
  ctx.lineWidth = net
  ctx.stroke()
}
function veSet(ctx: Ctx, x: number, y: number, r: number, c: Palette): void {
  ctx.beginPath()
  for (const [dx, dy] of [[0.2, -1], [-0.6, 0.15], [-0.05, 0.15], [-0.25, 1], [0.6, -0.25], [0.05, -0.25]]) ctx.lineTo(x + dx * r, y + dy * r)
  ctx.closePath()
  ctx.fillStyle = c.yellow
  ctx.fill()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.4 * c.line
  ctx.stroke()
}
/** Thùng bản sao nhỏ: hộp xanh có nhãn. */
const veThung = (ctx: Ctx, o: O, c: Palette, nay = false, mau = c.blue): void => veHopXien(ctx, o.x, o.y, o.w, o.h, Math.min(o.w * 0.24, 16), phaMau(ctx, mau, c.surface, nay ? 0.15 : 0.4), c, nay ? c.accent : c.ink, (nay ? 3.4 : 2) * c.line)

const khungLich = (w: number, h: number, i: number): O => {
  const wT = w * 0.94
  const [wO, hO] = [wT / 7, (h * 0.94) / 2]
  return { x: w * 0.03 + (i % 7) * wO, y: h * 0.02 + Math.floor(i / 7) * (hO + h * 0.02), w: wO, h: hO }
}
function veLich(ctx: Ctx, w: number, h: number, a: C<'lich'>, b: C<'lich'>, u: number, c: Palette, co: number): void {
  const mo = (truoc: boolean, nay: boolean) => (nay ? (truoc ? 1 : u) : 0)
  for (let i = 0; i < SO_NGAY; i++) {
    const d = i + 1
    const o = khungLich(w, h, i)
    const g = Math.min(o.w * 0.05, 6)
    const [x, y, wO, hO] = [o.x + g, o.y, o.w - 2 * g, o.h]
    const hong = b.hong === d
    const matNgay = b.mat && b.tu !== null && d > b.tu && d <= (b.hong ?? 0)
    const nen = hong ? phaMau(ctx, c.surface, c.red, 0.35) : c.surface
    veKhung(ctx, x + 3, y + 5, wO, hO, 6, phaMau(ctx, c.surface, mauToi(ctx, c), 0.3), null)
    veKhung(ctx, x, y, wO, hO, 6, nen, hong ? c.red : c.ink, (hong ? 4 : 2) * c.line)
    const dau = Math.min(co * 1.7, hO * 0.24)
    veKhung(ctx, x + 2, y + 2, wO - 4, dau, 5, phaMau(ctx, c.surface, i % 7 > 4 ? c.red : c.accent, 0.3), null)
    chu(ctx, String(d), x + wO / 2, y + 2 + dau * 0.54, wO * 0.8, Math.min(co * 1.15, dau * 0.8), c.text, c)
    if (d > b.lam) continue
    // Tệp làm trong ngày.
    const r = Math.min(wO * 0.32, hO * 0.2)
    const [xT, yT] = [x + wO / 2, y + dau + (hO - dau) * 0.34]
    const conLai = b.hong === null ? 1 : b.tu !== null && d <= b.tu ? lan(a.tu === null ? 0.22 : 1, 1, u) : lan(a.hong === null ? 1 : 0.22, 0.22, u)
    ctx.globalAlpha = conLai
    veTep(ctx, xT, yT, r, c, phaMau(ctx, c.surface, c.yellow, 0.55))
    ctx.globalAlpha = 1
    if (matNgay) {
      ctx.globalAlpha = u
      chuNet(ctx, [xT - r * 0.8, yT - r * 0.8, xT + r * 0.8, yT + r * 0.8], c.red, 5 * c.line)
      chuNet(ctx, [xT + r * 0.8, yT - r * 0.8, xT - r * 0.8, yT + r * 0.8], c.red, 5 * c.line)
      ctx.globalAlpha = 1
    }
    if (hong) {
      ctx.globalAlpha = mo(a.hong === d, true)
      veSet(ctx, x + wO * 0.8, y + dau + r * 0.4, r * 0.75, c)
      ctx.globalAlpha = 1
    }
    // Bản sao cuối ngày.
    if (b.daLuu && d % b.chuKi === 0 && (b.hong === null || d < b.hong)) {
      const t = mo(a.daLuu, true)
      const nay = b.tu === d
      const wB = wO * 0.52
      const hB = Math.min(hO * 0.2, wB * 0.7)
      ctx.globalAlpha = t
      veThung(ctx, { x: x + wO * 0.2, y: y + hO - hB - hO * 0.05 - (1 - t) * hO * 0.2, w: wB, h: hB }, c, nay)
      ctx.globalAlpha = 1
    }
  }
  if (b.mat && b.hong !== null && b.tu !== null) {
    const o = khungLich(w, h, b.hong - 1)
    const n = b.hong - b.tu
    const wN = co * 8.5
    const x = Math.min(w - wN / 2 - 6, Math.max(wN / 2 + 6, o.x + o.w / 2))
    const y = o.y + o.h - co * 1.4
    ctx.globalAlpha = u
    veKhung(ctx, x - wN / 2, y - co, wN, co * 2.1, co, phaMau(ctx, c.surface, c.red, 0.25), c.red, 3 * c.line)
    chu(ctx, CHU.mat(n), x, y + 1, wN * 0.86, co * 1.2, mauChu(ctx, c.red, c), c)
    ctx.globalAlpha = 1
  }
}
function veKho(ctx: Ctx, w: number, h: number, a: C<'kho'>, b: C<'kho'>, u: number, c: Palette, co: number): void {
  const wK = w * 0.68
  const dat = Math.min(h * 0.86, h * 0.95 - co * 1.9)
  const wO = wK / 5
  const tl = (dat - h * 0.24) / 60
  // Mặt kệ.
  veHopXien(ctx, w * 0.02, dat, wK + wO * 0.12, h * 0.05, 14, phaMau(ctx, c.yellow, c.ink, 0.25), c)
  b.ban.forEach((g, i) => {
    if (i >= b.hien) return
    const t = i < a.hien ? 1 : Math.min(1, Math.max(0, u * (b.hien - a.hien) - (i - a.hien)))
    const x = w * 0.035 + i * wO
    const hB = Math.max(g * tl, co * 0.8)
    const nay = b.dung.includes(i)
    const wB = wO * 0.68
    ctx.globalAlpha = t
    const y = dat - hB - (1 - t) * h * 0.12
    // Phần mới của mỗi bản tô khác màu và có vạch chia, để thấy phần cũ bị chép lại.
    veThung(ctx, { x, y, w: wB, h: hB }, c, nay)
    if (i > 0 || !b.giaTang) {
      const hM = Math.max(5 * tl, co * 0.7)
      if (i > 0) veKhung(ctx, x + 1.5, y + 1.5, wB - 3, hM - 2, 0, phaMau(ctx, c.yellow, c.surface, 0.1), null)
      if (i > 0 && g > 5) chuNet(ctx, [x, y + hM, x + wB, y + hM], c.ink, 2 * c.line)
    }
    const trong = hB > co * 4
    chu(ctx, CHU.gb(g), x + wB / 2, trong ? y + hB * 0.55 : y - co * 1.35, trong ? wB * 0.88 : wO * 0.86, co * 1.05, c.text, c)
    ctx.globalAlpha = 1
    chu(ctx, `${CHU.ngay} ${i + 1}`, x + wB / 2, dat + h * 0.05 + co * 0.9, wO * 0.9, co * 0.95, c.text, c)
  })
  const xM = w * 0.86
  const wN = Math.min(w * 0.25, co * 9)
  const s = Math.round(lan(tong(b.ban.slice(0, a.hien)), tong(b.ban.slice(0, b.hien)), u))
  veKhung(ctx, xM - wN / 2, h * 0.06, wN, co * 2.4, 9, phaMau(ctx, c.surface, c.yellow, 0.65), c.ink, 2.4 * c.line)
  chu(ctx, CHU.tong(s), xM, h * 0.06 + co * 1.25, wN * 0.88, co * 1.15, c.text, c)
  if (b.may) {
    const r = Math.min(w * 0.1, h * 0.19)
    const yM = h * 0.6
    ctx.globalAlpha = a.may ? 1 : u
    veBongDat(ctx, xM, yM + r * 1.05, r, c)
    veMayTinh(ctx, xM, yM, r, 'cuoi', c)
    b.dung.forEach((i, k) => {
      const x = w * 0.035 + i * wO + wO * 0.36
      const y = dat - Math.max(b.ban[i] * tl, co * 0.8) - co * (b.ban[i] * tl > co * 4 ? 0.9 : 2.4)
      const yT = h * 0.1 + k * h * 0.02
      if (b.dung.length > 1) {
        ctx.setLineDash([6, 6])
        chuNet(ctx, [x, y, x, yT + h * 0.12, xM - r * 1.5, yT + h * 0.12], c.accent, 3 * c.line)
        ctx.setLineDash([])
      } else drawArrow(ctx, x + wO * 0.5, yM, xM - r * 1.25, yM, c.accent, 6 * c.line)
    })
    if (b.dung.length > 1) drawArrow(ctx, xM - r * 1.5, h * 0.24, xM - r * 0.5, yM - r * 1.05, c.accent, 5 * c.line)
    ctx.globalAlpha = 1
  }
}
function veMay(ctx: Ctx, x: number, y: number, r: number, c: Palette): void {
  const v = [[-0.85, 0.15, 0.48], [-0.25, -0.25, 0.62], [0.45, -0.12, 0.54], [0.92, 0.2, 0.42]]
  for (const lop of [0, 1]) {
    ctx.beginPath()
    for (const [dx, dy, k] of v) { ctx.moveTo(x + dx * r + k * r, y + dy * r); ctx.arc(x + dx * r, y + dy * r, k * r, 0, Math.PI * 2) }
    ctx.rect(x - r * 0.9, y + r * 0.1, r * 1.8, r * 0.5)
    if (lop) { ctx.fillStyle = c.surface; ctx.fill() } else { ctx.strokeStyle = c.ink; ctx.lineWidth = 5 * c.line; ctx.stroke() }
  }
}
function veLua(ctx: Ctx, x: number, y: number, r: number, c: Palette): void {
  for (const [k, m] of [[1, c.red], [0.58, c.yellow]] as const) {
    ctx.beginPath()
    ctx.moveTo(x - r * 0.7 * k, y)
    ctx.quadraticCurveTo(x - r * 0.9 * k, y - r * 0.8 * k, x - r * 0.2 * k, y - r * 1.9 * k)
    ctx.quadraticCurveTo(x + r * 0.05 * k, y - r * 1.1 * k, x + r * 0.35 * k, y - r * 1.35 * k)
    ctx.quadraticCurveTo(x + r * 0.95 * k, y - r * 0.7 * k, x + r * 0.7 * k, y)
    ctx.closePath()
    ctx.fillStyle = m
    ctx.fill()
    if (k === 1) { ctx.strokeStyle = c.ink; ctx.lineWidth = 2.4 * c.line; ctx.stroke() }
  }
}
function veNoi(ctx: Ctx, w: number, h: number, a: C<'noi'>, b: C<'noi'>, u: number, c: Palette, co: number): void {
  const thap = h < co * 18
  const nha: O = { x: w * 0.02, y: h * (thap ? 0.16 : 0.24), w: w * 0.7, h: h * (thap ? 0.8 : 0.7) }
  const go = phaMau(ctx, c.yellow, c.ink, 0.25)
  // Nhà cắt ngang: mái, tường, sàn.
  ctx.beginPath()
  ctx.moveTo(nha.x - 4, nha.y)
  ctx.lineTo(nha.x + nha.w * 0.5, nha.y - h * (thap ? 0.2 : 0.2))
  ctx.lineTo(nha.x + nha.w + 4, nha.y)
  ctx.closePath()
  ctx.fillStyle = phaMau(ctx, c.red, c.surface, 0.35)
  ctx.fill()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.6 * c.line
  ctx.stroke()
  veKhung(ctx, nha.x, nha.y, nha.w, nha.h, 0, phaMau(ctx, c.surface, c.yellow, 0.22), c.ink, 2.6 * c.line)
  veKhung(ctx, nha.x, nha.y + nha.h * 0.93, nha.w, nha.h * 0.07, 0, go, c.ink, 2 * c.line)
  if (!thap) chu(ctx, CHU.nha, nha.x + nha.w / 2, nha.y - h * 0.06, nha.w * 0.4, co, c.text, c)
  const wO = nha.w / 3
  const san = nha.y + nha.h * 0.93
  const r = Math.min(wO * 0.3, nha.h * 0.2)
  const yV = san - r * 1.25
  const xs = [0.5, 1.5, 2.5].map((k) => nha.x + k * wO)
  // Bàn chung cho máy và ổ cắm ngoài.
  veKhung(ctx, nha.x + wO * 0.08, yV + r * 0.86, wO * 1.84, r * 0.16, 2, go, c.ink, 2 * c.line)
  veMayTinh(ctx, xs[0], yV, r, b.suCo === 0 || (b.xet >= 0 && !CON[b.suCo][0]) ? 'ngac' : 'vui', c)
  const oRoi = (x: number, y: number) => {
    veKhung(ctx, x - r * 0.62, y - r * 0.32, r * 1.24, r * 0.72, 5, phaMau(ctx, c.blue, c.surface, 0.3), c.ink, 2.4 * c.line)
    ctx.beginPath()
    ctx.arc(x + r * 0.38, y + r * 0.04, r * 0.1, 0, Math.PI * 2)
    ctx.fillStyle = c.green
    ctx.fill()
    ctx.stroke()
  }
  chuNet(ctx, [xs[0] + r * 0.9, yV + r * 0.5, xs[1] - r * 0.62, yV + r * 0.5], c.ink, 4 * c.line)
  oRoi(xs[1], yV + r * 0.44)
  // Tủ có khóa.
  veHopXien(ctx, xs[2] - r * 0.95, yV - r * 0.55, r * 1.7, r * 1.75, r * 0.22, go, c)
  veKhung(ctx, xs[2] - r * 0.8, yV - r * 0.4, r * 1.4, r * 0.85, 3, phaMau(ctx, go, mauToi(ctx, c), 0.55), c.ink, 1.8 * c.line)
  oRoi(xs[2] - r * 0.1, yV)
  veKhoa(ctx, xs[2] - r * 0.1, yV + r * 0.82, r * 0.24, true, c)
  const xM = w * 0.86
  const yM = nha.y + nha.h * 0.3
  const rM = Math.min(w * 0.095, h * 0.17)
  veMay(ctx, xM, yM, rM, c)
  veThung(ctx, { x: xM - rM * 0.34, y: yM - rM * 0.12, w: rM * 0.62, h: rM * 0.46 }, c)
  // Sự cố.
  if (b.suCo === 0) veSet(ctx, xs[0] + r * 0.75, yV - r * 0.95, r * 0.5, c)
  else if (b.suCo === 1)
    for (const [x, y] of b.xet < 1 ? [[xs[0] + r * 0.6, yV - r * 0.7]] : [[xs[0] + r * 0.6, yV - r * 0.7], [xs[1], yV + r * 0.45]]) veKhoa(ctx, x, y, r * 0.36, true, c, c.red)
  else for (const k of [0.08, 0.36, 0.62, 0.92]) veLua(ctx, nha.x + nha.w * k, san, r * (k === 0.36 || k === 0.92 ? 0.5 : 0.7), c)
  // Kết quả từng nơi: tên ở trên, dấu còn mất ngay dưới.
  NOI.forEach((t, j) => {
    const x = j < 3 ? xs[j] : xM
    const y = j < 3 ? nha.y + co * 1.4 : yM + rM * 1.25
    const nay = b.xet === j
    const wN = Math.min(wO * 0.94, w * 0.25)
    veKhung(ctx, x - wN / 2, y - co * 0.9, wN, co * 1.8, co * 0.9, phaMau(ctx, c.surface, c.yellow, nay ? 0.75 : 0.2), nay ? c.accent : c.ink, (nay ? 3.4 : 1.8) * c.line)
    chu(ctx, t, x, y + 1, wN * 0.88, co * 0.95, c.text, c)
    if (j > b.xet) return
    ctx.globalAlpha = j <= a.xet ? 1 : u
    veDauDungSai(ctx, x, y + co * 2.2, co * 1.15, CON[b.suCo][j], c)
    ctx.globalAlpha = 1
  })
  if (!thap) chu(ctx, CHU.xa, xM, yM - rM * 1.3, w * 0.25, co, c.text, c)
}
export function draw(ctx: Ctx, s: KeVaChoi<Canh>, _p: Params, view: View): void {
  nenPhang(ctx, view)
  const { palette: c } = view
  const { a, b, u } = haiCanh(s)
  const tren = chuaNut(view)
  const [w, h, co] = [view.width, view.height - tren, coTo(view)]
  ctx.save()
  ctx.translate(0, tren)
  if (b.kieu === 'lich') veLich(ctx, w, h, a as C<'lich'>, b, u, c, co)
  else if (b.kieu === 'kho') veKho(ctx, w, h, a as C<'kho'>, b, u, c, co)
  else veNoi(ctx, w, h, a as C<'noi'>, b, u, c, co)
  ctx.restore()
}
export const drawPhu = vePhuKe<Canh>
/** Ô lịch dưới con trỏ (phần chừa cho nút chiếm chừng một phần tám chiều cao). */
const ngayTai = (d: DiemVe): number => {
  const tren = d.height * 0.13
  for (let i = 0; i < SO_NGAY; i++) {
    const o = khungLich(d.width, d.height - tren, i)
    if (d.x >= o.x && d.x < o.x + o.w && d.y - tren >= o.y && d.y - tren < o.y + o.h) return i + 1
  }
  return 0
}
/** Bước đầu: bấm vào một ngày trên lịch để chọn ngày máy hỏng. */
export const keo: KeoDef<KeVaChoi<Canh>> = {
  tim: (s, _p, d) => (canhNay(s).kieu === 'lich' && ngayTai(d) >= 2 ? `ngay${ngayTai(d)}` : null),
  toi: (_s, p): Params => p,
  bam: (_s, p, ten): Params => ({ ...p, hong: Number(ten.slice(4)) }),
}
