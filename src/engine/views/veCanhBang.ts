// Vẽ một cảnh của bài bảng tính: trang tính ở trên, dòng giải thích phép tính và bạn Ô Tính ở dưới. Chỉ có hình học và màu.
import { docDiaChi, tenO, TrangTinh } from '../models/bangTinh.ts'
import { chuTrongO, docVung, khoiCua, type CanhBang, type VaiO } from '../models/canhBang.ts'
import type { DiemVe, Palette, View } from '../models/types.ts'
import { mauChu, phaMau } from './drawing.ts'
import { veMat, type NetMat } from './nhanVat.ts'
import { hinhBangTinh, oDuoiConTro, veBangTinh, type OVe } from './veBangTinh.ts'
import { chuVua, coChu, nenPhang, PHONG_MA, veKhung, type Khung } from './veTin.ts'

/** Bạn Ô Tính: một ô vuông kẻ lưới có mặt. */
export function veOTinh(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, net: NetMat, c: Palette): void {
  ctx.save()
  veKhung(ctx, x - r, y - r, r * 2, r * 2, r * 0.25, phaMau(ctx, c.surface, c.green, 0.55), c.ink, 2.2 * c.line)
  ctx.beginPath()
  ctx.roundRect(x - r, y - r, r * 2, r * 0.5, [r * 0.25, r * 0.25, 0, 0])
  ctx.fillStyle = c.green
  ctx.fill()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.2 * c.line
  ctx.stroke()
  for (const k of [-0.33, 0.33]) {
    ctx.beginPath()
    ctx.moveTo(x + r * k, y - r)
    ctx.lineTo(x + r * k, y - r * 0.5)
    ctx.stroke()
  }
  veMat(ctx, x, y + r * 0.22, r * 0.78, net, c)
  ctx.restore()
}

/** Phần khung dành cho trang tính. */
export function khungBang(width: number, height: number, soGiai: number, tren = 0): Khung {
  const le = Math.max(6, Math.min(width * 0.018, height * 0.03))
  const day = soGiai > 0 ? Math.min(height * 0.25, height * (0.09 + 0.07 * soGiai)) : height * 0.02
  return { x: le, y: le + tren, w: width - 2 * le, h: height - 2 * le - day - tren }
}

export function veCanhBang(ctx: CanvasRenderingContext2D, view: View, cd: CanhBang, them: { net?: NetMat; tren?: number; giaiToiDa?: number } = {}): void {
  const { width: w, height: h, palette: c } = view
  nenPhang(ctx, view)
  const trang = new TrangTinh(cd.bang)
  const giai = cd.giai ?? []
  const soGiai = them.giaiToiDa ?? giai.length
  const k = khungBang(w, h, soGiai, them.tren)
  const nen: Record<VaiO, string | undefined> = {
    dau: phaMau(ctx, c.surface, c.accent, 0.22),
    ten: undefined,
    tong: phaMau(ctx, c.surface, c.yellow, 0.4),
    noi: phaMau(ctx, c.surface, c.yellow, 0.75),
    dung: phaMau(ctx, c.surface, c.green, 0.4),
    sai: phaMau(ctx, c.surface, c.red, 0.35),
    mo: phaMau(ctx, c.surface, c.muted, 0.18),
  }
  const mauKhoi = [c.blue, c.red, c.green, c.particle2]
  const chon = cd.chon ? docDiaChi(cd.chon) : null
  const keo = cd.keo ? docVung(cd.keo) : null
  const g = veBangTinh(
    ctx,
    k,
    {
      rongCot: cd.rong,
      soHang: cd.soHang,
      chon,
      thanh: cd.thanh,
      khoi: khoiCua(cd).map((v, i) => ({ ...v, mau: mauKhoi[i % mauKhoi.length] })),
      keo: keo ? { cot1: keo.dau.cot, hang1: keo.dau.hang, cot2: keo.cuoi.cot, hang2: keo.cuoi.hang } : undefined,
      o: (cot, hang): OVe | null => {
        const ten = tenO(cot, hang)
        const t = chuTrongO(cd, trang, ten)
        const vai = cd.vai?.[ten]
        if (!t.chu && !vai) return null
        return { ...t, nen: vai && nen[vai], dam: vai === 'dau' || vai === 'ten' || vai === 'tong', giua: vai === 'dau', mau: vai === 'mo' ? c.muted : undefined }
      },
    },
    c,
  )
  if (soGiai === 0) return
  // Phần giải thích nằm giữa đáy trang tính và đáy khung.
  const y1 = g.y[cd.soHang] + 6
  const cao = h - y1 - 4
  const r = Math.min(cao * 0.36, w * 0.055)
  veOTinh(ctx, k.x + r * 1.1, y1 + cao / 2, r, them.net ?? 'vui', c)
  if (giai.length === 0) return
  const co = Math.min(coChu(view, 26) * 1.15, (cao * 0.84) / (giai.length * 1.4))
  const x0 = k.x + r * 2.6
  const hK = giai.length * co * 1.4 + co * 0.5
  veKhung(ctx, x0, y1 + (cao - hK) / 2, k.x + k.w - x0, hK, co * 0.5, c.surface, c.ink, 2 * c.line)
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  giai.forEach((chu, i) => {
    ctx.fillStyle = i === 0 ? c.text : mauChu(ctx, c.accent, c)
    chuVua(ctx, chu, x0 + co * 0.8, y1 + (cao - hK) / 2 + co * 0.25 + (i + 0.5) * co * 1.4, k.x + k.w - x0 - co * 1.4, co, PHONG_MA, true)
  })
}

/** Ô đang nằm dưới con trỏ (dùng cho bấm chọn ô), theo đúng hình học đã vẽ. */
export function oBam(d: DiemVe, cd: CanhBang, them: { tren?: number; giaiToiDa?: number } = {}): string | null {
  const k = khungBang(d.width, d.height, them.giaiToiDa ?? cd.giai?.length ?? 0, them.tren)
  const o = oDuoiConTro(hinhBangTinh(k, cd.rong, cd.soHang, cd.thanh !== undefined), d.x, d.y)
  return o ? tenO(o.cot, o.hang) : null
}
