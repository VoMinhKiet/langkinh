// Vẽ chồng khối lệnh kéo thả: khối đang chạy có viền vàng và mũi tên. Khối chữ C ôm các khối nằm bên trong.
import type { HangKhoi, KhoiLenh, LoaiLenh } from '../models/khoiLenh.ts'
import type { Palette } from '../models/types.ts'
import { phaMau, rongChu, taoNho } from './drawing.ts'
import { CO_DOC, phongChu, veKhung, type Khung } from './veTin.ts'

type Ctx = CanvasRenderingContext2D
interface Manh {
  chu: string
  kieu: 'chu' | 'o' | 'dk'
}
const nho = new Map<string, Manh[]>()
/** Tách chữ trên khối thành chữ thường, ô bo tròn [..], ô điều kiện <..>. */
function tach(s: string): Manh[] {
  let kq = nho.get(s)
  if (!kq) {
    kq = [...s.matchAll(/\[([^\]]*)\]|<([^>]*)>|([^[<]+)/g)].map((m) => (m[1] !== undefined ? { chu: m[1], kieu: 'o' as const } : m[2] !== undefined ? { chu: m[2].replaceAll('≺', '<').replaceAll('≻', '>'), kieu: 'dk' as const } : { chu: m[3].trim(), kieu: 'chu' as const })).filter((m) => m.chu)
    nho.set(s, kq)
  }
  return kq
}
export const CHU_KHAC = 'nếu không thì'

