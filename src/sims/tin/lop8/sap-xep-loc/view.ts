import { sangBuocSau } from '../../../../engine/models/tungDong.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { mauChu, phaMau } from '../../../../engine/views/drawing.ts'
import { MAU_AO, veDau } from '../../../../engine/views/veDoVat.ts'
import { chuVua, coChu, nenPhang, phongChu, veKhung } from '../../../../engine/views/veTin.ts'
import { COT, KHONG_CO, LOP, NHIP, soHangHien, type Canh, type TrangThai } from './model.ts'

/** Kiểu tóc của từng bạn, cùng thứ tự với LOP. */
const TOC = [0, 1, 2, 1, 0, 1, 2, 0]

/** Vị trí (tính theo hàng đang hiện) của từng bạn. Hàng ẩn thì dồn về chỗ hàng hiện kế trước nó. */
function cho(cd: Canh): number[] {
  const kq: number[] = Array(LOP.length).fill(0)
  let dem = 0
  for (const b of cd.thuTu) {
    kq[b] = dem
    if (cd.hien[b]) dem++
  }
  return kq
}

export function draw(ctx: CanvasRenderingContext2D, s: TrangThai, _p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  nenPhang(ctx, view)
  const cd = s.canh[s.i]
  const ke = s.canh[Math.min(s.i + 1, s.canh.length - 1)]
  const u = sangBuocSau(s, NHIP, 0.5)
  const n = LOP.length
  const le = Math.max(8, Math.min(w * 0.03, h * 0.04))
  const cao = (h - 2 * le) / (n + 1)
  const co = Math.min(coChu(view, 26) * 1.1, cao * 0.56)
  const rong = w - 2 * le
  // Các cột: số hàng, mặt, họ đệm, tên, tổ, giờ.
  const ti = [0.07, 0.1, 0.25, 0.18, 0.12, 0.28]
  const x = [le]
  for (const t of ti) x.push(x[x.length - 1] + t * rong)
  const y0 = le + cao
  // Hàng tiêu đề; cột làm tiêu chí có màu và mũi tên chiều.
  veKhung(ctx, x[1], le, le + rong - x[1], cao * 0.94, 6, phaMau(ctx, c.surface, c.accent, 0.25), c.ink, 2 * c.line)
  ctx.textBaseline = 'middle'
  const tieuDe: [string, number, number][] = [[COT.hoDem, 2, 0], [COT.ten, 3, 1], [COT.to, 4, 2], [COT.gio, 5, 3]]
  for (const [chu, k, cot] of tieuDe) {
    const tc = cd.cot.find((t) => t.cot === cot)
    if (tc) {
      ctx.fillStyle = phaMau(ctx, c.surface, c.yellow, 0.8)
      ctx.fillRect(x[k], le + 2, x[k + 1] - x[k] - 3, cao * 0.94 - 4)
    }
    ctx.fillStyle = c.text
    ctx.textAlign = k >= 4 ? 'center' : 'left'
    chuVua(ctx, tc ? `${chu} ${tc.dau}` : chu, k >= 4 ? (x[k] + x[k + 1]) / 2 : x[k] + co * 0.4, le + cao * 0.49, x[k + 1] - x[k] - co * 0.5, co, c.font, true)
  }
  // Số hàng đứng yên ở lề trái như trong bảng tính: lọc thì số bị nhảy cách quãng.
  ctx.textAlign = 'center'
  ctx.fillStyle = c.muted
  phongChu(ctx, c, co * 0.95)
  ctx.fillText('1', (x[0] + x[1]) / 2, le + cao * 0.49)
  soHangHien(u < 0.5 ? cd : ke).forEach((so, k) => ctx.fillText(String(so), (x[0] + x[1]) / 2, y0 + cao * (k + 0.51)))
  const [c1, c2] = [cho(cd), cho(ke)]
  // Vẽ hàng ẩn trước, hàng đi xa sau cùng.
  const thuTu = LOP.map((_, i) => i).sort((a, b) => Number(cd.hien[a]) - Number(cd.hien[b]) || Math.abs(c2[a] - c1[a]) - Math.abs(c2[b] - c1[b]))
  for (const b of thuTu) {
    const mo = (cd.hien[b] ? 1 : 0) + ((ke.hien[b] ? 1 : 0) - (cd.hien[b] ? 1 : 0)) * u
    if (mo <= 0.02) continue
    const hs = LOP[b]
    const y = y0 + (c1[b] + (c2[b] - c1[b]) * u) * cao
    ctx.save()
    ctx.globalAlpha = mo
    const mau = c[MAU_AO[b % MAU_AO.length]]
    veKhung(ctx, x[1], y + cao * 0.05, le + rong - x[1], cao * 0.88, cao * 0.2, phaMau(ctx, c.surface, mau, 0.24), c.ink, 1.8 * c.line)
    veDau(ctx, (x[1] + x[2]) / 2, y + cao * 0.51, cao * 0.33, 'vui', c, TOC[b])
    ctx.fillStyle = c.text
    ctx.textAlign = 'left'
    chuVua(ctx, hs.hoDem, x[2] + co * 0.4, y + cao * 0.51, x[3] - x[2] - co * 0.5, co, c.font)
    chuVua(ctx, hs.ten, x[3] + co * 0.4, y + cao * 0.51, x[4] - x[3] - co * 0.5, co, c.font, true)
    ctx.textAlign = 'center'
    chuVua(ctx, String(hs.to), (x[4] + x[5]) / 2, y + cao * 0.51, x[5] - x[4], co, c.font)
    // Số giờ: con số và thanh dài ngắn.
    const xT = x[5] + co * 2
    const dai = (le + rong - co * 0.8 - xT) * (hs.gio / 12)
    ctx.textAlign = 'right'
    ctx.fillText(String(hs.gio), xT - co * 0.4, y + cao * 0.51)
    veKhung(ctx, xT, y + cao * 0.33, dai, cao * 0.34, cao * 0.1, mau, c.ink, 1.4 * c.line)
    ctx.restore()
  }
  if (!cd.hien.some(Boolean)) {
    ctx.fillStyle = mauChu(ctx, c.red, c)
    ctx.textAlign = 'center'
    phongChu(ctx, c, co * 1.2, true)
    ctx.fillText(KHONG_CO, w / 2, h * 0.5)
  }
}
