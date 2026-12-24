import { buocCu, vaoBuoc } from '../../../../engine/models/tungDong.ts'
import type { Palette, Params, View } from '../../../../engine/models/types.ts'
import { phaMau, rongChu } from '../../../../engine/views/drawing.ts'
import { MAU_AO, veBanNho, veDau, veDauDungSai, veLoiThoai } from '../../../../engine/views/veDoVat.ts'
import { chuaNut, chuVua, coChu, khungPhu, nenPhang, phongChu, veCacBuoc, veKhung } from '../../../../engine/views/veTin.ts'
import { CAC_BUOC, CHU, type TrangThai } from './model.ts'

type Ctx = CanvasRenderingContext2D
/** Kiểu tóc của từng chủ nhà (xem veDau). */
const TOC = [1, 0, 1, 2, 0, 1, 2, 0]

/** Ngôi nhà có mái, biển số, cửa. `mo`: 0 cửa đóng, 1 cửa mở và thấy chủ nhà. */
function veNha(ctx: Ctx, x: number, dat: number, w: number, h: number, i: number, ten: string, mo: boolean, dung: boolean, c: Palette, co: number): void {
  const mau = c[MAU_AO[i % MAU_AO.length]]
  veKhung(ctx, x - w * 0.42, dat - h * 0.66, w * 0.84, h * 0.66, 3, phaMau(ctx, c.surface, mau, 0.3), c.ink, 2 * c.line)
  ctx.fillStyle = mau
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(x - w * 0.48, dat - h * 0.66)
  ctx.lineTo(x, dat - h)
  ctx.lineTo(x + w * 0.48, dat - h * 0.66)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  // Biển số nhà.
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = c.surface
  ctx.beginPath()
  const rB = Math.max(h * 0.08, Math.min(w * 0.24, 10)) // nhà thu nhỏ thì biển số vẫn đủ to để đọc
  ctx.arc(x, dat - h * 0.77, rB, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = c.text
  phongChu(ctx, c, rB * 1.25, true)
  ctx.fillText(String(i + 1), x, dat - h * 0.765)
  // Cửa: đóng thì có tay nắm, mở thì thấy chủ nhà.
  const cw = w * 0.5
  const ch = h * 0.46
  veKhung(ctx, x - cw / 2, dat - ch, cw, ch, 2, mo ? phaMau(ctx, c.ink, c.surface, 0.25) : phaMau(ctx, c.surface, c.particle2, 0.55), c.ink, 2 * c.line)
  if (mo) veDau(ctx, x, dat - ch * 0.42, Math.min(cw * 0.36, ch * 0.34), dung ? 'cuoi' : 'vui', c, TOC[i % TOC.length])
  else {
    ctx.fillStyle = c.ink
    ctx.beginPath()
    ctx.arc(x + cw * 0.28, dat - ch * 0.5, Math.max(2, cw * 0.06), 0, Math.PI * 2)
    ctx.fill()
  }
  // Tên chủ nhà chỉ hiện khi cửa đã mở.
  veKhung(ctx, x - w * 0.42, dat + co * 0.35, w * 0.84, co * 1.7, co * 0.3, mo ? (dung ? phaMau(ctx, c.surface, c.green, 0.5) : c.surface) : phaMau(ctx, c.surface, c.muted, 0.35), c.ink, 1.6 * c.line)
  ctx.fillStyle = c.text
  chuVua(ctx, mo ? ten : '?', x, dat + co * 1.23, w * 0.78, co * 1.1, c.font, true)
}

export function draw(ctx: Ctx, s: TrangThai, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  nenPhang(ctx, view)
  const cd = s.canh[s.i]
  const cu = s.canh[buocCu(s)]
  const n = s.ds.length
  const co = coChu(view, 26)
  // Khung thấp (điện thoại): nhà và biển tên dồn lên, bạn giao hàng nhỏ lại để bong bóng lời không che biển tên.
  const thap = h < 260
  const tren = view.haiHinh || p.buoc >= 2 ? (thap ? 30 : chuaNut(view)) : h * 0.06
  const dat = h * (thap ? 0.53 : 0.6)
  const lane = w * 0.02
  const o = (w - 2 * lane) / Math.max(n, 5)
  const x0 = (w - o * n) / 2
  // Mặt đường.
  ctx.fillStyle = phaMau(ctx, c.surface, c.ground, 0.6)
  ctx.fillRect(0, dat, w, h - dat)
  ctx.fillStyle = c.grid
  ctx.fillRect(0, h * 0.8, w, h * 0.2)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  for (const y of [dat, h * 0.8]) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(w, y)
    ctx.stroke()
  }
  const hNha = Math.min(dat - tren - (thap ? 0 : co * 2.2), o * 1.7)
  for (let i = 0; i < n; i++) veNha(ctx, x0 + (i + 0.5) * o, dat, o * 0.94, hNha, i, s.ds[i], i < cd.daMo, s.ds[i] === s.can, c, co)
  // Bạn giao hàng đi trên đường, đứng trước nhà đang xét.
  const u = vaoBuoc(s)
  const viTri = (nha: number) => (nha < 0 ? lane + o * 0.12 : x0 + (nha + 0.5) * o)
  const x = viTri(cu.nha) + (viTri(cd.nha) - viTri(cu.nha)) * u
  const cao = h * (thap ? 0.21 : 0.24)
  const net = cd.ketQua > 0 ? 'cuoi' : cd.ketQua < 0 ? 'ngac' : 'vui'
  const xNg = Math.max(cao * 0.45, x)
  veBanNho(ctx, xNg, h * 0.955, cao, cao * 0.46, c.red, net, c, 2)
  // Hộp hàng.
  veKhung(ctx, xNg + cao * 0.24, h * 0.955 - cao * 0.42, cao * 0.3, cao * 0.26, 2, c.yellow, c.ink, 2 * c.line)
  // Lời thoại ghi tên cần tìm, luôn đi theo bạn giao hàng nhưng không ra khỏi khung.
  phongChu(ctx, c, co * 1.05, true)
  const chu = `${CHU.tim} ${s.can}`
  const rong = rongChu(ctx, chu) + co * 1.4
  const trai = xNg + cao * 0.75 + rong > w
  const xl = trai ? xNg - cao * 0.5 - rong : xNg + cao * 0.72
  veLoiThoai(ctx, xl, h * 0.955 - cao * 0.98, rong, co * 1.9, trai ? xNg - cao * 0.28 : xNg + cao * 0.28, h * 0.955 - cao * 0.72, c)
  phongChu(ctx, c, co * 1.05, true)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = c.text
  ctx.fillText(chu, xl + rong / 2, h * 0.955 - cao * 0.98 + co)
  if (cd.ketQua !== 0) veDauDungSai(ctx, xl + rong + co * (trai ? -rong / co - 1.2 : 1.2), h * 0.955 - cao * 0.98 + co, co * 0.95, cd.ketQua > 0, c)
}

export function drawPhu(ctx: Ctx, s: TrangThai, _p: Params, view: View): void {
  nenPhang(ctx, view)
  veCacBuoc(ctx, khungPhu(view), { buoc: CAC_BUOC, dang: s.canh[s.i].buoc }, view.palette, coChu(view, 24) * 1.05)
}