const nhoCo = taoNho<number>()
export function veKhoiLenh(ctx: Ctx, k: Khung, hang: readonly HangKhoi[], dang: number, c: Palette, coLonNhat: number): void {
  if (k.w < 30 || k.h < 30 || hang.length === 0) return
  ctx.save()
  const mau: Record<LoaiLenh, string> = { 'su-kien': c.yellow, bien: c.accent, noi: c.particle2, di: c.blue, 'dieu-khien': c.yellow, hoi: c.sky, but: c.green }
  const caoHang = (h: HangKhoi) => (h.phan === 'duoi' ? 0.55 : h.phan === 'khac' ? 1.45 : 1.95)
  const tong = hang.reduce((t, h) => t + caoHang(h), 0)
  let co = Math.min(coLonNhat, Math.max(k.h / tong, CO_DOC))
  const rongManh = (m: Manh) => rongChu(ctx, m.chu) + (m.kieu === 'o' ? co * 0.95 : m.kieu === 'dk' ? co * 1.5 : 0)
  const rong = (h: KhoiLenh) => tach(h.chu).reduce((t, m) => t + rongManh(m) + co * 0.4, co * 0.8)
  const thut = () => co * 1.1
  const lon = () => {
    phongChu(ctx, c, co, true)
    return Math.max(...hang.map((h) => (h.phan === 'dau' ? rong(h.khoi) : 0) + h.cap * thut()))
  }
  co = nhoCo([k.w.toFixed(1), co.toFixed(2), c.font, ...hang.map((h) => `${h.cap}${h.phan}${h.khoi.chu}`)].join('|'), () => {
    while (co > 5 && lon() > k.w - co * 1.4) co *= 0.95
    return co
  })
  const rongChung = Math.min(k.w - co * 1.4, lon())
  const cao = tong * co
  const x0 = k.x + co * 1.2 + Math.max(0, (k.w - co * 1.4 - rongChung) / 2)
  let y = k.y + Math.max(0, (k.h - cao) / 2)
  if (cao > k.h + 1) {
    // Chồng khối cao hơn khung: cuộn cho khối đang chạy nằm giữa.
    const truoc = hang.slice(0, Math.max(0, hang.findIndex((h) => h.id === dang && h.phan === 'dau'))).reduce((t, h) => t + caoHang(h) * co, 0)
    ctx.beginPath()
    ctx.rect(k.x, k.y, k.w, k.h)
    ctx.clip()
    y -= Math.max(0, Math.min(cao - k.h, truoc + co - k.h / 2))
  }
  const cho: { h: HangKhoi; x: number; y: number; w: number; cao: number }[] = []
  for (const h of hang) {
    const x = x0 + h.cap * thut()
    const c1 = caoHang(h) * co
    cho.push({ h, x, y, w: h.khoi.than ? rongChung - h.cap * thut() : Math.max(rong(h.khoi), co * 7), cao: c1 })
    y += c1
  }
  const nen = (h: HangKhoi) => phaMau(ctx, c.surface, mau[h.khoi.loai], 0.62)
  // Sống lưng của khối chữ C vẽ trước, rồi tới từng hàng.
  for (const o of cho) {
    if (o.h.phan !== 'dau' || !o.h.khoi.than) continue
    const duoi = cho.find((v) => v.h.id === o.h.id && v.h.phan === 'duoi')!
    veKhung(ctx, o.x, o.y, thut() * 0.92, duoi.y + duoi.cao - o.y - 1, 5, nen(o.h), c.ink, 1.6 * c.line)
  }
  for (const o of cho) {
    const la = o.h.id === dang && o.h.phan === 'dau'
    veKhung(ctx, o.x, o.y + 1, o.w, o.cao - 2, Math.min(7, o.cao * 0.3), nen(o.h), c.ink, 1.6 * c.line)
    if (o.h.khoi.than) {
      // Xóa nét ngăn giữa hàng và sống lưng để khối chữ C liền một mảng.
      ctx.fillStyle = nen(o.h)
      const [tren, day] = [o.h.phan === 'dau' ? 5 : -2, o.h.phan === 'duoi' ? 5 : -2]
      ctx.fillRect(o.x + 1.4 * c.line, o.y + tren, thut() * 0.92 - 2.6 * c.line, o.cao - tren - day)
    }
    ctx.textBaseline = 'middle'
    ctx.textAlign = 'left'
    phongChu(ctx, c, co, true)
    if (o.h.phan === 'khac') {
      ctx.fillStyle = c.text
      ctx.fillText(CHU_KHAC, o.x + co * 0.6, o.y + o.cao / 2)
    }
    if (o.h.phan === 'dau') {
      let x = o.x + co * 0.6
      const ym = o.y + o.cao / 2
      for (const m of tach(o.h.khoi.chu)) {
        const w = rongManh(m)
        if (m.kieu !== 'chu') {
          const hO = o.cao * 0.7
          ctx.beginPath()
          if (m.kieu === 'o') ctx.roundRect(x, ym - hO / 2, w, hO, hO / 2)
          else {
            const n = co * 0.5
            ctx.moveTo(x + n, ym - hO / 2)
            ctx.lineTo(x + w - n, ym - hO / 2)
            ctx.lineTo(x + w, ym)
            ctx.lineTo(x + w - n, ym + hO / 2)
            ctx.lineTo(x + n, ym + hO / 2)
            ctx.lineTo(x, ym)
            ctx.closePath()
          }
          ctx.fillStyle = c.surface
          ctx.fill()
          ctx.lineWidth = 1.2 * c.line
          ctx.strokeStyle = c.ink
          ctx.stroke()
        }
        ctx.fillStyle = c.text
        ctx.fillText(m.chu, x + (m.kieu === 'o' ? co * 0.475 : m.kieu === 'dk' ? co * 0.75 : 0), ym + co * 0.04)
        x += w + co * 0.4
      }
    }
    if (la) {
      veKhung(ctx, o.x - 2, o.y - 1, o.w + 4, o.cao + 2, Math.min(9, o.cao * 0.35), null, c.red, 3.4 * c.line)
      ctx.fillStyle = c.red
      const m = co * 0.5
      ctx.beginPath()
      ctx.moveTo(o.x - m * 2.1, o.y + o.cao / 2 - m)
      ctx.lineTo(o.x - m * 0.6, o.y + o.cao / 2)
      ctx.lineTo(o.x - m * 2.1, o.y + o.cao / 2 + m)
      ctx.closePath()
      ctx.fill()
    }
  }
  ctx.restore()
}
