// Vẽ sơ đồ khối; khối đang chạy được tô vàng, đường vừa đi được tô đậm.
import type { Canh4, KhoiSoDo, SoDoKhoi } from '../models/soDoKhoi.ts'
import type { Palette } from '../models/types.ts'
import { phaMau, rongChu, taoNho } from './drawing.ts'
import { CO_DOC, ngatDong, phongChu, veKhung, type Khung } from './veTin.ts'

type Ctx = CanvasRenderingContext2D

function duongKhoi(ctx: Ctx, loai: KhoiSoDo['loai'], x: number, y: number, w: number, h: number): void {
  ctx.beginPath()
  if (loai === 'dau') ctx.roundRect(x - w / 2, y - h / 2, w, h, h / 2)
  else if (loai === 'viec') ctx.rect(x - w / 2, y - h / 2, w, h)
  else if (loai === 'vao') {
    const n = Math.min(h * 0.4, w * 0.15)
    ctx.moveTo(x - w / 2 + n, y - h / 2)
    ctx.lineTo(x + w / 2, y - h / 2)
    ctx.lineTo(x + w / 2 - n, y + h / 2)
    ctx.lineTo(x - w / 2, y + h / 2)
    ctx.closePath()
  } else {
    ctx.moveTo(x, y - h / 2)
    ctx.lineTo(x + w / 2, y)
    ctx.lineTo(x, y + h / 2)
    ctx.lineTo(x - w / 2, y)
    ctx.closePath()
  }
}

/** Khung ảo của sơ đồ: khung thật quá thấp để đọc chữ thì sơ đồ được vẽ lớn hơn khung rồi cuộn theo khối đang chạy. */
const nhoKhung = new WeakMap<SoDoKhoi, { khoa: string; w: number; h: number }>()
const oSoDo = (w: number, h: number, s: SoDoKhoi) => {
  const ox = Math.min(w / s.cot, (h / s.hang) * 4.2)
  return { ox, oy: Math.min(h / s.hang, ox * 1.1) }
}
const cKhoi = (b: KhoiSoDo, ox: number, oy: number) => ({ w: ox * (b.w ?? 0.86), h: oy * (b.loai === 'hoi' ? 0.74 : b.loai === 'dau' ? 0.5 : 0.62) })
const choChu = (b: KhoiSoDo, ox: number, oy: number) => {
  const { w, h } = cKhoi(b, ox, oy)
  return b.loai === 'hoi' ? { w: w * 0.66, h: h * 0.62 } : { w: w - (b.loai === 'vao' ? h * 0.7 : h * 0.3), h: h * 0.94 }
}
/** Nhánh đi thẳng từ đáy khối trên xuống đỉnh khối dưới. */
const diThang = (n: SoDoKhoi['noi'][number]) => (n.ra ?? 'd') === 'd' && (n.vao ?? 't') === 't' && !n.qua?.length
/** Chữ cỡ `co` có nằm gọn trong mọi khối, và nhãn Đúng, Sai trên nhánh thẳng đứng có đủ chỗ giữa hai khối không. */
function vuaChu(ctx: Ctx, s: SoDoKhoi, ox: number, oy: number, co: number, c: Palette): boolean {
  phongChu(ctx, c, co, true)
  const duNhan = s.noi.every((n) => {
    if (!n.chu || !diThang(n)) return true
    const [a, b] = [n.a, n.b].map((k) => s.khoi.find((v) => v.k === k))
    return !a || !b || (b.y - a.y) * oy - (cKhoi(a, ox, oy).h + cKhoi(b, ox, oy).h) / 2 >= co * 1.35
  })
  return duNhan && s.khoi.every((b) => {
    const t = choChu(b, ox, oy)
    const d = ngatDong(ctx, b.chu, t.w)
    return d.length * co * 1.2 <= t.h && d.every((x) => rongChu(ctx, x) <= t.w * 1.02)
  })
}
function khungAo(ctx: Ctx, k: Khung, s: SoDoKhoi, c: Palette): { w: number; h: number } {
  const khoa = [k.w, k.h].map(Math.round).join()
  const cu = nhoKhung.get(s)
  if (cu?.khoa === khoa) return cu
  let [w, h] = [k.w, k.h]
  for (let i = 0; i < 40; i++) {
    const { ox, oy } = oSoDo(w, h, s)
    if (vuaChu(ctx, s, ox, oy, CO_DOC, c)) break
    // Kéo cao trước; bề ngang chỉ nới khi kéo cao thôi chưa đủ.
    h *= 1.06
    if (h > k.h * 2.6) w *= 1.04
  }
  const kq = { khoa, w, h }
  nhoKhung.set(s, kq)
  return kq
}

