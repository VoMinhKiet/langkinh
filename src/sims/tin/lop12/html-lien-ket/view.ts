import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { canhNay } from '../../../../engine/models/kichBan.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { mauChu } from '../../../../engine/views/drawing.ts'
import { veKeTrang } from '../../../../engine/views/veKeTrang.ts'
import { keoKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import { type NoiVat, type San, type Vat, veSan } from '../../../../engine/views/veSan.ts'
import { chuaNut, chuVua, coTo, nenPhang, PHONG_MA, veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU } from './model.ts'

const ANH = { 'anh/bong.png': 'bong' } as const
/** Cây thư mục: đường đi tới tệp đích được tô đậm. */
function cay(dich: number): San {
  const chon = (i: number): boolean => dich === i
  const V = (t: string, hinh: Vat['hinh'], x: number, y: number, chu: string, noi = false): Vat => ({ k: t, hinh, x, y, r: 0.085, nhan: chu, noi })
  const di = (a: string, b: string): NoiVat => ({ a, b, mui: true, dam: true, mau: 'red' })
  return {
    chua: true,
    vat: [
      V('goc', 'thuMuc', 0.5, 0.13, CHU.goc),
      V('i', 'tep', 0.18, 0.46, 'index.html', dich === 3),
      V('l', 'tep', 0.5, 0.46, 'lich.html', chon(0)),
      V('m', 'thuMuc', 0.82, 0.46, 'monhoc', chon(1)),
      V('c', 'tep', 0.82, 0.8, 'covua.html', chon(1)),
      V('n', 'quaCau', 0.18, 0.8, CHU.ngoai, chon(2)),
    ],
    noi: [{ a: 'goc', b: 'i' }, { a: 'goc', b: 'l' }, chon(1) ? di('goc', 'm') : { a: 'goc', b: 'm' }, chon(1) ? di('m', 'c') : { a: 'm', b: 'c' }, ...(chon(0) ? [di('i', 'l')] : []), ...(chon(2) ? [di('i', 'n')] : [])],
  }
}
export function draw(ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void {
  const cd = canhNay(s)
  const { width: w, height: h, palette: c } = view
  if (cd.cay) {
    nenPhang(ctx, view)
    const le = 8
    // Khung ngang thì trang bên trái, cây bên phải; khung đứng thì trang ở trên, cây ở dưới.
    const dung = w < h * 1.12
    const [wT, hT] = dung ? [0, chuaNut(view) + (h - chuaNut(view)) * 0.42] : [w * 0.5, 0]
    ctx.save()
    ctx.translate(wT, hT)
    ctx.beginPath()
    ctx.rect(0, 0, w - wT, h - hT)
    ctx.clip()
    veSan(ctx, { ...view, width: w - wT, height: h - hT, haiHinh: false }, { ...cay(cd.cay.dich), chua: !dung })
    ctx.restore()
    veKeTrang(ctx, view, cd, { khung: { x: le, y: chuaNut(view), w: dung ? w - 2 * le : wT - le, h: dung ? hT - chuaNut(view) - le : h - chuaNut(view) - le }, phong: 1 })
    return
  }
  if (cd.gui) {
    nenPhang(ctx, view)
    const co = coTo(view)
    const cao = co * 3
    veKeTrang(ctx, view, cd, { khung: { x: 8, y: chuaNut(view), w: w - 16, h: h - cao - chuaNut(view) - 12 } })
    veKhung(ctx, 8, h - cao - 4, w - 16, cao - 4, 8, c.yellow, c.ink, 2.4 * c.line)
    ctx.fillStyle = mauChu(ctx, c.ink, c)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    chuVua(ctx, CHU.may, w / 2, h - cao * 0.72 - 4, w - 40, co * 0.9, c.font, true)
    chuVua(ctx, cd.gui, w / 2, h - cao * 0.34 - 4, w - 40, co * 1.05, PHONG_MA, true)
    return
  }
  veKeTrang(ctx, view, cd, { anh: ANH })
}
export const drawPhu = vePhuKe<Canh>
export const keo = keoKe<Canh>(() => ({ vat: [] }))
