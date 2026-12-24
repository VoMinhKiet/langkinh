import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { KeoDef, Params, View } from '../../../../engine/models/types.ts'
import { drawArrow } from '../../../../engine/views/drawing.ts'
import { keoKe, veKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { chuVua } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, CON, doiCho, KHACH, KHUNG, LOAI, TEN_NHOM, THU_HOC, TOI_DA, VACH } from './model.ts'

const O = { x: 0.1, y: 0.13, w: 0.87, h: 0.76 }
const toa = (v: number, [a, b]: readonly [number, number]) => (v - a) / (b - a)
const CHO_TAM = ['red', 'blue', 'green', 'particle2'] as const
/** Phép đổi tỉ lệ sang pixel của lần vẽ gần nhất, để kéo đúng chỗ. */
const choVe = new WeakMap<object, (x: number, y: number) => readonly [number, number]>()

function truc(ngang: string, doc: string, vachX: readonly (readonly [number, number])[], vachY: readonly (readonly [number, number])[], khoa?: object): NonNullable<San['rieng']> {
  return (ctx, p, _s, c, co) => {
    if (khoa) choVe.set(khoa, p)
    const [x0, y0] = p(O.x, O.y)
    const [x1, y1] = p(O.x + O.w, O.y + O.h)
    const cc = Math.min(co * 0.85, x0 * 0.62)
    ctx.fillStyle = c.surface
    ctx.fillRect(x0, y0, x1 - x0, y1 - y0)
    ctx.strokeStyle = c.grid
    ctx.lineWidth = c.line
    ctx.fillStyle = c.muted
    ctx.textBaseline = 'middle'
    ctx.beginPath()
    for (const [t, v] of vachX) {
      const x = x0 + t * (x1 - x0)
      ctx.moveTo(x, y0)
      ctx.lineTo(x, y1)
      ctx.textAlign = 'center'
      chuVua(ctx, String(v), x, y1 + cc * 0.75, 60, cc, c.font, true)
    }
    for (const [t, v] of vachY) {
      const y = y1 - t * (y1 - y0)
      ctx.moveTo(x0, y)
      ctx.lineTo(x1, y)
      ctx.textAlign = 'right'
      chuVua(ctx, String(v), x0 - cc * 0.3, y, x0, cc, c.font, true)
    }
    ctx.stroke()
    drawArrow(ctx, x0, y1, x1 + 4, y1, c.ink, 2.2 * c.line)
    drawArrow(ctx, x0, y1, x0, y0 - 4, c.ink, 2.2 * c.line)
    ctx.fillStyle = c.text
    ctx.textAlign = 'right'
    chuVua(ctx, ngang, x1, y1 + cc * 0.75, x1 - x0, cc * 1.1, c.font, true)
    ctx.textAlign = 'left'
    chuVua(ctx, doc, x0 + cc * 0.4, y0 - cc * 0.75, x1 - x0, cc * 1.1, c.font, true)
  }
}
const vach = (ds: readonly number[], k: readonly [number, number]) => ds.map((v) => [toa(v, k), v] as const)

