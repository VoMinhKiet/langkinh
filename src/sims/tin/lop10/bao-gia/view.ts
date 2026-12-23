// Hình: tủ ngăn kéo gỗ (mỗi ngăn một mã), cầu thang giảm giá có đoàn khách leo lên, và máy in nhả tờ báo giá. Chỉ có hình học và màu.
import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { canhNay } from '../../../../engine/models/kichBan.ts'
import type { KeoDef, Palette, Params, View } from '../../../../engine/models/types.ts'
import { drawArrow, mauChu, phaMau } from '../../../../engine/views/drawing.ts'
import { mauToi } from '../../../../engine/views/khoi3d.ts'
import { chu, haiCanh, lan } from '../../../../engine/views/veChu.ts'
import { MAU_AO, veBanNho, veDauDungSai } from '../../../../engine/views/veDoVat.ts'
import { vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import { veBongDat, veHopXien } from '../../../../engine/views/veKhoiXien.ts'
import { chuaNut, coTo, nenPhang, veKhung } from '../../../../engine/views/veTin.ts'
import { BAC, BANG_GIA, type Canh, CHU } from './model.ts'

type Ctx = CanvasRenderingContext2D
type C<K extends Canh['kieu']> = Extract<Canh, { kieu: K }>
/** Thanh công thức như trên đầu trang tính, nằm cùng hàng với nút mở bảng số liệu để dành chỗ cho hình. */
function veCongThuc(ctx: Ctx, w: number, cao: number, ct: string, c: Palette, co: number): void {
  if (!ct) return
  const wT = Math.min(w - 138, co * 24)
  const h = co * 1.9
  const y = Math.max(4, (cao - h) / 2)
  veKhung(ctx, 10, y, wT, h, 6, c.surface, c.ink, 2 * c.line)
  veKhung(ctx, 10, y, h * 1.1, h, 6, phaMau(ctx, c.surface, c.green, 0.5), c.ink, 2 * c.line)
  chu(ctx, 'fx', 10 + h * 0.55, y + h / 2, h, co, c.text, c)
  chu(ctx, ct, 10 + h * 1.4, y + h * 0.53, wT - h * 1.8, co * 1.05, c.text, c, 'left', true)
}
function veTu(ctx: Ctx, w: number, h: number, a: C<'tu'>, b: C<'tu'>, u: number, c: Palette, co: number): void {
  const yT = co * 0.6
  const n = BANG_GIA.length
  const [wT, hT] = [Math.min(w * 0.42, h * 0.75), h - yT - co * 0.9]
  const [x, y] = [w * 0.07, yT]
  const go = phaMau(ctx, c.yellow, c.red, 0.3)
  const day = wT * 0.09
  veBongDat(ctx, x + wT * 0.55, y + hT + 4, wT * 0.62, c)
  veHopXien(ctx, x, y + day * 0.6, wT, hT - day * 0.6, day, phaMau(ctx, go, mauToi(ctx, c), 0.25), c)
  const cao = (hT - day * 0.6 - 10) / n
  const cho = (i: number) => y + day * 0.6 + 6 + i * cao
  // Ngăn đang mở vẽ sau cùng để nằm trước các ngăn khác.
  const veNgan = (d: (typeof BANG_GIA)[number], i: number) => {
    const mo = b.mo === i ? (a.mo === i ? 1 : u) : 0
    const nay = b.dang === i
    const keo = mo * wT * 0.16
    const [ox, oy, ow, oh] = [x + 8 - keo * 0.5, cho(i) + 2 + keo * 0.5, wT - 16 + keo * 0.3, cao - 6 + keo * 0.1]
    if (keo > 1) {
      // Lòng ngăn: đáy tối ở chỗ cũ nối ra mặt ngăn đã kéo tới trước.
      ctx.beginPath()
      ctx.moveTo(x + 8, cho(i) + 2)
      ctx.lineTo(x + wT - 8, cho(i) + 2)
      ctx.lineTo(ox + ow, oy + 2)
      ctx.lineTo(ox, oy + 2)
      ctx.closePath()
      ctx.fillStyle = phaMau(ctx, go, mauToi(ctx, c), 0.7)
      ctx.fill()
      ctx.strokeStyle = c.ink
      ctx.lineWidth = 2 * c.line
      ctx.stroke()
    }
    veKhung(ctx, ox, oy, ow, oh, 6, nay ? phaMau(ctx, go, c.surface, 0.45) : phaMau(ctx, go, c.surface, 0.12), nay ? c.accent : c.ink, (nay ? 3.6 : 2) * c.line)
    // Nhãn mã trên mặt ngăn và tay nắm.
    veKhung(ctx, ox + ow * 0.16, oy + oh * 0.1, ow * 0.46, oh * 0.8, 4, c.surface, c.ink, 1.6 * c.line)
    chu(ctx, d.ma, ox + ow * 0.39, oy + oh * 0.53, ow * 0.42, Math.min(co * 1.15, oh * 0.6), c.text, c, 'center', true)
    ctx.beginPath()
    ctx.arc(ox + ow * 0.8, oy + oh / 2, Math.min(oh * 0.16, 9), 0, Math.PI * 2)
    ctx.fillStyle = c.grid
    ctx.fill()
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 1.8 * c.line
    ctx.stroke()
  }
  BANG_GIA.forEach((d, i) => i !== b.mo && veNgan(d, i))
  if (b.mo >= 0) veNgan(BANG_GIA[b.mo], b.mo)
  // Thẻ mã đang cầm đi dò từng ngăn.
  const wM = Math.min(w * 0.2, co * 6)
  const hM = Math.min(Math.max(cao * 0.8, co * 1.7), co * 2.2)
  const hK = Math.min(co * 3.4, hT * 0.3)
  const yThe = Math.min(y + hT - hK - co * 1.4, Math.max(y + co + hM, cho(b.mo) + cao / 2 + hM * 0.8))
  const viTri = (s: C<'tu'>): readonly [number, number] => (s.dang < 0 ? [w * 0.76, y + hT * (s.loi ? 0.4 : 0.22)] : [x + wT + day + wM * 0.5 + co * 1.6, s.mo < 0 ? cho(s.dang) + cao / 2 : yThe - hM * 0.75])
  const [[x1, y1], [x2, y2]] = [viTri(a), viTri(b)]
  const [mx, my] = [lan(x1, x2, u), lan(y1, y2, u)]
  const roi = u > 0.75
  veKhung(ctx, mx - wM / 2 + 3, my - hM / 2 + 4, wM, hM, 7, phaMau(ctx, c.surface, mauToi(ctx, c), 0.3), null)
  veKhung(ctx, mx - wM / 2, my - hM / 2, wM, hM, 7, phaMau(ctx, c.surface, b.loi && roi ? c.red : c.blue, 0.45), c.ink, 2.4 * c.line)
  chu(ctx, b.ma, mx, my + 1, wM * 0.86, co * 1.2, c.text, c, 'center', true)
  if (b.dang >= 0 && b.mo < 0 && roi) veDauDungSai(ctx, mx + wM * 0.5 + co * 1.3, my, co * 0.85, BANG_GIA[b.dang].ma === b.ma, c)
  if (b.loi) {
    ctx.globalAlpha = roi ? 1 : u
    veKhung(ctx, w * 0.76 - co * 4, y + hT * 0.62, co * 8, co * 2.6, 8, c.surface, c.red, 3 * c.line)
    chu(ctx, CHU.na, w * 0.76, y + hT * 0.62 + co * 1.35, co * 7, co * 1.7, mauChu(ctx, c.red, c), c, 'center', true)
    ctx.globalAlpha = 1
  }
  if (b.mo >= 0) {
    // Tấm thẻ trong ngăn có đủ ba cột, cột được chọn sáng lên.
    const d = BANG_GIA[b.mo]
    const o = [d.ma, d.ten, String(d.gia)]
    const [xK, wK] = [x + wT + day + co * 1.6, w * 0.96 - (x + wT + day + co * 1.6)]
    const yK = lan(cho(b.mo), yThe, u)
    const [xV, wV] = [lan(x + 20, xK, u), lan(wT * 0.7, wK, u)]
    const tl = [0.24, 0.48, 0.28]
    let q = xV
    o.forEach((s, i) => {
      const wO = wV * tl[i]
      const chon = i + 1 === b.cot && u > 0.6
      veKhung(ctx, q, yK, wO, hK, 4, chon ? phaMau(ctx, c.surface, c.yellow, 0.65) : c.surface, chon ? c.accent : c.ink, (chon ? 4 : 2) * c.line)
      chu(ctx, s, q + wO / 2, yK + hK * 0.62, wO * 0.88, co * 1.15, c.text, c)
      chu(ctx, String(i + 1), q + wO / 2, yK + hK * 0.22, wO, co * 0.72, c.muted, c)
      q += wO
    })
  }
}
/** Chỗ đặt các bậc: dùng chung cho vẽ và kéo. */
function khungBac(w: number, h: number) {
  const n = BAC.length
  const wB = (w * 0.9) / n
  return { x0: w * 0.04, wB, dat: h * 0.93, cao: (h * 0.46) / n }
}
function veBac(ctx: Ctx, w: number, h: number, a: C<'bac'>, b: C<'bac'>, u: number, c: Palette, co: number): void {
  const k = khungBac(w, h)
  const mau = [c.grid, c.blue, c.green, c.yellow]
  const dinh = (i: number) => k.dat - k.cao * (i + 1) - k.cao * 0.4
  BAC.forEach((_, i) => {
    const y = dinh(i)
    const nay = i === b.dang
    veHopXien(ctx, k.x0 + i * k.wB, y, k.wB, k.dat - y, Math.min(k.wB * 0.16, 26), nay ? mau[i] : phaMau(ctx, mau[i], c.surface, 0.45), c, nay ? c.accent : c.ink, (nay ? 3 : 1.8) * c.line)
    const mauC = mauToi(ctx, c)
    chu(ctx, CHU.bac(i), k.x0 + (i + 0.5) * k.wB, y + co * 1.1, k.wB * 0.86, co * 1.1, mauC, c)
    if (k.dat - y > co * 3) chu(ctx, CHU.giam(i), k.x0 + (i + 0.5) * k.wB, y + co * 2.5, k.wB * 0.86, co, mauC, c)
  })
  // Bậc chưa với tới: rào chắn có dấu.
  if (b.chan >= 0) {
    ctx.globalAlpha = u
    veDauDungSai(ctx, k.x0 + (b.chan + 0.5) * k.wB, dinh(b.chan) - co * 1.8, co * 1.2, false, c)
    ctx.globalAlpha = 1
  }
  // Đoàn khách nhảy từng bậc.
  const cho = (i: number): readonly [number, number] => (i < 0 ? [k.x0 + k.wB * 0.42, dinh(0)] : [k.x0 + (i + 0.5) * k.wB, dinh(i)])
  const [[x1, y1], [x2, y2]] = [cho(a.dang), cho(b.dang)]
  const cao = Math.min(h * 0.28, k.wB * 0.9)
  const nhay = a.dang !== b.dang ? Math.sin(u * Math.PI) * cao * 0.35 : 0
  const [x, y] = [lan(x1, x2, u), lan(y1, y2, u) - nhay]
  for (const [i, d] of [[1, -0.52], [2, 0.52], [0, 0]] as const) veBanNho(ctx, x + d * cao * 0.62, y - (i ? 3 : 0), cao * (i ? 0.86 : 1), cao * (i ? 0.44 : 0.5), c[MAU_AO[i * 2 + 1]], 'vui', c, i)
  const [wN, yN] = [co * 5.6, Math.max(co * 1.2, y - cao - co * 1.5)]
  veKhung(ctx, x - wN / 2, yN - co, wN, co * 2, co, phaMau(ctx, c.surface, c.yellow, 0.6), c.ink, 2.2 * c.line)
  chu(ctx, `${b.khach} ${CHU.nguoi}`, x, yN + 1, wN * 0.86, co * 1.1, c.text, c)
}
function veGiay(ctx: Ctx, w: number, h: number, a: C<'giay'>, b: C<'giay'>, u: number, c: Palette, co: number): void {
  // Máy in ở trên, tờ giấy dài ra từng dòng.
  const wG = Math.min(w * 0.72, h * 1.1)
  const x = (w - wG) / 2
  const yM = co * 1.2
  const hM = co * (h < co * 20 ? 1.3 : 2)
  const dau = co * (h < co * 20 ? 3.1 : 4)
  const hD = Math.min(co * 2.9, (h - yM - hM * 0.62 - dau - co * 0.9) / 4)
  const cd = Math.min(co, hD * 0.62)
  const dai = (n: number) => dau + n * hD + (n ? co * 0.4 : 0)
  const l = lan(dai(a.dong.length), dai(b.dong.length), u)
  const yG = yM + hM * 0.62
  ctx.save()
  ctx.beginPath()
  ctx.rect(0, yG, w, h)
  ctx.clip()
  veKhung(ctx, x + 6, yG - 14 + 5, wG, l + 14, 3, phaMau(ctx, c.surface, mauToi(ctx, c), 0.28), null)
  veKhung(ctx, x, yG - 20, wG, l + 20, 3, c.surface, c.ink, 2.2 * c.line)
  // Giấy mới ra tới đâu thì chữ hiện tới đó: các dòng nằm sát mép dưới, bị máy in che phần chưa ra.
  const troi = l - dai(b.dong.length)
  chu(ctx, CHU.bao, x + wG * 0.07, yG + troi + dau * 0.62, wG * 0.4, co * 1.5, c.text, c, 'left')
  b.dong.forEach((d, i) => {
    const y = yG + troi + dau + hD * (i + 0.5)
    if (d.dam) veKhung(ctx, x + wG * 0.03, y - hD * 0.44, wG * 0.94, hD * 0.88, 5, phaMau(ctx, c.surface, c.yellow, 0.6), null)
    chu(ctx, d.ten, x + wG * 0.07, y, wG * 0.44, cd * (d.dam ? 1.2 : 1.05), c.text, c, 'left')
    chu(ctx, d.so, x + wG * 0.93, y, wG * 0.42, cd * (d.dam ? 1.25 : 1.05), d.so.startsWith('-') ? mauChu(ctx, c.red, c) : c.text, c, 'right', true)
    ctx.strokeStyle = c.grid
    ctx.lineWidth = 1.2 * c.line
    ctx.setLineDash([4, 5])
    ctx.beginPath()
    ctx.moveTo(x + wG * 0.05, y + hD * 0.5)
    ctx.lineTo(x + wG * 0.95, y + hD * 0.5)
    ctx.stroke()
    ctx.setLineDash([])
  })
  ctx.restore()
  veHopXien(ctx, x - wG * 0.06, yM, wG * 1.12, hM, co * 0.9, phaMau(ctx, c.blue, c.surface, 0.2), c)
  veKhung(ctx, x - 6, yM + hM * 0.55, wG + 12, hM * 0.2, 4, mauToi(ctx, c), null)
  if (b.dau) {
    // Con dấu đóng xuống.
    const t = a.dau ? 1 : u
    const m = b.dau === 'con' ? c.green : c.red
    ctx.save()
    ctx.translate(x + wG * 0.76, yG + dau * 0.6)
    ctx.rotate(-0.07)
    const s = 1 + (1 - t) * 1.4
    ctx.scale(s, s)
    ctx.globalAlpha = t
    veKhung(ctx, -co * 3.2, -co * 0.9, co * 6.4, co * 1.8, 6, phaMau(ctx, c.surface, m, 0.22), m, 4 * c.line)
    chu(ctx, CHU[b.dau], 0, 1, co * 5.8, co * 1.1, mauChu(ctx, m, c), c)
    ctx.restore()
  } else if (b.dong.length > 0 && b.dong.length < 4) drawArrow(ctx, x - wG * 0.12, yG + l - co, x - wG * 0.02, yG + l - co, c.accent, 5 * c.line)
}
export function draw(ctx: Ctx, s: KeVaChoi<Canh>, _p: Params, view: View): void {
  nenPhang(ctx, view)
  const { palette: c } = view
  const { a, b, u } = haiCanh(s)
  const tren = chuaNut(view)
  const [w, h, co] = [view.width, view.height - tren, coTo(view)]
  ctx.save()
  ctx.translate(0, tren)
  if (b.kieu === 'tu') veTu(ctx, w, h, a as C<'tu'>, b, u, c, co)
  else if (b.kieu === 'bac') veBac(ctx, w, h, a as C<'bac'>, b, u, c, co)
  else veGiay(ctx, w, h, a as C<'giay'>, b, u, c, co)
  ctx.restore()
  veCongThuc(ctx, w, tren, b.ct, c, co * 0.95)
}
export const drawPhu = vePhuKe<Canh>
/** Bước "Tra theo bậc": kéo ngang trên cầu thang để đổi số khách. */
export const keo: KeoDef<KeVaChoi<Canh>> = {
  tim: (s, _p, d) => (canhNay(s).kieu === 'bac' && d.y > d.height * 0.25 ? 'doan' : null),
  toi: (_s, _p, _ten, d, dau) => ({ khach: Math.round((dau?.p.khach ?? 1) + ((d.x - (dau?.d.x ?? d.x)) / d.width) * 60) }),
}
