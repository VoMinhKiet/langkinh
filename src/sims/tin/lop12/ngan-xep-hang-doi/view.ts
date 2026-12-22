import { chuyenDay } from '../../../../engine/models/cauTruc.ts'
import type { BaiPython } from '../../../../engine/models/python/baiPython.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { veDayXet, veHangDoi, veNganXep } from '../../../../engine/views/veCauTruc.ts'
import { veMaPython, vePython } from '../../../../engine/views/vePython.ts'
import type { Khung } from '../../../../engine/views/veTin.ts'
import { CHU, dayDoc, laHangDoi, tenDay, toiDa } from './model.ts'

export function draw(ctx: CanvasRenderingContext2D, s: BaiPython, p: Params, view: View): void {
  const c = view.palette
  vePython(ctx, s, view, {
    boNho: false, phanManHinh: 0.2,
    canh: {
      phan: 0.6,
      ve: (k, co) => {
        const doc = dayDoc(s, p)
        // Khung thấp (điện thoại, máy chiếu) thì đặt dãy bên trái, khung cao thì đặt dãy ở trên.
        const thap = k.h < co * 13
        const [wD, hD] = !doc ? [0, 0] : thap ? [k.w * 0.4, 0] : [0, Math.min(k.h * 0.36, co * 4.6)]
        if (doc) veDayXet(ctx, thap ? { ...k, w: wD * 0.94, y: k.y + k.h * 0.2, h: k.h * 0.8 } : { ...k, h: hD - 4 }, doc, c, co)
        const kD: Khung = { ...k, x: k.x + wD, w: k.w - wD, y: k.y + hD, h: k.h - hD }
        const day = { ...chuyenDay(s, tenDay(p)), toiDa: toiDa(p) }
        if (laHangDoi(p)) veHangDoi(ctx, kD, { ...day, ...CHU }, c, co)
        else veNganXep(ctx, kD, { ...day, ...CHU }, c, co)
      },
    },
  })
}
export const drawPhu = (ctx: CanvasRenderingContext2D, s: BaiPython, _p: Params, view: View): void => veMaPython(ctx, s, view)
