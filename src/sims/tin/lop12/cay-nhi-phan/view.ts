import type { BaiPython } from '../../../../engine/models/python/baiPython.ts'
import type { KeoDef, Params, View } from '../../../../engine/models/types.ts'
import { nutDuoi, veChuGiai, veDoThi } from '../../../../engine/views/veCauTruc.ts'
import { veMaPython, vePython } from '../../../../engine/views/vePython.ts'
import { BUOC, canhCay, chonNut, chuGiai, dayMang } from './model.ts'
import { veDayO } from '../../../../engine/views/veTin.ts'

export function draw(ctx: CanvasRenderingContext2D, s: BaiPython, p: Params, view: View): void {
  const c = view.palette
  vePython(ctx, s, view, {
    boNho: false, phanManHinh: p.buoc === BUOC.chen ? 0 : p.buoc === BUOC.chaCon && view.height > 330 ? 0.27 : 0.21,
    canh: {
      phan: 0.6,
      ve: (k, co) => {
        const hG = co * 1.5
        const day = dayMang(s, p)
        // Hai hình cạnh nhau thì khung thấp: mảng lên hàng nhãn tên hình, nhường chỗ cho cây.
        const tren = view.haiHinh === true
        const o = day ? (tren ? Math.min((k.w * 0.76) / day.muc.length, co * 2.2) : Math.min((k.w * 0.9) / day.muc.length, co * 2.3, k.h * 0.2)) : 0
        const hM = day && !tren ? o * 1.45 : 0
        veDoThi(ctx, { x: k.x, y: k.y + hM, w: k.w, h: k.h - hG - hM }, { ...canhCay(s, p), nho: s.vet }, c, co)
        // Ô mảng dẹt mà chữ vẫn to: hàng nhãn chỉ cao chừng ba dòng chữ.
        const caoO = tren ? Math.min(o, k.y * 0.5) : o
        if (day) veDayO(ctx, day.muc, tren ? k.x + k.w - o * day.muc.length : k.x + (k.w - o * day.muc.length) / 2, tren ? 5 : k.y, o, c, { cao: caoO, co: tren ? Math.min(caoO * 0.68, o * 0.6) : undefined, to: new Map(day.dang >= 0 ? [[day.dang, c.yellow]] : []) })
        veChuGiai(ctx, { x: k.x, y: k.y + k.h - hG, w: k.w, h: hG }, chuGiai(p), c, co)
      },
    },
  })
}
export const drawPhu = (ctx: CanvasRenderingContext2D, s: BaiPython, _p: Params, view: View): void => veMaPython(ctx, s, view)
export const keo: KeoDef<BaiPython> = {
  tim: (s, p, d) => {
    const k = nutDuoi(s.vet, d)
    return k !== null && chonNut(p, k) ? k : null
  },
  toi: (_s, p) => p,
  bam: (_s, p, k) => chonNut(p, k) ?? p,
}
