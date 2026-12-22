import { sangBuocSau } from '../../../../engine/models/tungDong.ts'
import type { Palette, Params, View } from '../../../../engine/models/types.ts'
import { mauChu, phaMau } from '../../../../engine/views/drawing.ts'
import { veMat, type NetMat } from '../../../../engine/views/nhanVat.ts'
import { MAU_AO, veDauDungSai } from '../../../../engine/views/veDoVat.ts'
import { chuaNut, chuVua, coChu, khungPhu, nenPhang, phongChu, veCacBuoc, veKhung } from '../../../../engine/views/veTin.ts'
import { CAC_BUOC, CHU, KIEU, NHIP, type Canh, type TrangThai } from './model.ts'

type Ctx = CanvasRenderingContext2D

/** Chỗ đứng (tính bằng số ô, có lẻ) của số thứ `k` khi đang chuyển sang cảnh sau. */
const choDi = (a: Canh, b: Canh, k: number, u: number) => a.cho[k] + (b.cho[k] - a.cho[k]) * u

/** Bể nước: vị trí 1 ở trên cùng, bọt nhỏ nổi lên trên. */
function veBe(ctx: Ctx, s: TrangThai, view: View): void {
  const { width: w, height: h, palette: c } = view
  const cd = s.canh[s.i]
  const ke = s.canh[Math.min(s.i + 1, s.canh.length - 1)]
  const u = sangBuocSau(s, NHIP, 0.55)
  const n = s.v.length
  const co = coChu(view, 26)
  const tren = chuaNut(view)
  const [bw, bx] = [Math.min(w * 0.5, h * 0.9), w * 0.5]
  const [y1, y2] = [tren + co * 0.4, h - co * 0.7]
  // Thành bể và nước.
  veKhung(ctx, bx - bw / 2, y1, bw, y2 - y1, co, phaMau(ctx, c.surface, c.blue, 0.3), c.ink, 3 * c.line)
  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.35)
  ctx.fillRect(bx - bw / 2 + 2, y1 - 2 * c.line, bw - 4, co * 0.75)
  ctx.strokeStyle = c.blue
  ctx.lineWidth = 3 * c.line
  ctx.beginPath()
  for (let i = 0; i <= 24; i++) ctx.lineTo(bx - bw / 2 + 2 + ((bw - 4) * i) / 24, y1 + co * 0.7 + Math.sin(i * 1.05) * co * 0.12)
  ctx.stroke()
  const o = (y2 - y1 - co * 1.1) / n
  const yO = (vt: number) => y1 + co * 0.95 + (vt + 0.5) * o
  const rL = Math.min(o * 0.47, bw * 0.17)
  ctx.textBaseline = 'middle'
  for (let vt = 0; vt < n; vt++) {
    ctx.textAlign = 'right'
    ctx.fillStyle = vt === cd.xet ? mauChu(ctx, c.red, c) : c.muted
    phongChu(ctx, c, co, vt === cd.xet)
    ctx.fillText(`${vt + 1}`, bx - bw / 2 - co * 0.7, yO(vt))
    if (vt === cd.xet) {
      ctx.fillText(CHU.xet, bx - bw / 2 - co * 1.9, yO(vt))
    }
    if (vt < cd.xong) veDauDungSai(ctx, bx + bw / 2 + co * 1.2, yO(vt), Math.min(co * 0.75, o * 0.4), true, c)
  }
  ctx.fillStyle = c.muted
  ctx.textAlign = 'left'
  phongChu(ctx, c, co * 0.95)
  ctx.fillText(CHU.dauDay, bx + bw / 2 + co * 2.3, yO(0))
  ctx.fillText(CHU.cuoiDay, bx + bw / 2 + co * 2.3, yO(n - 1))
  // Cỡ bọt theo thứ hạng của số.
  const hang = [...new Set(s.v)].sort((a, b) => a - b)
  s.v.forEach((v, k) => {
    const di = ke.cho[k] - cd.cho[k]
    const y = yO(choDi(cd, ke, k, u))
    // Hai bọt lách qua nhau: bọt nổi đi bên trái, bọt chìm đi bên phải.
    const x = bx + Math.sin(Math.PI * u) * rL * 1.15 * Math.sign(di)
    const r = rL * (hang.length > 1 ? 0.76 + (0.24 * hang.indexOf(v)) / (hang.length - 1) : 0.9)
    const dangSo = cd.so.includes(k)
    ctx.fillStyle = phaMau(ctx, c.surface, dangSo ? c.yellow : c[MAU_AO[k % MAU_AO.length]], dangSo ? 0.85 : 0.35)
    ctx.strokeStyle = dangSo ? c.accent : c.ink
    ctx.lineWidth = (dangSo ? 3.6 : 2) * c.line
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
    // Đốm sáng trên bọt.
    ctx.strokeStyle = c.surface
    ctx.lineWidth = r * 0.12
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.arc(x, y, r * 0.76, Math.PI * 1.1, Math.PI * 1.35)
    ctx.stroke()
    ctx.textAlign = 'center'
    ctx.fillStyle = c.text
    chuVua(ctx, String(v), x, y + 1, r * 1.5, r * 1.02, c.font, true)
  })
}

