// Hình của các sân viết chữ: chương trình Python đang chạy, trang web đang viết.
import { type BaiPython, buocDang, dongDang } from '../models/python/baiPython.ts'
import type { TrangTuDo } from '../models/trangTuDo.ts'
import type { Params, View } from '../models/types.ts'
import { phaMau } from './drawing.ts'
import { veKeTrang } from './veKeTrang.ts'
import { veMaPython, vePython } from './vePython.ts'
import { chuVua, nenPhang, PHONG_MA, veKhung } from './veTin.ts'

export function veSanPython(ctx: CanvasRenderingContext2D, s: BaiPython, _p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  if (w < 560) {
    // Khung hẹp: chỉ hiện dòng đang chạy ở trên, vì cả chương trình đã nằm trong khung soạn ngay dưới.
    vePython(ctx, s, view, {
      canh: {
        phan: 0.17,
        ve(k, co) {
          const loi = buocDang(s).loai === 'loi'
          veKhung(ctx, k.x, k.y, k.w, k.h, 8, phaMau(ctx, c.surface, loi ? c.red : c.yellow, 0.4), c.ink, 2 * c.line)
          ctx.fillStyle = c.text
          ctx.textAlign = 'left'
          ctx.textBaseline = 'middle'
          const d = dongDang(s)
          chuVua(ctx, d > 0 ? `${d}  ${s.dong[d - 1].trim()}` : '...', k.x + co, k.y + k.h / 2, k.w - co * 2, co * 1.1, PHONG_MA, true)
        },
      },
    })
    return
  }
  const trai = Math.round(w * 0.46)
  const mieng = (x: number, rong: number, ve: (v: View) => void) => {
    ctx.save()
    ctx.beginPath()
    ctx.rect(x, 0, rong, h)
    ctx.clip()
    ctx.translate(x, 0)
    ve({ ...view, width: rong })
    ctx.restore()
  }
  mieng(0, trai, (v) => veMaPython(ctx, s, v))
  mieng(trai, w - trai, (v) => vePython(ctx, s, v))
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.moveTo(trai, 0)
  ctx.lineTo(trai, h)
  ctx.stroke()
}

export function veSanWeb(ctx: CanvasRenderingContext2D, s: TrangTuDo, _p: Params, view: View): void {
  nenPhang(ctx, view)
  veKeTrang(ctx, view, s, { khung: { x: 10, y: 10, w: view.width - 20, h: view.height - 20 } })
}
