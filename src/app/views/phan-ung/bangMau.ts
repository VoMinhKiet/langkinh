// View: bảng màu hóa chất đọc từ CSS (src/styles/hoachat.css), giữ dạng số để pha màu dần từ chất này sang chất khác.
import { mauRgb } from '../../../engine/views/drawing.ts'
import { TEN_MAU, type Mau } from '../../models/phan-ung/mau.ts'

export type Rgb = readonly [number, number, number]
export const DO_DUNG = ['lua-vang', 'lua-tim', 'lua-do', 'lua-luc', 'lua-sang', 'lua-xanh', 'lua-long', 'kinh', 'ban', 'ban-dam', 'tuong', 'thep'] as const
export type MauVe = Mau | (typeof DO_DUNG)[number]
let bang: Record<string, Rgb> | null = null
/** Giao diện lúc đọc màu; đổi giao diện thì đọc lại. */
let cua: string | undefined

export function mauHoaChat(ctx: CanvasRenderingContext2D): Record<MauVe, Rgb> {
  const theme = document.documentElement.dataset.theme
  if (!bang || theme !== cua) {
    cua = theme
    const css = getComputedStyle(document.documentElement)
    bang = Object.fromEntries([...Object.keys(TEN_MAU), ...DO_DUNG].map((m) => [m, mauRgb(ctx, css.getPropertyValue(`--hc-${m}`).trim())]))
  }
  return bang as Record<MauVe, Rgb>
}
export const rgb = (c: Rgb, a = 1): string => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`
export const pha = (a: Rgb, b: Rgb, k: number): Rgb => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]
export const TRANG: Rgb = [255, 255, 255]
export const DEN: Rgb = [30, 26, 60]