/** Các lá bài có mặt, xếp hàng ngang trên bàn. */
function veBai(ctx: Ctx, s: TrangThai, view: View): void {
  const { width: w, height: h, palette: c } = view
  const cd = s.canh[s.i]
  const ke = s.canh[Math.min(s.i + 1, s.canh.length - 1)]
  const u = sangBuocSau(s, NHIP, 0.55)
  const n = s.v.length
  const co = coChu(view, 26)
  ctx.fillStyle = phaMau(ctx, c.surface, c.ground, 0.55)
  ctx.fillRect(0, h * 0.7, w, h * 0.3)
  const o = Math.min((w * 0.94) / n, h * 0.27)
  const [cw, ch] = [o * 0.8, Math.min(o * 1.15, h * 0.32)]
  const x0 = (w - o * n) / 2
  const y0 = h * 0.52
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  // Ô đánh số vị trí trên bàn; vị trí đang xét có viền đỏ và chữ.
  for (let vt = 0; vt < n; vt++) {
    const x = x0 + (vt + 0.5) * o
    const xet = vt === cd.xet
    ctx.save()
    if (!xet) ctx.setLineDash([5, 5])
    veKhung(ctx, x - cw * 0.56, y0 - ch * 0.57, cw * 1.12, ch * 1.14, cw * 0.14, null, xet ? c.red : c.muted, (xet ? 3.4 : 1.6) * c.line)
    ctx.restore()
    ctx.fillStyle = xet ? mauChu(ctx, c.red, c) : c.muted
    phongChu(ctx, c, co * 1.05, xet)
    ctx.fillText(String(vt + 1), x, y0 + ch * 0.57 + co * 1)
    if (xet && vt >= cd.xong) chuVua(ctx, CHU.xet, x, y0 + ch * 0.57 + co * 2.2, o * 1.3, co, c.font, true)
    if (vt < cd.xong) veDauDungSai(ctx, x, y0 + ch * 0.57 + co * 2.4, co * 0.72, true, c)
  }
  // Lá đi sang phải vòng phía dưới, lá đi về trái vòng phía trên.
  const thuTu = s.v.map((_, k) => k).sort((a, b) => Math.abs(ke.cho[a] - cd.cho[a]) - Math.abs(ke.cho[b] - cd.cho[b]))
  for (const k of thuTu) {
    const di = ke.cho[k] - cd.cho[k]
    const x = x0 + (choDi(cd, ke, k, u) + 0.5) * o
    const y = y0 + Math.sin(Math.PI * u) * Math.sign(di) * ch * 0.3
    const dangSo = cd.so.includes(k)
    const daXong = cd.cho[k] < cd.xong
    veKhung(ctx, x - cw / 2, y - ch / 2, cw, ch, cw * 0.12, dangSo ? phaMau(ctx, c.surface, c.yellow, 0.75) : daXong ? phaMau(ctx, c.surface, c.green, 0.4) : c.surface, dangSo ? c.accent : c.ink, (dangSo ? 4 : 2.2) * c.line)
    ctx.fillStyle = c.text
    chuVua(ctx, String(s.v[k]), x, y - ch * 0.17, cw * 0.86, ch * 0.38, c.font, true)
    const net: NetMat = dangSo ? 'ngac' : daXong ? 'cuoi' : 'vui'
    veMat(ctx, x, y + ch * 0.23, Math.min(cw, ch) * 0.3, net, c)
  }
}

export function draw(ctx: Ctx, s: TrangThai, _p: Params, view: View): void {
  nenPhang(ctx, view)
  if (s.kieu === KIEU.noiBot) veBe(ctx, s, view)
  else veBai(ctx, s, view)
}
export function drawPhu(ctx: Ctx, s: TrangThai, _p: Params, view: View): void {
  const c: Palette = view.palette
  nenPhang(ctx, view)
  veCacBuoc(ctx, khungPhu(view), { buoc: CAC_BUOC[s.kieu], dang: s.canh[s.i].buoc, phu: [0, 1, 1, 1, 0] }, c, coChu(view, 24) * 1.05)
}
