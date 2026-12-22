// Kể chuyện trang web theo từng dòng mã: mỗi cảnh chạy thêm một dòng, trang hiện ra tới đó. Thuần TS.
import { chuCua, docHtml, tim } from './html.ts'
import type { PhuKe } from './keVaChoi.ts'
import type { MauChu } from './python/cuPhap.ts'
import type { LoiKe } from './types.ts'

export interface CanhTrang extends LoiKe {
  /** Mã HTML đã chạy tới cảnh này. */
  ma: string
  css?: string
  /** Mã đầy đủ, để cỡ chữ trang không nhảy. */
  du?: string
  /** Dòng HTML vừa chạy, 0 là không đóng khung phần tử nào. */
  dang?: number
  /** Bộ chọn của các phần tử cần đóng khung. */
  chon?: string
  /** Giá trị đã gõ vào biểu mẫu, theo id. */
  nhap?: Record<string, string>
  /** Tên trang trên thẻ trình duyệt và địa chỉ. */
  ten?: string
  diaChi?: string
  phu?: PhuKe
}
/** [dòng mã, nhãn, lời kể]; nhãn trống thì dòng này chạy cùng cảnh kế tiếp. */
export type DongKe = readonly [string, string?, string?]

/** Kể theo từng dòng CSS: trang giữ nguyên, mẫu định dạng dài dần. Khối còn mở thì coi như đóng ngay sau dòng đang chạy. */
export function keTungDongCss(html: string, ds: readonly (readonly [string, string?, string?, string?])[], them: Partial<CanhTrang> = {}): CanhTrang[] {
  const dong = ds.map((d) => d[0])
  return ds.flatMap(([, nhan, chu, chon], i): CanhTrang[] => {
    if (!nhan || !chu) return []
    const css = dong.slice(0, i + 1).join('\n')
    const mo = css.split('{').length > css.split('}').length
    return [{ nhan, chu, ma: html, css: mo ? `${css}}` : css, chon, ...them, phu: { ma: { dong, dang: i + 1, web: true } } }]
  })
}
/** Tên trang lấy từ thẻ title. */
export const tenTrang = (ma: string): string => {
  const t = tim(docHtml(ma), 'title')
  return t ? chuCua(t) : ''
}
/** Mỗi dòng có lời kể thành một cảnh. `truoc` là các dòng đã có sẵn, `cuoi` là các dòng đóng thẻ hiện mờ ở cuối. */
export function keTungDong(ds: readonly DongKe[], them: Partial<CanhTrang> = {}): CanhTrang[] {
  const dong = ds.map((d) => d[0])
  const du = dong.join('\n')
  return ds.flatMap(([, nhan, chu], i): CanhTrang[] =>
    nhan && chu ? [{ nhan, chu, ma: dong.slice(0, i + 1).join('\n'), du, dang: i + 1, ten: tenTrang(dong.slice(0, i + 1).join('\n')), ...them, phu: { ma: { dong, dang: i + 1, web: true } } }] : [],
  )
}
/** Tô màu một dòng HTML hoặc CSS. Dùng chung các loại màu của khung chương trình. */
export function toMauWeb(d: string): MauChu[] {
  const kq: MauChu[] = []
  const day = (chu: string, loai: MauChu['loai']) => chu && kq.push({ chu, loai })
  if (/^\s*(<!--|\/\*)/.test(d)) return [{ chu: d, loai: 'ghi-chu' }]
  if (!d.includes('<')) {
    // CSS: bộ chọn, thuộc tính, giá trị.
    for (const [m, ten, hai] of d.matchAll(/([\w-]+)(\s*:(?!\w*[^;{}]*\{))|[^\s\w-]|\s+|[\w-]+/g)) {
      if (ten) {
        day(ten, 'ham')
        day(hai, 'ten')
      } else day(m, /^\d/.test(m) ? 'so' : /[{}]/.test(m) ? 'tu-khoa' : 'ten')
    }
    return kq
  }
  for (const [m] of d.matchAll(/<\/?[a-zA-Z!][a-zA-Z0-9]*|\/?>|"[^"]*"|[a-z-]+(?==")|[^<>"]+?(?=[a-z-]+="|<|>|"|$)|./g)) {
    if (/^<|^\/?>$/.test(m)) day(m, 'tu-khoa')
    else if (m[0] === '"') day(m, 'chuoi')
    else if (/^[a-z-]+$/.test(m) && d[kq.reduce((a, x) => a + x.chu.length, 0) + m.length] === '=') day(m, 'ham')
    else day(m, 'ten')
  }
  return kq
}
