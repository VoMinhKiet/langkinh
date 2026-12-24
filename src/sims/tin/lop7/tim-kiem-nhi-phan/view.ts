import { buocCu, vaoBuoc } from '../../../../engine/models/tungDong.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { mauChu, phaMau, rongChu } from '../../../../engine/views/drawing.ts'
import { veDau, veDauDungSai, veLoiThoai } from '../../../../engine/views/veDoVat.ts'
import { chuaNut, coChu, khungPhu, nenPhang, phongChu, veCacBuoc, veKhung } from '../../../../engine/views/veTin.ts'
import { CAC_BUOC, CHU, type TrangThai } from './model.ts'

type Ctx = CanvasRenderingContext2D

/** Các thanh ngắn dần: mỗi lần so sánh bỏ đi một nửa. */
function veNhanh(ctx: Ctx, s: TrangThai, view: View): void {
  const { width: w, height: h, palette: c } = view
  const con = s.canh[s.i].con!
  const tatCa = s.canh[s.canh.length - 1].con!
  const co = coChu(view, 28)
  const cao = Math.min((h * 0.88) / tatCa.length, co * 3.4)
  const y0 = (h - cao * tatCa.length) / 2
  const xT = co * 6
  const rong = w - xT - co * 7.4
  // Tấm bảng sau các thanh, để đồ vật của phòng học không lẫn vào.
  const le = Math.min(cao * 0.4, h * 0.045)
  veKhung(ctx, co * 0.5, y0 - le, w - co, cao * tatCa.length + le * 2, 12, c.surface, c.ink, 2 * c.line)
  ctx.textBaseline = 'middle'
  con.forEach((v, i) => {
    const y = y0 + i * cao
    ctx.textAlign = 'left'
    ctx.fillStyle = c.text
    phongChu(ctx, c, Math.min(co, cao * 0.62), true)
    ctx.fillText(CHU.lan(i), co * 1.3, y + cao / 2)
    const w1 = Math.max(v > 0 ? 4 : 0, (rong * v) / tatCa[0])
    veKhung(ctx, xT, y + cao * 0.16, w1, cao * 0.68, cao * 0.16, phaMau(ctx, c.surface, i === con.length - 1 ? c.yellow : c.blue, 0.6), c.ink, 1.8 * c.line)
    ctx.fillStyle = c.text
    ctx.fillText(CHU.con(v), xT + w1 + co * 0.6, y + cao / 2)
  })
}