const san = (s: object) => (cd: Canh): San => {
  if (cd.loai === 'con') {
    const x = (t: number) => O.x + toa(t, KHUNG.tai) * O.w
    const y = (n: number) => O.y + O.h - toa(n, KHUNG.nang) * O.h
    const vat: Vat[] = CON.map(([t, n, l], i) => ({ k: `c${i}`, hinh: l ? 'tho' : 'meo', x: x(t), y: y(n), r: 0.062, noi: cd.gan?.includes(i) }))
    if (cd.moi) vat.push(cd.moi.kq === undefined ? { k: 'moi', hinh: 'tron', x: x(cd.moi.tai), y: y(cd.moi.nang), r: 0.06, chu: '?', mau: 'accent' } : { k: 'moi', hinh: cd.moi.kq ? 'tho' : 'meo', x: x(cd.moi.tai), y: y(cd.moi.nang), r: 0.085, nhan: `${LOAI[cd.moi.kq]}?` })
    return { vang: true, vat, noi: (cd.gan ?? []).map((i) => ({ a: 'moi', b: `c${i}`, dam: true, mau: 'red' as const })), rieng: truc(CHU.taiTruc, CHU.nangTruc, vach(VACH.tai, KHUNG.tai), vach(VACH.nang, KHUNG.nang), s) }
  }
  if (cd.loai === 'nhom') {
    const x = (v: number) => O.x + (v / TOI_DA[0]) * O.w
    const y = (v: number) => O.y + O.h - (v / TOI_DA[1]) * O.h
    const vat: Vat[] = KHACH.map(([a, b], i) => {
      const n = cd.nhom?.[i] ?? -1
      return { k: `k${i}`, hinh: 'tron', x: x(a), y: y(b), r: 0.042, chu: n < 0 ? '' : TEN_NHOM[n], mau: n < 0 ? 'grid' : CHO_TAM[n] }
    })
    cd.tam?.forEach(([a, b], i) => vat.push({ k: `t${i}`, hinh: 'sao', x: x(a), y: y(b), r: 0.07, nhan: cd.nhom ? undefined : `tâm ${TEN_NHOM[i]}`, nhanTren: b < TOI_DA[1] / 2 }))
    return { vang: true, vat, noi: cd.tam ? KHACH.flatMap((_, i) => (cd.nhom && cd.nhom[i] >= 0 ? [{ a: `t${cd.nhom[i]}`, b: `k${i}`, mau: CHO_TAM[cd.nhom[i]] }] : [])) : [], rieng: truc(CHU.muaTruc, CHU.tienTruc, vach(VACH.mua, [0, TOI_DA[0]]), vach(VACH.tien, [0, TOI_DA[1]])) }
  }
  // Lọc thư: thư đã học nằm ở hai giỏ, thư đang đọc ở giữa.
  const n = cd.hoc ?? 0
  const vat: Vat[] = [
    { k: 'rac', hinh: 'thungRac', x: 0.2, y: 0.76, r: 0.12, nhan: CHU.thungRac, noi: cd.doc?.kq === 'rac' },
    { k: 'hop', hinh: 'hopChat', x: 0.8, y: 0.76, r: 0.12, nhan: CHU.hopThu, noi: cd.doc?.kq === 'thuong' },
  ]
  THU_HOC.forEach((t, i) => {
    const thu = THU_HOC.slice(0, i).filter((q) => q.rac === t.rac).length
    if (i < n) vat.push({ k: `m${i}`, hinh: 'thu', x: t.rac ? 0.2 : 0.8, y: 0.52, dx: (thu - 1) * 0.13, r: 0.055 })
    else if (i === n && cd.doc) vat.push({ k: `m${i}`, hinh: 'thu', x: 0.5, y: 0.55, r: 0.1 })
  })
  if (n === THU_HOC.length) vat.push({ k: 'moi', hinh: 'thu', x: cd.doc?.kq === 'rac' ? 0.37 : cd.doc?.kq === 'thuong' ? 0.63 : 0.5, y: cd.doc?.kq ? 0.76 : 0.55, r: 0.1, nhan: cd.doc?.nhan })
  const chu: NonNullable<San['chu']>[number][] = []
  if (cd.doc) chu.push({ chu: cd.doc.chu, x: 0.5, y: 0.27, w: 0.44, co: 1.1, dam: true, nen: 'surface' })
  if (cd.doc?.nhan) chu.push({ chu: cd.doc.nhan, x: 0.5, y: 0.78, w: 0.28, dam: true, nen: cd.doc.nhan === CHU.nhanRac ? 'red' : 'green' })
  if (cd.doc?.diem) cd.doc.diem.forEach((d, i) => chu.push({ chu: `${d} điểm`, x: i ? 0.8 : 0.2, y: 0.3, w: 0.25, co: 1.1, dam: true, nen: i ? 'green' : 'red' }))
  return { vat, chu }
}
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san(s))
export const drawPhu = vePhuKe<Canh>
const goc = keoKe<Canh>(san({}))
export const keo: KeoDef<KeVaChoi<Canh>> = {
  ...goc,
  tim: (s, p, d) => {
    if (s.the) return goc.tim(s, p, d)
    const [q, moi] = [choVe.get(s), s.canh[s.i].moi]
    if (!q || !moi) return null
    const [x, y] = q(O.x + toa(moi.tai, KHUNG.tai) * O.w, O.y + O.h - toa(moi.nang, KHUNG.nang) * O.h)
    return Math.hypot(d.x - x, d.y - y) < Math.max(24, d.height * 0.08) ? 'moi' : null
  },
  toi: (s, p, ten, d) => {
    const q = choVe.get(s)
    if (ten !== 'moi' || !q) return p
    const [x0, y0] = q(O.x, O.y)
    const [x1, y1] = q(O.x + O.w, O.y + O.h)
    return doiCho(p, (d.x - x0) / (x1 - x0), (d.y - y0) / (y1 - y0))
  },
}