const nhoCo = taoNho<number>()
export function veSoDoKhoi(ctx: Ctx, k: Khung, s: SoDoKhoi, dang: string, truoc: string, c: Palette, coLonNhat: number): void {
  if (k.w < 40 || k.h < 40) return
  ctx.save()
  const ao = khungAo(ctx, k, s, c)
  if (ao.w > k.w + 1 || ao.h > k.h + 1) {
    const { ox, oy } = oSoDo(ao.w, ao.h, s)
    const b = s.khoi.find((v) => v.k === dang) ?? s.khoi[0]
    const [bx, by] = [(ao.w - ox * s.cot) / 2 + (b.x + 0.5) * ox, (ao.h - oy * s.hang) / 2 + (b.y + 0.5) * oy]
    const cuon = (tam: number, khung: number, tong: number) => Math.max(0, Math.min(tong - khung, tam - khung / 2))
    ctx.beginPath()
    ctx.rect(k.x, k.y, k.w, k.h)
    ctx.clip()
    k = { x: k.x - cuon(bx, k.w, ao.w), y: k.y - cuon(by, k.h, ao.h), w: ao.w, h: ao.h }
  }
  const { ox, oy } = oSoDo(k.w, k.h, s)
  const x0 = k.x + (k.w - ox * s.cot) / 2
  const y0 = k.y + (k.h - oy * s.hang) / 2
  const tam = (x: number, y: number): [number, number] => [x0 + (x + 0.5) * ox, y0 + (y + 0.5) * oy]
  const co_ = (b: KhoiSoDo) => cKhoi(b, ox, oy)
  const trong = (b: KhoiSoDo) => choChu(b, ox, oy)
  // Một cỡ chữ chung cho cả sơ đồ, nhỏ dần tới khi khối nào cũng chứa đủ chữ.
  const co = nhoCo([ox.toFixed(1), oy.toFixed(1), coLonNhat, c.font, s.khoi.map((b) => b.chu).join('\t')].join('|'), () => {
    let co = coLonNhat
    while (co > 5 && !vuaChu(ctx, s, ox, oy, co, c)) co *= 0.95
    return co
  })
  const net = Math.max(1.6, co * 0.11) * c.line
  const mep = (b: KhoiSoDo, m: Canh4): [number, number] => {
    const [x, y] = tam(b.x, b.y)
    const { w, h } = co_(b)
    return m === 'd' ? [x, y + h / 2] : m === 't' ? [x, y - h / 2] : m === 'p' ? [x + w / 2 - (b.loai === 'vao' ? h * 0.2 : 0), y] : [x - w / 2 + (b.loai === 'vao' ? h * 0.2 : 0), y]
  }
  /** Đầu mũi tên chạm khối `b`. Khối dưới lệch sang bên một chút thì mũi tên vẫn đi thẳng đứng. */
  const cham = (a: KhoiSoDo, b: KhoiSoDo, n: SoDoKhoi['noi'][number]): [number, number] => {
    const [q, xa] = [mep(b, n.vao ?? 't'), tam(a.x, a.y)[0]]
    return diThang(n) && Math.abs(q[0] - xa) < co_(b).w * 0.42 ? [xa, q[1]] : q
  }
  for (const n of s.noi) {
    const [a, b] = [s.khoi.find((v) => v.k === n.a), s.khoi.find((v) => v.k === n.b)]
    if (!a || !b) continue
    const di = n.a === truoc && n.b === dang
    const diem = [mep(a, n.ra ?? 'd'), ...(n.qua ?? []).map(([x, y]) => tam(x, y)), cham(a, b, n)]
    ctx.strokeStyle = di ? c.accent : c.ink
    ctx.fillStyle = ctx.strokeStyle
    ctx.lineWidth = net * (di ? 2.2 : 1)
    ctx.lineJoin = 'round'
    const [p, q] = diem.slice(-2)
    const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1
    const [ux, uy] = [(q[0] - p[0]) / d, (q[1] - p[1]) / d]
    const m = co * (di ? 0.75 : 0.6)
    ctx.beginPath()
    diem.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : i === diem.length - 1 ? ctx.lineTo(x - ux * m * 0.8, y - uy * m * 0.8) : ctx.lineTo(x, y)))
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(q[0], q[1])
    ctx.lineTo(q[0] - ux * m - uy * m * 0.55, q[1] - uy * m + ux * m * 0.55)
    ctx.lineTo(q[0] - ux * m + uy * m * 0.55, q[1] - uy * m - ux * m * 0.55)
    ctx.closePath()
    ctx.fill()
  }
  const MAU = { dau: c.green, vao: c.blue, viec: c.surface, hoi: c.particle2 }
  for (const b of s.khoi) {
    const [x, y] = tam(b.x, b.y)
    const { w, h } = co_(b)
    const la = b.k === dang
    ctx.fillStyle = la ? phaMau(ctx, c.surface, c.yellow, 0.75) : phaMau(ctx, c.surface, MAU[b.loai], b.loai === 'viec' ? 0 : 0.3)
    ctx.strokeStyle = la ? c.accent : c.ink
    ctx.lineWidth = net * (la ? 2 : 1)
    duongKhoi(ctx, b.loai, x, y, w, h)
    ctx.fill()
    ctx.stroke()
    phongChu(ctx, c, co, true)
    ctx.fillStyle = c.text
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const d = ngatDong(ctx, b.chu, trong(b).w)
    d.forEach((t, i) => ctx.fillText(t, x, y + (i - (d.length - 1) / 2) * co * 1.2 + co * 0.04))
  }
  // Nhãn Đúng, Sai vẽ sau cùng để không khối nào che mất.
  for (const n of s.noi) {
    const a = s.khoi.find((v) => v.k === n.a)
    const b = s.khoi.find((v) => v.k === n.b)
    if (!n.chu || !a || !b) continue
    const r = mep(a, n.ra ?? 'd')
    const t = n.qua?.length ? tam(...n.qua[0]) : cham(a, b, n)
    phongChu(ctx, c, co, true)
    ctx.textBaseline = 'middle'
    const ngang = Math.abs(t[0] - r[0]) > Math.abs(t[1] - r[1])
    ctx.textAlign = ngang ? (t[0] > r[0] ? 'left' : 'right') : 'left'
    const [x, y] = ngang ? [r[0] + Math.sign(t[0] - r[0]) * co * 0.25, r[1] - co * 0.7] : [r[0] + co * 0.5 + (t[0] - r[0]) * 0.5, r[1] + (t[1] - r[1]) * 0.46]
    ctx.lineJoin = 'round'
    ctx.lineWidth = co * 0.3
    ctx.strokeStyle = c.surface
    ctx.strokeText(n.chu, x, y)
    ctx.fillStyle = c.text
    ctx.fillText(n.chu, x, y)
  }
  ctx.restore()
}
/** Nền trắng bo góc cho sơ đồ ở hình thứ hai. */
export function nenSoDo(ctx: Ctx, k: Khung, c: Palette): Khung {
  veKhung(ctx, k.x, k.y, k.w, k.h, 10, c.surface, c.ink, 2 * c.line)
  return { x: k.x + 6, y: k.y + 4, w: k.w - 12, h: k.h - 8 }
}
