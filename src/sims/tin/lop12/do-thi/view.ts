import type { BaiPython } from '../../../../engine/models/python/baiPython.ts'
import type { KeoDef, Params, View } from '../../../../engine/models/types.ts'
import { veLuoiO } from '../../../../engine/views/veCanhThuatToan.ts'
import { nutDuoi, veChuGiai, veDoThi } from '../../../../engine/views/veCauTruc.ts'
import { veMaPython, vePython } from '../../../../engine/views/vePython.ts'
import { chuVua, veDayO } from '../../../../engine/views/veTin.ts'
import { bangLuu, BUOC, canhDoThi, chonNut, CHU, chuGiai, dayDuoi } from './model.ts'

export function draw(ctx: CanvasRenderingContext2D, s: BaiPython, p: Params, view: View): void {
  const c = view.palette
  const coIn = p.buoc !== BUOC.luu
  vePython(ctx, s, view, {
    boNho: false, phanManHinh: !coIn ? 0 : p.buoc === BUOC.khaiNiem && view.height > 330 ? 0.3 : 0.2,
    canh: {
      phan: 0.6,
      ve: (k, co) => {
        const h = { ...canhDoThi(s, p), nho: s.vet }
        if (!coIn) {
          const b = bangLuu(s, p)
          // Hai hình cạnh nhau thì tên bảng lên hàng nhãn tên hình, nhường chỗ cho bảng.
          const hT = view.haiHinh ? 0 : co * 1.6
          veDoThi(ctx, { x: k.x, y: k.y + Math.max(0, k.h - k.w * 0.62) * 0.25, w: k.w * 0.48, h: Math.min(k.h, k.w * 0.62) }, h, c, co)
          ctx.fillStyle = c.text
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          chuVua(ctx, b.ten, k.x + k.w * 0.75, view.haiHinh ? k.y * 0.5 : k.y + hT / 2, k.w * 0.48, co * 1.1, c.font, true)
          veLuoiO(ctx, { x: k.x + k.w * 0.52, y: k.y + hT, w: k.w * 0.48, h: k.h - hT }, { hang: b.hang, vua: b.vua }, c, co)
          return
        }
        const hG = co * 1.5
        const day = dayDuoi(s, p)
        // Khung thấp thì dãy nằm trên hàng nhãn tên hình, nhường chỗ cho bản đồ.
        const tren = view.haiHinh === true
        const o = day ? Math.min(co * 2.2, tren ? k.y - 14 : k.h * 0.14, (k.w * 0.4) / 6) : 0
        const hM = day && !tren ? o + co * 0.6 : 0
        veDoThi(ctx, { x: k.x, y: k.y, w: k.w, h: k.h - hG - hM }, h, c, co, co * 1.6)
        veChuGiai(ctx, { x: k.x, y: k.y + k.h - hG - hM, w: k.w, h: hG }, chuGiai(p), c, co)
        if (day) {
          const y = tren ? 8 : k.y + k.h - o
          const x = tren ? k.x + k.w - o * 6 : k.x + k.w * 0.44
          ctx.fillStyle = c.text
          ctx.textAlign = 'right'
          ctx.textBaseline = 'middle'
          chuVua(ctx, day.ten, x - co * 0.7, y + o / 2, tren ? k.w * 0.34 : k.w * 0.42, co, c.font, true)
          if (day.muc.length) veDayO(ctx, day.muc, x, y, o, c, { anChiSo: true })
          else {
            ctx.fillStyle = c.muted
            ctx.textAlign = 'left'
            chuVua(ctx, CHU.rong, x, y + o / 2, o * 5, co, c.font, true)
          }
        }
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
