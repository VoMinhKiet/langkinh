import { readThemeColor } from '../../../engine/viewmodels/readThemeColor.ts'

/** Ba kênh đỏ, lục, lam. */
export type Rgb = readonly [number, number, number]
/** Bảng màu của hình đồ thị, đọc từ các biến --dt-* trong styles/dothi.css. */
export interface MauVe {
  nen: string
  chu: string
  so: string
  truc: string
  luoi: string
  luoiPhu: string
  nhan: string
  /** Màu của đồ thị thứ nhất, thứ hai, thứ ba. */
  duong: readonly string[]
  /** Màu mặt cong ở chỗ thấp nhất và cao nhất. */
  mat: readonly { day: Rgb; dinh: Rgb }[]
  sang: Rgb
}
export function docMauVe(el: Element): MauVe {
  const m = (ten: string) => readThemeColor('dt-' + ten, el)
  const rgb = (ten: string): Rgb => {
    const n = parseInt(m(ten).slice(1), 16)
    return [n >> 16, (n >> 8) & 255, n & 255]
  }
  return {
    nen: m('nen'), chu: m('chu'), so: m('so'), truc: m('truc'), luoi: m('luoi'), luoiPhu: m('luoi-phu'), nhan: m('nhan'),
    duong: [m('1'), m('2'), m('3')],
    mat: [{ day: rgb('day'), dinh: rgb('dinh') }, { day: rgb('day2'), dinh: rgb('dinh2') }],
    sang: rgb('chu'),
  }
}
export const phongChu = (px: number, dam = 600): string => `${dam} ${px}px 'Segoe UI', system-ui, Roboto, sans-serif`
/** Chữ có viền màu nền, để đọc được khi nằm đè lên đường kẻ. */
export function chuVien(ctx: CanvasRenderingContext2D, s: string, x: number, y: number, mau: string, nen: string): void {
  ctx.lineWidth = 4
  ctx.lineJoin = 'round'
  ctx.strokeStyle = nen
  ctx.strokeText(s, x, y)
  ctx.fillStyle = mau
  ctx.fillText(s, x, y)
}
export function chamTron(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, mau: string): void {
  ctx.beginPath()
  ctx.arc(x, y, r, 0, 2 * Math.PI)
  ctx.fillStyle = mau
  ctx.fill()
}
