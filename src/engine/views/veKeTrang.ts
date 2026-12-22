// Vẽ bài kể trang web: khung trình duyệt chiếm cả hình chính, mã nguồn ở hình thứ hai.
import { khop, moiNut, type NutHtml } from '../models/html.ts'
import type { CanhTrang } from '../models/keTrang.ts'
import type { View } from '../models/types.ts'
import type { TenBieuTuong } from './bieuTuong.ts'
import { veHtml, veTrinhDuyet } from './veHtml.ts'
import { chuaNut, coTo, nenPhang, type Khung } from './veTin.ts'

export interface TuyTrang {
  anh?: Record<string, TenBieuTuong>
  chiChuot?: (n: NutHtml) => boolean
  hinh?: TenBieuTuong
  /** Vùng riêng cho trang, mặc định là cả hình. */
  khung?: Khung
  /** Cỡ chữ chuẩn của trang so với cỡ chữ to của hình. */
  phong?: number
}
/** Vẽ một cảnh; trả về vị trí các phần tử để bắt chỗ bấm. */
export function veKeTrang(ctx: CanvasRenderingContext2D, view: View, c: CanhTrang, t: TuyTrang = {}): ReturnType<typeof veHtml> {
  if (!t.khung) nenPhang(ctx, view)
  const co = coTo(view)
  const le = Math.max(6, co * 0.5)
  const k = t.khung ?? { x: le, y: le, w: view.width - le * 2, h: view.height - le * 2 }
  const trong = veTrinhDuyet(ctx, k, { ten: c.ten ?? '', diaChi: c.diaChi, hinh: t.hinh, ...(t.khung ? {} : { le: chuaNut(view) * 2.35, cao: chuaNut(view) - le }) }, view.palette, co * 0.8)
  const chon = c.chon
  return veHtml(ctx, trong, { ma: c.ma, css: c.css, du: c.du, dang: c.dang, nhap: c.nhap, co: co * (t.phong ?? 1.15), anh: t.anh, chiChuot: t.chiChuot, noi: chon ? (n) => chon.split(',').some((x) => khop(n, x.trim())) : undefined }, view.palette)
}
/** Phần tử nằm dưới con trỏ, sâu nhất trước. */
export function nutTai(goc: NutHtml, vien: ReturnType<typeof veHtml>, x: number, y: number): NutHtml | null {
  return moiNut(goc).reverse().find((n) => {
    const o = vien.get(n)
    return !!o && x >= o.x && x <= o.x + o.w && y >= o.y && y <= o.y + o.h
  }) ?? null
}
