import { docDiaChi } from '../../../../engine/models/bangTinh.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { hinhBangTinh } from '../../../../engine/views/veBangTinh.ts'
import { khungBang, veCanhBang, veOTinh } from '../../../../engine/views/veCanhBang.ts'
import { veDauDungSai } from '../../../../engine/views/veDoVat.ts'
import { chuVua, coChu, nenPhang, ngatDong, phongChu, veKhung } from '../../../../engine/views/veTin.ts'
import { BUOC, coSai, type TrangThai } from './model.ts'

export function draw(ctx: CanvasRenderingContext2D, s: TrangThai, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const cd = s.canh[s.i]
  if (p.buoc !== BUOC.xacThuc) {
    veCanhBang(ctx, view, cd, { giaiToiDa: 2, net: coSai(cd) ? 'ngac' : 'vui' })
    return
  }
  // Bước 1: trang tính hẹp bên trái, bạn Ô Tính và danh sách hoặc hộp báo lỗi bên phải.
  const wB = w * 0.56
  veCanhBang(ctx, view, { ...cd, rong: [...cd.rong, (cd.rong.reduce((a, b) => a + b, 0) * (w - wB)) / wB] }, { giaiToiDa: 0 })
  const g = hinhBangTinh(khungBang(w, h, 0), [...cd.rong, (cd.rong.reduce((a, b) => a + b, 0) * (w - wB)) / wB], cd.soHang, cd.thanh !== undefined)
  const xP = g.x[2]
  // Che cột thừa bên phải bằng chính phông nền.
  ctx.save()
  ctx.beginPath()
  ctx.rect(xP + 1.5 * c.line, g.y[0] - g.tieuDe - 4, w - xP, h - g.y[0] + g.tieuDe + 4)
  ctx.clip()
  nenPhang(ctx, view)
  ctx.restore()
  ctx.fillStyle = c.ink
  ctx.fillRect(xP, g.y[0] - g.tieuDe, 2 * c.line, g.y[cd.soHang] - g.y[0] + g.tieuDe)
  const co = coChu(view, 26)
  const r = Math.min((w - xP) * 0.15, h * 0.13)
  const xO = (xP + w) / 2
  const yO = g.y[0] + r * 1.1
  veOTinh(ctx, xO, yO, r, cd.baoLoi ? 'ngac' : cd.danhSach ? 'vui' : 'cuoi', c)
  ctx.textBaseline = 'middle'
  const o = docDiaChi(cd.danhSach?.o ?? cd.chon!)!
  const cao = g.y[1] - g.y[0]
  // Nút mũi tên cạnh ô có danh sách.
  const xN = g.x[o.cot + 1] - cao * 0.92
  const yN = g.y[o.hang] + cao * 0.1
  veKhung(ctx, xN, yN, cao * 0.8, cao * 0.8, 3, phaMau(ctx, c.surface, c.muted, 0.3), c.ink, 1.6 * c.line)
  ctx.fillStyle = c.ink
  ctx.beginPath()
  ctx.moveTo(xN + cao * 0.2, yN + cao * 0.3)
  ctx.lineTo(xN + cao * 0.6, yN + cao * 0.3)
  ctx.lineTo(xN + cao * 0.4, yN + cao * 0.58)
  ctx.closePath()
  ctx.fill()
  if (cd.danhSach) {
    // Danh sách mở lên phía trên ô vì ô nằm ở hàng cuối.
    const { muc, chi } = cd.danhSach
    const hM = Math.max(cao, co * 1.7)
    const [x, wD] = [g.x[o.cot], g.x[o.cot + 1] - g.x[o.cot]]
    const y = g.y[o.hang] - hM * muc.length - 2
    veKhung(ctx, x, y, wD, hM * muc.length, 6, c.surface, null)
    muc.forEach((m, i) => {
      if (i === chi) {
        ctx.fillStyle = phaMau(ctx, c.surface, c.yellow, 0.8)
        ctx.fillRect(x + 2, y + i * hM + 2, wD - 4, hM - 4)
        ctx.fillStyle = c.ink
        // Con trỏ chuột.
        const [cx, cy, k] = [x + wD * 0.82, y + (i + 0.45) * hM, hM * 0.75]
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.lineTo(cx, cy + k)
        ctx.lineTo(cx + k * 0.24, cy + k * 0.76)
        ctx.lineTo(cx + k * 0.62, cy + k * 0.72)
        ctx.closePath()
        ctx.fill()
      }
      ctx.fillStyle = c.text
      ctx.textAlign = 'left'
      chuVua(ctx, m, x + co * 0.5, y + (i + 0.52) * hM, wD * 0.75, co * 1.05, c.font, i === chi)
    })
    veKhung(ctx, x, y, wD, hM * muc.length, 6, null, c.ink, 2.4 * c.line)
  }
  if (cd.baoLoi) {
    const wH = (w - xP) * 0.88
    phongChu(ctx, c, co, true)
    const dong = ngatDong(ctx, cd.baoLoi, wH - co * 3.4)
    const hH = co * (dong.length * 1.35 + 1.4)
    const y = Math.min(yO + r * 1.5, h - hH - 6)
    veKhung(ctx, xO - wH / 2, y, wH, hH, 8, phaMau(ctx, c.surface, c.red, 0.16), c.red, 2.6 * c.line)
    veDauDungSai(ctx, xO - wH / 2 + co * 1.5, y + hH / 2, co * 0.75, false, c)
    ctx.fillStyle = c.text
    ctx.textAlign = 'left'
    phongChu(ctx, c, co, true)
    dong.forEach((d, i) => ctx.fillText(d, xO - wH / 2 + co * 2.8, y + hH / 2 + (i - (dong.length - 1) / 2) * co * 1.35))
  }
}
