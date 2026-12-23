// Vẽ tờ giấy và văn bản đã định dạng: căn lề, giãn dòng, dấu đầu dòng, tô nổi một đoạn chữ.
import type { DoanVan } from '../models/vanBan.ts'
import type { Palette } from '../models/types.ts'
import { mauChu, phaMau, rongChu, taoNho } from './drawing.ts'
import { veKhung, type Khung } from './veTin.ts'

type Ctx = CanvasRenderingContext2D
interface TuDat {
  chu: string
  x: number
  y: number
  w: number
  /** Vị trí kí tự đầu trong đoạn. */
  tu: number
  doan: number
  co: number
}
const phong = (d: DoanVan, co: number, c: Palette) => `${d.nghieng ? 'italic ' : ''}${d.dam ? 'bold ' : ''}${co}px ${c.font}`

/** Xếp chữ vào khung, trả về từng từ kèm chỗ đứng và chiều cao đã dùng. */
export function xepVanBan(ctx: Ctx, k: Khung, ds: readonly DoanVan[], co: number, c: Palette): { tu: TuDat[]; cao: number } {
  const kq: TuDat[] = []
  let y = k.y
  ds.forEach((d, iD) => {
    const cd = co * (d.co ?? 1)
    ctx.font = phong(d, cd, c)
    const cach = rongChu(ctx, ' ')
    const thut = (d.thut ?? 0) * co
    const rong = k.w - thut
    const tu: { chu: string; w: number; tu: number }[] = []
    let vt = 0
    for (const t of d.chu.split(' ')) {
      if (t) tu.push({ chu: t, w: rongChu(ctx, t), tu: vt })
      vt += t.length + 1
    }
    const dong: (typeof tu)[] = [[]]
    let dai = 0
    for (const t of tu) {
      const nay = dong[dong.length - 1]
      if (nay.length && dai + cach + t.w > rong) {
        dong.push([t])
        dai = t.w
      } else {
        dai += (nay.length ? cach : 0) + t.w
        nay.push(t)
      }
    }
    const cao = cd * 1.3 * (d.gian ?? 1)
    dong.forEach((ds1, i) => {
      const dai1 = ds1.reduce((a, t) => a + t.w, 0) + cach * (ds1.length - 1)
      const du = Math.max(0, rong - dai1)
      const deu = d.can === 'deu' && i < dong.length - 1 && ds1.length > 1
      let x = k.x + thut + (d.can === 'phai' ? du : d.can === 'giua' ? du / 2 : 0)
      for (const t of ds1) {
        kq.push({ ...t, x, y: y + cao / 2, doan: iD, co: cd })
        x += t.w + cach + (deu ? du / (ds1.length - 1) : 0)
      }
      y += cao
    })
    y += co * (d.sau ?? 0.35)
  })
  return { tu: kq, cao: y - k.y }
}
const nhoCo = taoNho<number>()
/** Vẽ văn bản; cỡ chữ tự nhỏ lại nếu không vừa khung. Trả về chiều cao đã dùng. */
export function veVanBan(ctx: Ctx, k: Khung, ds: readonly DoanVan[], coLon: number, c: Palette): number {
  if (k.w < 10 || k.h < 10) return 0
  const co = nhoCo([k.w.toFixed(1), k.h.toFixed(1), coLon, c.font, JSON.stringify(ds)].join('|'), () => {
    let co = coLon
    while (xepVanBan(ctx, k, ds, co, c).cao > k.h && co > 4) co *= 0.95
    return co
  })
  const x = xepVanBan(ctx, k, ds, co, c)
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  for (const t of x.tu) {
    const d = ds[t.doan]
    ctx.font = phong(d, t.co, c)
    const to = d.to?.find(([a, b]) => t.tu < b && t.tu + t.chu.length > a)
    if (to) {
      // Chỉ tô đúng phần chữ nằm trong khoảng.
      const [a, b] = [Math.max(0, to[0] - t.tu), Math.min(t.chu.length, to[1] - t.tu)]
      const x1 = t.x + rongChu(ctx, t.chu.slice(0, a))
      const w = rongChu(ctx, t.chu.slice(a, b))
      ctx.fillStyle = phaMau(ctx, c.surface, c[to[2]], 0.6)
      ctx.fillRect(x1 - 2, t.y - t.co * 0.62, w + 4, t.co * 1.24)
    }
    ctx.fillStyle = d.mau ? mauChu(ctx, c[d.mau], c) : c.text
    ctx.fillText(t.chu, t.x, t.y)
    if (d.dau && t.tu === 0) ctx.fillText(d.dau, t.x - co * (0.55 + 0.5 * d.dau.length), t.y)
  }
  return x.cao
}
/** Tờ giấy trắng có bóng nhẹ. */
export function veGiay(ctx: Ctx, k: Khung, c: Palette): void {
  if (k.w < 4 || k.h < 4) return
  ctx.fillStyle = phaMau(ctx, c.surface, c.ink, 0.22)
  ctx.fillRect(k.x + 4, k.y + 4, k.w, k.h)
  veKhung(ctx, k.x, k.y, k.w, k.h, 2, c.surface, c.ink, 1.8 * c.line)
}
