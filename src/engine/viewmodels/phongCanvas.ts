// Đặt phông cho canvas: gom mọi cỡ chữ về một lưới thưa để trình duyệt không phải dựng phông cho từng cỡ lẻ.
import { phongTrenLuoi } from '../models/coPhong.ts'

const daDoi = new Map<string, string>()
function doi(phong: string): string {
  let kq = daDoi.get(phong)
  if (kq === undefined) {
    if (daDoi.size > 3000) daDoi.clear()
    daDoi.set(phong, (kq = phongTrenLuoi(phong)))
  }
  return kq
}

/** Từ đây mọi lần đặt `ctx.font` trên ctx này đều rơi vào lưới, nên code vẽ cứ đặt cỡ chữ tùy ý. */
export function ganLuoiPhong(ctx: CanvasRenderingContext2D): void {
  const goc = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(ctx), 'font')
  if (!goc?.get || !goc.set) return
  const { get, set } = goc
  Object.defineProperty(ctx, 'font', { configurable: true, get: () => get.call(ctx), set: (p: string) => set.call(ctx, doi(p)) })
}
