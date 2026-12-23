import { canhTruoc, type BaiPython } from '../../../../engine/models/python/baiPython.ts'
import { vaoBuoc } from '../../../../engine/models/tungDong.ts'
import type { Palette, Params, View } from '../../../../engine/models/types.ts'
import { veDaiSo } from '../../../../engine/views/veCanhPython.ts'
import { veMaPython, vePython } from '../../../../engine/views/vePython.ts'
import { chuVua, type Khung, veKhung } from '../../../../engine/views/veTin.ts'
import { BUOC, daiSo, oVuong } from './model.ts'

export function draw(ctx: CanvasRenderingContext2D, s: BaiPython, p: Params, view: View): void {
  const c = view.palette
  vePython(ctx, s, view, {
    ngang: p.buoc === BUOC.range ? 0.35 : 0.55,
    canh: {
      phan: p.buoc === BUOC.while ? 0.36 : 0.3,
      ve: (k, co) => (p.buoc === BUOC.while ? veOVuong(ctx, k, s, p.gh, c, co) : veDaiSo(ctx, k, { ...daiSo(s, p), tuSo: daiSo(canhTruoc(s), p).dang, u: vaoBuoc(s) }, c, co)),
    },
  })
}
/** Các hình vuông k × k chấm đứng cạnh nhau: thấy ngay vì sao gọi là "bình phương". */
function veOVuong(ctx: CanvasRenderingContext2D, k: Khung, s: BaiPython, gh: number, c: Palette, co: number): void {
  const { da, thu, duoc } = oVuong(s)
  const max = Math.ceil(Math.sqrt(gh))
  const tong = (max * (max + 1)) / 2 + max * 0.8
  const o = Math.min(k.w / tong, (k.h - co * 1.3) / max)
  let x = k.x + (k.w - o * tong) / 2
  for (const n of [...da, ...(thu ? [thu] : [])]) {
    const dang = n === thu
    const sai = dang && !duoc
    const y = k.y + k.h - n * o - 2
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      ctx.fillStyle = sai ? c.muted : dang ? c.yellow : c.green
      ctx.beginPath()
      ctx.arc(x + (j + 0.5) * o, y + (i + 0.5) * o, o * 0.38, 0, Math.PI * 2)
      ctx.fill()
    }
    if (dang) veKhung(ctx, x - 1, y - 1, n * o + 2, n * o + 2, 3, null, sai ? c.muted : c.red, 2.4 * c.line)
    ctx.fillStyle = c.text
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    chuVua(ctx, String(n * n), x + (n * o) / 2, y - co * 0.65, Math.max(n * o, co * 1.4), co, c.font, true)
    x += (n + 0.8) * o
  }
}
export const drawPhu = (ctx: CanvasRenderingContext2D, s: BaiPython, _p: Params, view: View): void => veMaPython(ctx, s, view)
