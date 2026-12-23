// Vài hàm ngắn dùng chung cho hình vẽ riêng của từng bài: nội suy, chữ vừa khung, lấy hai cảnh đang chuyển.
import type { KeVaChoi } from '../models/keVaChoi.ts'
import { canhNay } from '../models/kichBan.ts'
import { buocCu, vaoBuoc } from '../models/tungDong.ts'
import type { LoiKe, Palette } from '../models/types.ts'
import { chuVua, PHONG_MA } from './veTin.ts'

type Ctx = CanvasRenderingContext2D
export const lan = (a: number, b: number, u: number): number => a + (b - a) * u
/** Chữ đậm một dòng, tự thu nhỏ cho vừa bề rộng. `ma`: dùng phông chữ máy. */
export function chu(ctx: Ctx, s: string, x: number, y: number, rong: number, co: number, mau: string, c: Palette, can: CanvasTextAlign = 'center', ma = false): void {
  ctx.fillStyle = mau
  ctx.textAlign = can
  ctx.textBaseline = 'middle'
  chuVua(ctx, s, x, y, rong, co, ma ? PHONG_MA : c.font, true)
}
/** Cảnh trước, cảnh đang mở và phần đã chuyển xong (0 tới 1). */
export const haiCanh = <C extends LoiKe>(s: KeVaChoi<C>): { a: C; b: C; u: number } => ({ a: s.canh[buocCu(s)], b: canhNay(s), u: vaoBuoc(s) })
