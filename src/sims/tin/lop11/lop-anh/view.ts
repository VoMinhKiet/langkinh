// Hình: chồng tấm kính dựng xiên, tấm trên cùng gần mắt nhất, và bức ảnh ghép nhìn thẳng ở bên phải. Chỉ có hình học và màu.
import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { canhNay } from '../../../../engine/models/kichBan.ts'
import type { KeoDef, Palette, Params, View } from '../../../../engine/models/types.ts'
import { drawArrow, phaMau } from '../../../../engine/views/drawing.ts'
import { mauSang, mauToi } from '../../../../engine/views/khoi3d.ts'
import { chu, haiCanh, lan } from '../../../../engine/views/veChu.ts'
import { veBanNho } from '../../../../engine/views/veDoVat.ts'
import { vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import { chuaNut, coTo, nenPhang, veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, DUOI, type Lop, TEN, TREN, tron } from './model.ts'

type Ctx = CanvasRenderingContext2D
type C<K extends Canh['kieu']> = Extract<Canh, { kieu: K }>
type O = { x: number; y: number; w: number; h: number }
/** Bộ màu một màu duy nhất, để tô bóng người trắng trên mặt nạ. */
const nhoBong = new WeakMap<Palette, Map<string, Palette>>()
function motMau(c: Palette, mau: string): Palette {
  let m = nhoBong.get(c)
  if (!m) nhoBong.set(c, (m = new Map()))
  let kq = m.get(mau)
  if (!kq) {
    kq = Object.fromEntries(Object.entries(c).map(([k, v]) => [k, typeof v === 'string' && k !== 'font' ? mau : v])) as unknown as Palette
    m.set(mau, kq)
  }
  return kq
}
const nguoi = (ctx: Ctx, w: number, h: number, c: Palette): void => veBanNho(ctx, w * 0.5, h * 0.97, h * 0.72, h * 0.38, c.red, 'cuoi', c, 1)
/** Bóng người phình ra một chút: vẽ lệch nhiều phía. */
function bongLem(ctx: Ctx, w: number, h: number, c: Palette, mau: string, d: number): void {
  const m = motMau(c, mau)
  for (let k = 0; k < 8; k++) {
    ctx.save()
    ctx.translate(Math.cos((k * Math.PI) / 4) * d, Math.sin((k * Math.PI) / 4) * d)
    nguoi(ctx, w, h, m)
    ctx.restore()
  }
}
function nui(ctx: Ctx, p: readonly number[], w: number, h: number, mau: string): void {
  ctx.beginPath()
  ctx.moveTo(p[0] * w, h)
  for (let i = 0; i < p.length; i += 2) ctx.lineTo(p[i] * w, p[i + 1] * h)
  ctx.lineTo(p[p.length - 2] * w, h)
  ctx.closePath()
  ctx.fillStyle = mau
  ctx.fill()
}
/** Nội dung một lớp, vẽ trong khung (0, 0, w, h). */
function veLop(ctx: Ctx, l: Lop, w: number, h: number, c: Palette): void {
  const to = (m: string, x: number, y: number, a: number, b: number) => { ctx.fillStyle = m; ctx.fillRect(x * w, y * h, a * w, b * h) }
  const tronN = (m: string, x: number, y: number, r: number) => { ctx.beginPath(); ctx.arc(x * w, y * h, r * h, 0, Math.PI * 2); ctx.fillStyle = m; ctx.fill() }
  if (l === 'ban') return nguoi(ctx, w, h, c)
  if (l === 'chu') return chu(ctx, CHU.chu, w / 2, h * 0.24, w * 0.94, h * 0.27, c.accent, c)
  if (l === 'lopHoc') {
    to(phaMau(ctx, c.surface, c.accent, 0.28), 0, 0, 1, 1)
    to(phaMau(ctx, c.yellow, c.ink, 0.25), 0, 0.82, 1, 0.18)
    veKhung(ctx, w * 0.05, h * 0.12, w * 0.9, h * 0.44, 3, phaMau(ctx, c.green, mauToi(ctx, c), 0.55), phaMau(ctx, c.yellow, c.ink, 0.4), 3 * c.line)
    chu(ctx, '2 + 3', w * 0.2, h * 0.26, w * 0.24, h * 0.12, mauSang(ctx, c), c)
    return
  }
  to(phaMau(ctx, c.sky, c.blue, l === 'canh2' ? 0.4 : 0.18), 0, 0, 1, 1)
  if (l === 'canh0') {
    tronN(c.yellow, 0.82, 0.2, 0.1)
    to(phaMau(ctx, c.blue, c.surface, 0.12), 0, 0.46, 1, 0.3)
    to(phaMau(ctx, c.surface, c.blue, 0.35), 0.08, 0.55, 0.22, 0.02)
    to(phaMau(ctx, c.surface, c.blue, 0.35), 0.66, 0.62, 0.26, 0.02)
    to(phaMau(ctx, c.surface, c.yellow, 0.6), 0, 0.74, 1, 0.26)
    // Thuyền buồm.
    const da = (m: string, p: readonly number[]) => { ctx.beginPath(); for (let i = 0; i < p.length; i += 2) ctx.lineTo(p[i] * w, p[i + 1] * h); ctx.closePath(); ctx.fillStyle = m; ctx.fill() }
    da(c.surface, [0.17, 0.26, 0.17, 0.46, 0.07, 0.46])
    da(phaMau(ctx, c.surface, c.red, 0.5), [0.185, 0.31, 0.185, 0.46, 0.25, 0.46])
    da(phaMau(ctx, c.yellow, c.ink, 0.4), [0.06, 0.48, 0.26, 0.48, 0.22, 0.55, 0.1, 0.55])
  } else if (l === 'canh1') {
    tronN(c.yellow, 0.2, 0.2, 0.09)
    nui(ctx, [0, 0.7, 0.3, 0.26, 0.62, 0.8], w, h, phaMau(ctx, c.accent, c.surface, 0.45))
    nui(ctx, [0.4, 0.8, 0.76, 0.2, 1, 0.6], w, h, phaMau(ctx, c.accent, c.surface, 0.25))
    to(phaMau(ctx, c.green, c.surface, 0.2), 0, 0.76, 1, 0.24)
  } else {
    ;[0.02, 0.2, 0.36, 0.6, 0.8].forEach((x, i) => {
      const y = [0.34, 0.18, 0.44, 0.24, 0.38][i]
      to(phaMau(ctx, c[(['particle2', 'blue', 'red', 'accent', 'blue'] as const)[i]], c.surface, 0.42), x, y, 0.17, 1 - y)
      for (let r = 0; r < 4; r++) for (const k of [0.03, 0.1]) to(phaMau(ctx, c.surface, c.yellow, 0.5), x + k, y + 0.06 + r * 0.13, 0.04, 0.06)
    })
    to(phaMau(ctx, c.grid, c.ink, 0.3), 0, 0.84, 1, 0.16)
  }
}
function banCo(ctx: Ctx, w: number, h: number, c: Palette): void {
  const o = h / 8
  ctx.fillStyle = c.surface
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = phaMau(ctx, c.surface, c.ink, 0.16)
  for (let i = 0; i * o < w; i++) for (let j = i % 2; j < 8; j += 2) ctx.fillRect(i * o, j * o, Math.min(o, w - i * o), o)
}
/** Tấm kính dựng xiên: (x, y) là góc trên bên trái, cạnh ngang chạy chếch xuống. */
function veTam(ctx: Ctx, o: O, nay: boolean, c: Palette, ve: () => void, kinh = true): void {
  ctx.save()
  ctx.transform(XIEN, NGHIENG, 0, 1, o.x, o.y)
  veKhung(ctx, 5, 5, o.w, o.h, 5, phaMau(ctx, c.surface, mauToi(ctx, c), 0.42), null)
  if (kinh) {
    ctx.globalAlpha *= 0.72
    veKhung(ctx, 0, 0, o.w, o.h, 5, phaMau(ctx, c.surface, c.sky, 0.5), null)
    ctx.globalAlpha /= 0.72
  }
  ctx.save()
  ctx.beginPath()
  ctx.rect(0, 0, o.w, o.h)
  ctx.clip()
  ve()
  ctx.restore()
  veKhung(ctx, 0, 0, o.w, o.h, 5, null, nay ? c.accent : c.ink, (nay ? 5 : 2.6) * c.line)
  ctx.restore()
}
const XIEN = 0.56
const NGHIENG = 0.2
/** Chỗ các tấm kính và ảnh ghép. `n`: số tấm tối đa. */
function boCuc(w: number, h: number, co: number, n: number): { tam: (i: number) => O; ghep: O } {
  const wG = Math.min(w * 0.37, (h - co * 3.8) * 1.28)
  const hG = wG * 0.74
  const wC = w * 0.97 - wG - co * 2.8
  const hT = Math.min(h * 0.6, wC * 0.62)
  const wT = hT * 1.3
  const buoc = Math.min((wC - wT * XIEN - 8) / Math.max(1, n - 1), wT * 0.62)
  const cao = hT + wT * NGHIENG
  const tong = wT * XIEN + buoc * (n - 1)
  const x0 = w * 0.02 + Math.max(0, (wC - tong) / 2)
  return { tam: (i) => ({ x: x0 + i * buoc, y: Math.max(co * 0.4, (h - cao - co * 2.4) / 2) , w: wT, h: hT }), ghep: { x: w * 0.97 - wG, y: Math.max((h - hG) / 2 + co * 0.6, co * 3), w: wG, h: hG } }
}
function nhan(ctx: Ctx, s: string, x: number, y: number, co: number, nay: boolean, c: Palette, rong: number): void {
  const wN = Math.min(rong, co * (s.length * 0.6 + 1.3))
  veKhung(ctx, x - wN / 2, y - co * 0.85, wN, co * 1.7, co * 0.85, phaMau(ctx, c.surface, c.yellow, nay ? 0.75 : 0.25), c.ink, 2 * c.line)
  chu(ctx, s, x, y + 1, wN * 0.86, co, c.text, c)
}
/** Khung ảnh nhìn thẳng, có mũi tên từ chồng kính sang. */
function veGhep(ctx: Ctx, g: O, co: number, c: Palette, ve: () => void): void {
  drawArrow(ctx, g.x - co * 2.3, g.y + g.h / 2, g.x - co * 0.5, g.y + g.h / 2, c.accent, 6 * c.line)
  veKhung(ctx, g.x - 6 + 5, g.y - 6 + 7, g.w + 12, g.h + 12, 6, phaMau(ctx, c.surface, mauToi(ctx, c), 0.42), null)
  veKhung(ctx, g.x - 6, g.y - 6, g.w + 12, g.h + 12, 6, c.surface, c.ink, 2.8 * c.line)
  ctx.save()
  ctx.beginPath()
  ctx.rect(g.x, g.y, g.w, g.h)
  ctx.clip()
  ctx.translate(g.x, g.y)
  ve()
  ctx.restore()
  nhan(ctx, CHU.ghep, g.x + g.w / 2, g.y - co * 1.6, co, false, c, g.w)
}
const chan = (o: O): readonly [number, number] => [o.x + (o.w * XIEN) / 2, o.y + o.h + (o.w * NGHIENG) / 2]
function veChong(ctx: Ctx, w: number, h: number, a: C<'lop'>, b: C<'lop'>, u: number, c: Palette, co: number): void {
  const k = boCuc(w, h, co, 3)
  const moi = b.chong.length > a.chong.length
  b.chong.forEach((l, i) => {
    const t = moi && i === b.chong.length - 1 ? u : 1
    const o = k.tam(i)
    ctx.globalAlpha = t
    veTam(ctx, { ...o, x: o.x + (1 - t) * w * 0.12 }, i === b.moi, c, () => veLop(ctx, l, o.w, o.h, c))
    ctx.globalAlpha = 1
  })
  b.chong.forEach((l, i) => {
    const [x, y] = chan(k.tam(i))
    ctx.globalAlpha = moi && i === b.chong.length - 1 ? u : 1
    nhan(ctx, TEN[l], x, y + co * (i % 2 === 1 ? 2.75 : 1.1), co * 0.95, i === b.moi, c, w * 0.3)
    ctx.globalAlpha = 1
  })
  veGhep(ctx, k.ghep, co, c, () => {
    banCo(ctx, k.ghep.w, k.ghep.h, c)
    b.chong.forEach((l, i) => {
      ctx.globalAlpha = moi && i === b.chong.length - 1 ? u : 1
      veLop(ctx, l, k.ghep.w, k.ghep.h, c)
      ctx.globalAlpha = 1
    })
  })
}
function veMat(ctx: Ctx, w: number, h: number, a: C<'mat'>, b: C<'mat'>, u: number, c: Palette, co: number): void {
  const hD = b.hien === 2 ? co * 4 : 0
  const k = boCuc(w, h - hD, co, 3)
  const m = lan(a.m, b.m, u)
  const xam = phaMau(ctx, mauToi(ctx, c), mauSang(ctx, c), m)
  const [o0, o1, o2] = [k.tam(0), k.tam(1), k.tam(2)]
  veTam(ctx, o0, false, c, () => veLop(ctx, 'canh0', o0.w, o0.h, c))
  veTam(ctx, o1, false, c, () => veLop(ctx, 'ban', o1.w, o1.h, c))
  veTam(ctx, o2, true, c, () => { ctx.fillStyle = xam; ctx.fillRect(0, 0, o2.w, o2.h) }, false)
  ;[TEN.canh0, TEN.ban, CHU.mat].forEach((t, i) => !(b.hien === 2 && h < co * 20) && nhan(ctx, t, chan(k.tam(i))[0], chan(k.tam(i))[1] + co * (i === 1 ? 2.75 : 1.1), co * 0.95, i === 2, c, w * 0.3))
  veGhep(ctx, k.ghep, co, c, () => {
    veLop(ctx, 'canh0', k.ghep.w, k.ghep.h, c)
    // Vẽ người nguyên khối rồi mới làm mờ, để các bộ phận không lộ qua nhau.
    if (m <= 0.01) return
    ctx.globalAlpha = m
    veLop(ctx, 'ban', k.ghep.w, k.ghep.h, c)
    ctx.globalAlpha = 1
  })
  if (b.hien === 2) {
    // Ba ô điểm ảnh phóng to và phép trộn.
    ctx.globalAlpha = a.hien === 2 ? 1 : u
    const y = h - hD + co * 0.4
    const o = co * 3
    const sang = (v: number) => phaMau(ctx, mauToi(ctx, c), mauSang(ctx, c), v / 255)
    const v = tron(TREN, DUOI, b.m)
    const xs = [w * 0.04, w * 0.04 + o * 1.35, w * 0.96 - o]
    ;[TREN, DUOI, v].forEach((s, i) => {
      veKhung(ctx, xs[i], y, o, o, 6, sang(s), c.ink, (i === 2 ? 4 : 2.4) * c.line)
      chu(ctx, String(s), xs[i] + o / 2, y + o / 2, o * 0.8, co * 1.1, s > 135 ? mauToi(ctx, c) : mauSang(ctx, c), c)
    })
    const [x1, x2] = [xs[1] + o + co * 0.8, xs[2] - co * 0.8]
    veKhung(ctx, x1, y + o * 0.16, x2 - x1, o * 0.68, 8, c.surface, c.ink, 2 * c.line)
    chu(ctx, b.tinh, (x1 + x2) / 2, y + o / 2 + 1, (x2 - x1) * 0.92, co * 1.25, c.text, c, 'center', true)
    ctx.globalAlpha = 1
  }
}
function vePhong(ctx: Ctx, w: number, h: number, a: C<'phong'>, b: C<'phong'>, u: number, c: Palette, co: number): void {
  const k = boCuc(w, h, co, 3)
  const v = (n: number) => (b.muc < n ? 0 : a.muc >= n ? 1 : u)
  const [o0, o1, o2] = [k.tam(0), k.tam(1), k.tam(2)]
  const tuong = phaMau(ctx, c.surface, c.accent, 0.28)
  /** Lớp ảnh người sau khi qua mặt nạ. */
  const daCat = (W: number, H: number, mo: number, tham: number) => {
    if (mo < 1) {
      ctx.globalAlpha = (1 - mo) * tham
      veLop(ctx, 'lopHoc', W, H, c)
      ctx.globalAlpha = tham
    }
    if (b.lem && mo > 0) bongLem(ctx, W, H, c, tuong, H * 0.035)
    veLop(ctx, 'ban', W, H, c)
  }
  if (v(3) > 0) {
    ctx.globalAlpha = v(3)
    veTam(ctx, o0, b.muc === 3, c, () => veLop(ctx, b.canh, o0.w, o0.h, c))
    ctx.globalAlpha = 1
  }
  veTam(ctx, o1, b.muc === 0 || b.muc === 2, c, () => {
    if (v(2) > 0) banCo(ctx, o1.w, o1.h, c)
    daCat(o1.w, o1.h, v(2), 1)
  })
  if (v(1) > 0) {
    ctx.globalAlpha = v(1)
    veTam(ctx, { ...o2, x: o2.x + (1 - v(1)) * w * 0.1 }, b.muc === 1, c, () => {
      ctx.fillStyle = mauToi(ctx, c)
      ctx.fillRect(0, 0, o2.w, o2.h)
      const sang = mauSang(ctx, c)
      if (b.lem) bongLem(ctx, o2.w, o2.h, c, sang, o2.h * 0.035)
      nguoi(ctx, o2.w, o2.h, motMau(c, sang))
    }, false)
    ctx.globalAlpha = 1
  }
  const ten = [v(3) > 0 ? TEN[b.canh] : '', TEN.ban, v(1) > 0 ? CHU.mat : '']
  ten.forEach((t, i) => t && nhan(ctx, t, chan(k.tam(i))[0], chan(k.tam(i))[1] + co * (i === 1 ? 2.75 : 1.1), co * 0.95, [3, b.muc === 2 ? 2 : 0, 1][i] === b.muc, c, w * 0.3))
  veGhep(ctx, k.ghep, co, c, () => {
    const [W, H] = [k.ghep.w, k.ghep.h]
    banCo(ctx, W, H, c)
    if (v(3) > 0) {
      ctx.globalAlpha = v(3)
      veLop(ctx, b.canh, W, H, c)
      ctx.globalAlpha = 1
    }
    daCat(W, H, v(2), 1)
  })
  if (b.muc === 4 && b.lem) {
    const [x, y] = [k.ghep.x + k.ghep.w * 0.5 + k.ghep.h * 0.27, k.ghep.y + k.ghep.h * 0.44]
    ctx.globalAlpha = u
    drawArrow(ctx, x + co * 1.8, k.ghep.y + k.ghep.h + co * 0.9, x, y, c.red, 5 * c.line)
    nhan(ctx, CHU.vien, Math.min(w - co * 3.6, x + co * 1.8), Math.min(h - co, k.ghep.y + k.ghep.h + co * 1.8), co, true, c, w * 0.3)
    ctx.globalAlpha = 1
  }
}
export function draw(ctx: Ctx, s: KeVaChoi<Canh>, _p: Params, view: View): void {
  nenPhang(ctx, view)
  const { palette: c } = view
  const { a, b, u } = haiCanh(s)
  const tren = chuaNut(view)
  const [w, h, co] = [view.width, view.height - tren, coTo(view)]
  ctx.save()
  ctx.translate(0, tren)
  if (b.kieu === 'lop') veChong(ctx, w, h, a as C<'lop'>, b, u, c, co)
  else if (b.kieu === 'mat') veMat(ctx, w, h, a as C<'mat'>, b, u, c, co)
  else vePhong(ctx, w, h, a as C<'phong'>, b, u, c, co)
  ctx.restore()
}
export const drawPhu = vePhuKe<Canh>
/** Bước mặt nạ: kéo ngang để đổi độ trắng. */
export const keo: KeoDef<KeVaChoi<Canh>> = {
  tim: (s, _p, d) => (canhNay(s).kieu === 'mat' && d.y > d.height * 0.12 ? 'matNa' : null),
  toi: (_s, p, _ten, d, dau): Params => (dau ? { ...p, trang: dau.p.trang + ((d.x - dau.d.x) / d.width) * 160 } : p),
}