export function draw(ctx: Ctx, s: TrangThai, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  nenPhang(ctx, view, true)
  const cd = s.canh[s.i]
  if (cd.con) return veNhanh(ctx, s, view)
  const n = s.ds.length
  const co = coChu(view, 26)
  const u = vaoBuoc(s)
  const cu = s.canh[buocCu(s)]
  // Mặt bàn.
  const tren = view.haiHinh || p.buoc >= 2 ? chuaNut(view) : h * 0.04
  ctx.fillStyle = phaMau(ctx, c.surface, c.ground, 0.55)
  ctx.fillRect(0, h * 0.62, w, h * 0.38)
  const o = Math.min((w * 0.96) / n, h * 0.24)
  const cw = o * 0.86
  // Khung thấp (điện thoại ngang mở hai hình): lá bài lùn lại để hàng số thứ tự không bị bạn chơi bài che.
  const ch = Math.min(cw * 1.4, h * 0.3, Math.max(h * 0.16, (h * 0.83 - co * 5.4 - tren) / 1.12))
  const x0 = (w - o * n) / 2
  const y0 = Math.max(tren + ch * 0.62 + co * 2.4, h * 0.42)
  // Tấm thảm trải bài: đồ vật của phòng học không lộ ra sau lá bài và hàng số.
  const [yTham, dTham] = [y0 - ch / 2 - h * 0.045 - co * 1.9, y0 + ch / 2 + h * 0.055 + co * 1.7]
  veKhung(ctx, w * 0.008, yTham + 4, w * 0.984, dTham - yTham, 14, phaMau(ctx, c.green, c.ink, 0.45), null)
  veKhung(ctx, w * 0.008, yTham, w * 0.984, dTham - yTham, 14, phaMau(ctx, c.surface, c.green, 0.3), c.ink, 2 * c.line)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  for (let i = 0; i < n; i++) {
    const trong = (d: { dau: number; cuoi: number }) => i >= d.dau && i <= d.cuoi
    // Lá ngoài vùng tìm kiếm tụt xuống và mờ đi.
    const bo = (trong(cu) ? 0 : 1) + ((trong(cd) ? 0 : 1) - (trong(cu) ? 0 : 1)) * u
    const la = i === cd.giua
    const lat = cd.lat.includes(i)
    const x = x0 + (i + 0.5) * o
    const y = y0 + bo * h * 0.055 - (la ? h * 0.03 : 0)
    ctx.save()
    ctx.globalAlpha = 1 - 0.55 * bo
    veKhung(ctx, x - cw / 2, y - ch / 2, cw, ch, cw * 0.12, lat ? (la && cd.dau2 === '=' ? phaMau(ctx, c.surface, c.green, 0.5) : c.surface) : phaMau(ctx, c.surface, c.accent, 0.6), la ? c.red : c.ink, (la ? 4 : 2) * c.line)
    if (lat) {
      ctx.fillStyle = c.text
      phongChu(ctx, c, cw * 0.5, true)
      ctx.fillText(String(s.ds[i]), x, y + 2)
    } else {
      veKhung(ctx, x - cw * 0.36, y - ch / 2 + cw * 0.14, cw * 0.72, ch - cw * 0.28, cw * 0.08, null, c.surface, 2 * c.line)
      ctx.fillStyle = c.surface
      phongChu(ctx, c, cw * 0.4, true)
      ctx.fillText('?', x, y + 2)
    }
    ctx.restore()
    ctx.fillStyle = c.text
    phongChu(ctx, c, Math.min(co, o * 0.4), true)
    ctx.fillText(String(i + 1), x, y0 + ch / 2 + h * 0.055 + co * 0.75)
  }
  // Ngoặc chỉ vùng tìm kiếm.
  if (cd.dau <= cd.cuoi && cd.ketQua === 0) {
    const d = cu.dau + (cd.dau - cu.dau) * u
    const e = cu.cuoi + (cd.cuoi - cu.cuoi) * u
    const [xa, xb] = [x0 + d * o + o * 0.08, x0 + (e + 1) * o - o * 0.08]
    const y = y0 - ch / 2 - h * 0.045
    ctx.strokeStyle = c.accent
    ctx.lineWidth = 3 * c.line
    ctx.beginPath()
    ctx.moveTo(xa, y + co * 0.5)
    ctx.lineTo(xa, y)
    ctx.lineTo(xb, y)
    ctx.lineTo(xb, y + co * 0.5)
    ctx.stroke()
    ctx.fillStyle = mauChu(ctx, c.accent, c)
    phongChu(ctx, c, co, true)
    const nua = rongChu(ctx, CHU.vung) / 2 + 4
    ctx.fillText(CHU.vung, Math.max(nua, Math.min(w - nua, (xa + xb) / 2)), y - co * 0.8)
  }
  // Bạn chơi bài và phép so sánh.
  const r = Math.min(h * 0.085, w * 0.075, (h - dTham) * 0.4)
  const [xb, yb] = [w * 0.17, Math.max(h * 0.885, dTham + 6 + r)]
  veDau(ctx, xb, yb, r, cd.ketQua > 0 ? 'cuoi' : cd.ketQua < 0 ? 'ngac' : 'vui', c, 1)
  phongChu(ctx, c, co * 1.1, true)
  const chu = `${CHU.can}: ${s.can}`
  const rong = rongChu(ctx, chu) + co * 1.5
  veLoiThoai(ctx, xb + r * 1.9, yb - co * 1.2, rong, co * 2.2, xb + r * 1.1, yb, c)
  ctx.fillStyle = c.text
  phongChu(ctx, c, co * 1.1, true)
  ctx.fillText(chu, xb + r * 1.9 + rong / 2, yb - co * 0.08)
  const xs = Math.min(w * 0.75, w - co * 6.6)
  if (cd.giua >= 0 && cd.dau2) {
    ctx.fillStyle = c.text
    phongChu(ctx, c, co * 1.9, true)
    ctx.fillText(`${s.can} ${cd.dau2} ${s.ds[cd.giua]}`, xs, yb)
  }
  if (cd.ketQua !== 0) veDauDungSai(ctx, cd.ketQua > 0 ? xs + co * 4.8 : xs, yb, co * 1.1, cd.ketQua > 0, c)
}

export function drawPhu(ctx: Ctx, s: TrangThai, _p: Params, view: View): void {
  nenPhang(ctx, view)
  veCacBuoc(ctx, khungPhu(view), { buoc: CAC_BUOC, dang: s.canh[s.i].buoc }, view.palette, coChu(view, 24) * 1.05)
}
