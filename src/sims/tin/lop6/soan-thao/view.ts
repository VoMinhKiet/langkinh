import { canhNay, type KichBan } from '../../../../engine/models/kichBan.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { phaMau, rongChu } from '../../../../engine/views/drawing.ts'
import { veBangNho } from '../../../../engine/views/veBangNho.ts'
import { coTo, type Khung, nenPhang, phongChu, veKhung } from '../../../../engine/views/veTin.ts'
import { BANG, CAN, type Canh, CHU, DOAN_1, TIEU_DE, vungViet } from './model.ts'
import { veGiay, veVanBan } from '../../../../engine/views/veTrang.ts'

type Ctx = CanvasRenderingContext2D
export function draw(ctx: Ctx, s: KichBan<Canh>, p: Params, view: View): void {
  nenPhang(ctx, view, p.buoc !== 1)
  const { width: w, height: h, palette: c } = view
  const co = coTo(view)
  const le = Math.max(8, h * 0.05)
  if (p.buoc === 1) return veDatTrang(ctx, p, view)
  const rong = Math.min(w - 2 * le, h * 2)
  const giay: Khung = { x: (w - rong) / 2, y: le, w: rong, h: h - 2 * le }
  veGiay(ctx, giay, c)
  const trong: Khung = { x: giay.x + co * 1.4, y: giay.y + co, w: giay.w - co * 2.8, h: giay.h - co * 1.8 }
  if (p.buoc === 0) {
    const can = CAN[p.can]
    ctx.save()
    // Hai mép của vùng viết, để thấy chữ bám mép nào.
    ctx.strokeStyle = c.accent
    ctx.lineWidth = 1.6 * c.line
    ctx.setLineDash([6, 5])
    ctx.beginPath()
    for (const x of [trong.x - 4, trong.x + trong.w + 4]) {
      ctx.moveTo(x, giay.y + 4)
      ctx.lineTo(x, giay.y + giay.h - 4)
    }
    ctx.stroke()
    ctx.restore()
    veVanBan(ctx, trong, [{ chu: TIEU_DE, dam: true, co: 1.25, can: can === 'deu' ? 'trai' : can, sau: 0.5 }, { chu: DOAN_1, can, gian: p.gian }], co * 1.25, c)
  } else if (p.buoc === 2) {
    veBangNho(ctx, trong, { dau: BANG.dau.slice(0, p.cot), hang: BANG.hang.slice(0, p.hang).map((d) => d.slice(0, p.cot)) }, c, co * 1.3)
  } else {
    const van = canhNay(s).van
    if (van) veVanBan(ctx, trong, [van], co * 1.45, c)
  }
}
/** Tờ A4 đúng tỉ lệ, lề là phần tô màu. */
function veDatTrang(ctx: Ctx, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const v = vungViet(p)
  const co = coTo(view)
  phongChu(ctx, c, co, true)
  const nhanDai = Math.max(...Object.values(CHU).map((t) => rongChu(ctx, t))) + co * 1.2
  const tl = Math.min((h * 0.92) / v.trangCao, (w - 2 * nhanDai) / v.trangRong)
  const g: Khung = { x: (w - v.trangRong * tl) / 2, y: (h - v.trangCao * tl) / 2, w: v.trangRong * tl, h: v.trangCao * tl }
  veGiay(ctx, g, c)
  const [lx, ly] = [p.le * tl, p.leTren * tl]
  ctx.fillStyle = phaMau(ctx, c.surface, c.accent, 0.22)
  ctx.fillRect(g.x + 1, g.y + 1, g.w - 2, ly)
  ctx.fillRect(g.x + 1, g.y + g.h - ly - 1, g.w - 2, ly)
  ctx.fillRect(g.x + 1, g.y + ly, lx, g.h - 2 * ly)
  ctx.fillRect(g.x + g.w - lx - 1, g.y + ly, lx, g.h - 2 * ly)
  const trong: Khung = { x: g.x + lx, y: g.y + ly, w: g.w - 2 * lx, h: g.h - 2 * ly }
  veKhung(ctx, trong.x, trong.y, trong.w, trong.h, 0, c.surface, c.accent, 1.8 * c.line)
  const m = tl * 0.3
  veVanBan(ctx, { x: trong.x + m, y: trong.y + m, w: trong.w - 2 * m, h: trong.h - 2 * m }, [{ chu: TIEU_DE, dam: true, co: 1.2, can: 'giua', sau: 0.5 }, { chu: DOAN_1, can: 'deu' }], Math.min(co, tl * 1.25), c)
  phongChu(ctx, c, co, true)
  ctx.fillStyle = c.text
  ctx.textBaseline = 'middle'
  // Tên lề đặt ngoài tờ giấy, có vạch chỉ vào phần lề.
  const nhan = (chu: string, x: number, y: number, tx: number, ty: number, canh: CanvasTextAlign) => {
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 1.8 * c.line
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(tx, ty)
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(tx, ty, 3 * c.line, 0, Math.PI * 2)
    ctx.fill()
    ctx.textAlign = canh
    ctx.fillText(chu, x + (canh === 'right' ? -5 : 5), y)
  }
  const [xT, xP] = [g.x - co * 0.6, g.x + g.w + co * 0.6]
  nhan(CHU.tren, xP, g.y + co, g.x + g.w * 0.8, g.y + ly / 2, 'left')
  nhan(CHU.trai, xT, h / 2, g.x + lx / 2, h / 2, 'right')
  nhan(CHU.phai, xP, h / 2, g.x + g.w - lx / 2, h / 2, 'left')
  nhan(CHU.duoi, xT, g.y + g.h - co, g.x + g.w * 0.2, g.y + g.h - ly / 2, 'right')
}
