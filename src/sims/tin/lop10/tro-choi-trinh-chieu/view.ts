// Hình: ba thẻ lật trên sân khấu có bàn tay bấm, bốn trang chiếu nối bằng dây, người chơi nhảy từ trang này sang trang kia. Chỉ có hình học và màu.
import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { canhNay } from '../../../../engine/models/kichBan.ts'
import type { DiemVe, KeoDef, Palette, Params, View } from '../../../../engine/models/types.ts'
import { drawArrow, mauChu, phaMau } from '../../../../engine/views/drawing.ts'
import { chu, haiCanh, lan } from '../../../../engine/views/veChu.ts'
import { veDau, veDauDungSai } from '../../../../engine/views/veDoVat.ts'
import { vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import { giaySang } from '../../../../engine/views/veKhoiXien.ts'
import { chuaNut, coTo, nenPhang, veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, DAP, TEN_THE, TEN_TRANG, THU_TU, type Trang } from './model.ts'

type Ctx = CanvasRenderingContext2D
type C<K extends Canh['kieu']> = Extract<Canh, { kieu: K }>
type O = { x: number; y: number; w: number; h: number }
const MAU_TRANG = { hoi: 'blue', dung: 'green', sai: 'red', sau: 'yellow' } as const

/** Bàn tay chỉ, đầu ngón ở (x, y). */
function veTay(ctx: Ctx, x: number, y: number, r: number, c: Palette): void {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(-0.3)
  ctx.beginPath()
  ctx.moveTo(-r * 0.22, r * 0.2)
  ctx.quadraticCurveTo(0, -r * 0.15, r * 0.22, r * 0.2)
  ctx.lineTo(r * 0.22, r * 0.95)
  ctx.lineTo(r * 0.9, r * 1.15)
  ctx.quadraticCurveTo(r * 1.1, r * 1.3, r, r * 1.7)
  ctx.lineTo(r * 0.8, r * 2.3)
  ctx.lineTo(-r * 0.3, r * 2.3)
  ctx.lineTo(-r * 0.8, r * 1.5)
  ctx.quadraticCurveTo(-r * 0.75, r * 1.15, -r * 0.22, r * 1.45)
  ctx.closePath()
  ctx.fillStyle = c.surface
  ctx.fill()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.4 * c.line
  ctx.lineJoin = 'round'
  ctx.stroke()
  ctx.restore()
}
/** Khung thấp (điện thoại): tận dụng cả hàng trống bên trái nút mở hình thứ hai. */
const thap = (h: number, co: number): boolean => h < co * 20
const khungThe = (w: number, h: number, co: number, i: number): O => {
  const dau = thap(h, co) ? co * 0.6 : co * 3.4
  const wT = Math.min(w * 0.22, h * 0.42)
  const g = Math.min(w * 0.07, wT * 0.35)
  const hT = Math.min(h * (thap(h, co) ? 0.62 : 0.46), wT * 1.3)
  return { x: w / 2 + (i - 1.5) * wT + (i - 1) * g, y: dau + (h - dau - hT) * 0.32, w: wT, h: hT }
}
function veLat(ctx: Ctx, w: number, h: number, a: C<'trang'>, b: C<'trang'>, u: number, c: Palette, s: Palette, co: number, tren: number): void {
  // Biển câu hỏi.
  const wB = Math.min(w * 0.5, co * 14)
  const [xB, yB] = thap(h, co) ? [w * 0.04, -tren + 7] : [(w - wB) / 2, co * 0.4]
  veKhung(ctx, xB, yB, wB, co * 2.5, 10, phaMau(ctx, s.surface, s.yellow, 0.55), s.ink, 2.6 * c.line)
  chu(ctx, CHU.hoi, xB + wB / 2, yB + co * 1.3, wB * 0.9, co * 1.6, s.text, s)
  TEN_THE.forEach((t, i) => {
    const o = khungThe(w, h, co, i)
    // Lật quanh trục đứng: bề ngang co lại rồi nở ra, qua nửa đường thì đổi mặt.
    const g = b.lat.includes(i) ? (a.lat.includes(i) ? 1 : u) : 0
    const rong = Math.max(0.03, Math.abs(Math.cos(g * Math.PI)))
    const ngua = g > 0.5
    const nhac = Math.sin(g * Math.PI) * o.h * 0.08
    const [x, wT] = [o.x + (o.w * (1 - rong)) / 2, o.w * rong]
    veKhung(ctx, x + 5, o.y + 8, wT, o.h, 12, phaMau(ctx, s.ink, c.particle2, 0.2), null)
    const mau = ngua ? phaMau(ctx, s.surface, DAP[i].dung ? s.green : s.red, 0.35) : phaMau(ctx, s.surface, s.blue, 0.55)
    veKhung(ctx, x, o.y - nhac, wT, o.h, 12, mau, b.moi === i ? s.accent : s.ink, (b.moi === i ? 4.5 : 2.6) * c.line)
    if (!ngua) {
      veKhung(ctx, x + wT * 0.09, o.y - nhac + o.h * 0.07, wT * 0.82, o.h * 0.86, 9, null, phaMau(ctx, s.surface, s.blue, 0.2), 2.4 * c.line)
      chu(ctx, t, x + wT / 2, o.y - nhac + o.h / 2, wT * 0.8, o.h * 0.34 * Math.min(1, rong * 1.6), s.text, s)
    } else {
      chu(ctx, DAP[i].chu, x + wT / 2, o.y - nhac + o.h * 0.4, wT * 0.86, o.h * 0.3, s.text, s)
      if (rong > 0.6) veDauDungSai(ctx, x + wT / 2, o.y - nhac + o.h * 0.76, o.h * 0.1, DAP[i].dung, s)
      if (g < 1 && rong > 0.6) chu(ctx, t, x + wT * 0.12, o.y - nhac + o.h * 0.1, wT * 0.2, co, s.muted, s)
    }
  })
  // Hàng đợi hiệu ứng, hoặc sợi dây nối từng thẻ với nút của nó.
  const y = khungThe(w, h, co, 0)
  const yH = Math.min(h - co * 1.3, y.y + y.h + co * 2.6)
  const cao = co * 1.8
  if (b.trigger) {
    TEN_THE.forEach((t, i) => {
      const o = khungThe(w, h, co, i)
      const x = o.x + o.w / 2
      ctx.strokeStyle = c.yellow
      ctx.lineWidth = 3 * c.line
      ctx.setLineDash([5, 5])
      ctx.beginPath()
      ctx.moveTo(x, o.y + o.h + 2)
      ctx.lineTo(x, yH - cao / 2)
      ctx.stroke()
      ctx.setLineDash([])
      const nay = b.moi === i
      veKhung(ctx, x - o.w * 0.42, yH - cao / 2, o.w * 0.84, cao, cao / 2, phaMau(ctx, s.surface, s.yellow, nay ? 0.75 : 0.25), nay ? s.accent : s.ink, (nay ? 4 : 2.2) * c.line)
      chu(ctx, `Lật ${t}`, x, yH + 1, o.w * 0.72, co, s.text, s)
    })
  } else {
    const wO = Math.min(w * 0.17, co * 5.4)
    const xH = w / 2 - wO * 1.65
    const [ra, raA] = [b.lat.length, a.lat.length]
    const troi = lan(raA, ra, u)
    chu(ctx, CHU.hang, xH - co * 0.7, yH, w * 0.18, co, c.text, c, 'right')
    veKhung(ctx, xH, yH - cao * 0.72, wO * 3.3, cao * 1.44, 8, null, c.text, 2 * c.line)
    TEN_THE.forEach((t, i) => {
      if (i < Math.min(ra, raA) || (i < ra && u > 0.95)) return
      const di = i < ra ? u : 0
      ctx.globalAlpha = 1 - di
      const x = xH + wO * 0.07 + (i - Math.min(troi, i)) * wO * 1.07
      veKhung(ctx, x, yH - cao / 2 - di * co * 2, wO, cao, 7, phaMau(ctx, s.surface, s.yellow, i === ra ? 0.65 : 0.25), s.ink, 2.2 * c.line)
      chu(ctx, `Lật ${t}`, x + wO / 2, yH + 1 - di * co * 2, wO * 0.86, co, s.text, s)
      ctx.globalAlpha = 1
    })
  }
  if (b.tro !== null) {
    const o = khungThe(w, h, co, b.tro)
    const o0 = a.tro !== null ? khungThe(w, h, co, a.tro) : { ...o, x: w, y: h * 0.8 }
    const r = Math.min(co * 1.5, o.w * 0.22)
    veTay(ctx, lan(o0.x + o0.w * 0.66, o.x + o.w * 0.66, u), lan(o0.y + o0.h * 0.58, o.y + o.h * 0.58, u), r, s)
    if (b.dung !== null && u > 0.8) {
      // Nhãn khớp hay lệch, để khỏi lẫn với dấu đúng sai của đáp án.
      const [t, m] = b.dung ? [CHU.khop, s.green] : [CHU.lech, s.red]
      const wK = co * 4
      veKhung(ctx, o.x + o.w / 2 - wK / 2, o.y - co * 1.1, wK, co * 1.9, co, phaMau(ctx, s.surface, m, 0.45), s.ink, 2.4 * c.line)
      chu(ctx, t, o.x + o.w / 2, o.y - co * 0.12, wK * 0.84, co, s.text, s)
    }
  }
}
/** Tấm trang chiếu nhỏ: thanh tên trên đầu, nội dung ở dưới. */
function veTrangNho(ctx: Ctx, t: Trang, o: O, s: Palette, co: number, nay: boolean): void {
  veKhung(ctx, o.x + 5, o.y + 7, o.w, o.h, 9, phaMau(ctx, s.ink, s.surface, 0.12), null)
  veKhung(ctx, o.x, o.y, o.w, o.h, 9, s.surface, nay ? s.accent : s.ink, (nay ? 4.5 : 2.4) * s.line)
  const dau = Math.min(o.h * 0.34, co * 1.9)
  veKhung(ctx, o.x + 4, o.y + 4, o.w - 8, dau, 6, phaMau(ctx, s.surface, s[MAU_TRANG[t]], 0.55), null)
  chu(ctx, TEN_TRANG[t], o.x + o.w / 2, o.y + 4 + dau * 0.54, o.w * 0.88, co, s.text, s)
  const [x, y, r] = [o.x + o.w / 2, o.y + dau + (o.h - dau) * 0.54, (o.h - dau) * 0.27]
  if (t === 'dung' || t === 'sai') veDauDungSai(ctx, x, y, r, t === 'dung', s)
  else
    [0, 1, 2].forEach((i) => {
      const wN = o.w * 0.25
      veKhung(ctx, o.x + o.w * (0.08 + i * 0.295), y - r * 0.7, wN, r * 1.4, 5, phaMau(ctx, s.surface, s.blue, 0.35), s.ink, 1.6 * s.line)
      chu(ctx, t === 'hoi' ? DAP[i].chu : TEN_THE[i], o.x + o.w * (0.08 + i * 0.295) + wN / 2, y + 1, wN * 0.8, co * 0.9, s.text, s)
    })
}
const dau2 = (p: readonly [number, number], q: readonly [number, number], t: number, cong: number): readonly [number, number] => {
  const [mx, my] = [(p[0] + q[0]) / 2 - (q[1] - p[1]) * cong, (p[1] + q[1]) / 2 + (q[0] - p[0]) * cong]
  return [(1 - t) ** 2 * p[0] + 2 * t * (1 - t) * mx + t * t * q[0], (1 - t) ** 2 * p[1] + 2 * t * (1 - t) * my + t * t * q[1]]
}
function veDay(ctx: Ctx, p: readonly [number, number], q: readonly [number, number], cong: number, mau: string, net: number, dut = false): void {
  ctx.strokeStyle = mau
  ctx.lineWidth = net
  if (dut) ctx.setLineDash([6, 6])
  ctx.beginPath()
  ctx.moveTo(p[0], p[1])
  for (let k = 1; k <= 14; k++) ctx.lineTo(...dau2(p, q, (k / 14) * 0.94, cong))
  ctx.stroke()
  ctx.setLineDash([])
  drawArrow(ctx, ...dau2(p, q, 0.9, cong), q[0], q[1], mau, net)
}
function veSoDo(ctx: Ctx, w: number, h: number, a: C<'soDo'>, b: C<'soDo'>, u: number, c: Palette, s: Palette, co: number, tren: number): void {
  const [wT, hT] = [Math.min(w * 0.22, h * 0.46), Math.min(h * 0.33, w * 0.16)]
  const tam: Record<Trang, readonly [number, number]> = thap(h, co) ? { hoi: [w * 0.13, h * 0.42], dung: [w * 0.52, Math.max(h * 0.06, hT / 2 + co * 2 - tren)], sai: [w * 0.52, h * 0.8], sau: [w * 0.87, h * 0.42] } : { hoi: [w * 0.15, h * 0.5], dung: [w * 0.52, h * 0.24], sai: [w * 0.52, h * 0.78], sau: [w * 0.86, h * 0.24] }
  const o = (t: Trang): O => ({ x: tam[t][0] - wT / 2, y: tam[t][1] - hT / 2, w: wT, h: hT })
  const [H, D, S, N] = [o('hoi'), o('dung'), o('sai'), o('sau')]
  const day = (n: (typeof b.noi)[number]): readonly [readonly [number, number], readonly [number, number], number] =>
    n.den === 'dung' ? [[H.x + H.w * 0.72, H.y - 3], [D.x - 7, D.y + D.h * 0.5], 0.14] : n.den === 'sai' ? [[H.x + H.w + 3, H.y + H.h * 0.6], [S.x - 7, S.y + S.h * 0.3], -0.1] : n.den === 'sau' ? [[D.x + D.w + 3, D.y + D.h / 2], [N.x - 7, N.y + N.h / 2], 0] : [[S.x - 3, S.y + S.h * 0.75], [H.x + H.w * 0.5, H.y + H.h + 8], 0.22]
  b.noi.forEach((n, i) => {
    const [p, q, k] = day(n)
    const nay = i === b.dang
    const [nx, ny] = dau2(p, q, 0.48, k)
    veDay(ctx, p, q, k, nay ? c.yellow : c.muted, (nay ? 6 : 3) * c.line)
    const wN = Math.min(w * 0.2, co * (n.nhan.length * 0.6 + 1.2))
    const yN = n.den === 'sau' && !thap(h, co) ? ny - co * 1.5 : ny
    veKhung(ctx, nx - wN / 2, yN - co * 0.85, wN, co * 1.7, co * 0.85, phaMau(ctx, s.surface, s.yellow, nay ? 0.7 : 0.15), s.ink, 1.8 * c.line)
    chu(ctx, n.nhan, nx, yN + 1, wN * 0.86, co * 0.9, s.text, s)
  })
  for (const t of THU_TU) veTrangNho(ctx, t, o(t), s, co, b.o === t)
  if (b.ngo) {
    const x = S.x + S.w + co * 0.8
    const wN = Math.min(w * 0.96 - x, co * 9)
    ctx.globalAlpha = a.ngo ? 1 : u
    veKhung(ctx, x, S.y + S.h / 2 - co * 1.1, wN, co * 2.2, 8, phaMau(ctx, s.surface, s.red, 0.25), s.red, 3 * c.line)
    chu(ctx, CHU.ngo, x + wN / 2, S.y + S.h / 2 + 1, wN * 0.88, co * 1.05, mauChu(ctx, s.red, s), s)
    ctx.globalAlpha = 1
  }
  // Người chơi đi theo dây đang sáng.
  const r = Math.min(co * 1.25, hT * 0.3)
  const cho = (t: Trang): readonly [number, number] => [o(t).x + r * 0.3, o(t).y - r * 0.65]
  const [p, q] = [cho(a.o), cho(b.o)]
  const d = a.o !== b.o ? dau2(p, q, u, b.o === 'hoi' ? 0.2 : 0.1) : q
  veDau(ctx, d[0], d[1], r, b.ngo ? 'ngac' : b.o === 'dung' || b.o === 'sau' ? 'cuoi' : 'vui', s, 1)
}
function veHang(ctx: Ctx, w: number, h: number, a: C<'hang'>, b: C<'hang'>, u: number, c: Palette, s: Palette, co: number): void {
  const wT = w * 0.205
  const hT = Math.min(h * 0.42, wT * 0.82)
  const y = h * (thap(h, co) ? 0.26 : 0.36)
  const o = (t: Trang): O => ({ x: w * 0.03 + THU_TU.indexOf(t) * w * 0.245, y, w: wT, h: hT })
  // Dải băng nối các trang theo thứ tự trong tệp.
  veKhung(ctx, 0, y + hT * 0.3, w, hT * 0.4, 0, phaMau(ctx, s.ink, c.particle2, 0.35), null)
  THU_TU.forEach((t, i) => {
    const k = o(t)
    veTrangNho(ctx, t, k, s, co, b.o === t)
    ctx.beginPath()
    ctx.arc(k.x + co * 0.2, k.y + hT, co * 0.95, 0, Math.PI * 2)
    ctx.fillStyle = s.yellow
    ctx.fill()
    ctx.strokeStyle = s.ink
    ctx.lineWidth = 2 * c.line
    ctx.stroke()
    chu(ctx, String(i + 1), k.x + co * 0.2, k.y + hT + 1, co * 1.5, co, s.text, s)
  })
  // Đường của cú bấm vào vùng trống.
  const [H, D] = [o('hoi'), o('dung')]
  const yD = y + hT + co * (thap(h, co) ? 1.9 : 2.6)
  if (b.tro || b.dinh !== null) {
    const t = b.dinh === null ? 0 : a.dinh === null ? u : 1
    const [x1, x2] = [H.x + H.w * 0.6, D.x + D.w * 0.5]
    chu(ctx, CHU.vung, lan(x1, x2, 0.5), yD + co * 1.2, w * 0.3, co, c.text, c)
    ctx.strokeStyle = b.tat ? c.muted : c.red
    ctx.lineWidth = 5 * c.line
    ctx.setLineDash([9, 7])
    ctx.beginPath()
    ctx.moveTo(x1, H.y + hT + 4)
    ctx.lineTo(x1, yD)
    if (t > 0) {
      ctx.lineTo(b.tat ? lan(x1, x2, 0.42 * t) : lan(x1, x2, Math.min(1, t * 1.4)), yD)
      if (!b.tat && t > 0.7) ctx.lineTo(x2, lan(yD, D.y + hT + 14, (t - 0.7) / 0.3))
    }
    ctx.stroke()
    ctx.setLineDash([])
    if (!b.tat && t === 1) drawArrow(ctx, x2, D.y + hT + 22, x2, D.y + hT + 8, c.red, 5 * c.line)
    if (b.tat && t > 0.5) {
      // Rào chắn sọc.
      const x = lan(x1, x2, 0.48)
      veKhung(ctx, x - co * 0.5, yD - co * 1.5, co, co * 2.1, 4, s.surface, s.ink, 2 * c.line)
      for (let k = 0; k < 3; k++) veKhung(ctx, x - co * 0.42, yD - co * (1.35 - k * 0.72), co * 0.84, co * 0.34, 1, s.red, null)
    }
  }
  const r = Math.min(co * 1.6, hT * 0.36)
  const cho = (t: Trang): number => o(t).x + wT / 2
  const nhay = a.o !== b.o ? Math.sin(u * Math.PI) * h * 0.12 : 0
  veDau(ctx, lan(cho(a.o), cho(b.o), u), y - r * 1.15 - nhay, r, b.dinh === false ? 'cuoi' : 'vui', s, 1)
  if (b.tro) {
    const k = o(b.tro)
    veTay(ctx, lan(a.tro ? k.x + wT * 0.62 : w * 0.5, k.x + wT * 0.62, u), lan(a.tro ? k.y + hT * 0.86 : h, k.y + hT * 0.86, u), co * 1.2, s)
  }
}
export function draw(ctx: Ctx, s: KeVaChoi<Canh>, _p: Params, view: View): void {
  nenPhang(ctx, view)
  const { palette: c } = view
  const { a, b, u } = haiCanh(s)
  const tren = chuaNut(view)
  const [w, h, co] = [view.width, view.height - tren, coTo(view)]
  const sang = giaySang(ctx, c)
  ctx.save()
  ctx.translate(0, tren)
  if (b.kieu === 'trang') veLat(ctx, w, h, a as C<'trang'>, b, u, c, sang, co, tren)
  else if (b.kieu === 'soDo') veSoDo(ctx, w, h, a as C<'soDo'>, b, u, c, sang, co, tren)
  else veHang(ctx, w, h, a as C<'hang'>, b, u, c, sang, co)
  ctx.restore()
}
export const drawPhu = vePhuKe<Canh>
const theTai = (d: DiemVe & { palette?: Palette }): number =>
  TEN_THE.findIndex((_, i) => {
    const o = khungThe(d.width, d.height, d.height / 24, i)
    return d.x >= o.x && d.x <= o.x + o.w && d.y >= d.height * 0.2 && d.y <= d.height * 0.78
  })
/** Bước đầu: bấm thẳng vào thẻ để đổi thẻ người chơi chọn. */
export const keo: KeoDef<KeVaChoi<Canh>> = {
  tim: (s, _p, d) => (canhNay(s).kieu === 'trang' && theTai(d) >= 0 ? `the${theTai(d)}` : null),
  toi: (_s, p): Params => p,
  bam: (_s, p, ten): Params => ({ ...p, bam: Number(ten.slice(3)) }),
}
