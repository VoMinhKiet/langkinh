// Trò chơi xếp thẻ vào nhóm (các nhóm gọi tắt là giỏ): mỗi thẻ một câu hỏi, chọn giỏ nào thì máy nói đúng hay sai và vì sao. Thuần TS.
// Mỗi thẻ có hai cảnh: cảnh hỏi rồi cảnh đáp. Bấm Tiến ở cảnh hỏi thì hiện đáp án; bấm đúng giỏ cũng sang cảnh đáp.
import { batDau, type TungDong } from './tungDong.ts'
import type { LoiKe, ParamDef, Params } from './types.ts'

export const NHIP_THE = 6

export interface The {
  /** Chữ trên thẻ, ngắn. */
  ten: string
  /** Tên hình vẽ trên thẻ (view tự hiểu). */
  hinh: string
  /** Giỏ đúng, từ 0. */
  gio: number
  /** Vì sao thẻ này thuộc giỏ đó. */
  vi: string
  /** Gợi ý khi chọn sai. */
  goi?: string
}
export interface BoThe {
  /** Câu hỏi chung, hiện ở cảnh hỏi. */
  hoi: string
  gio: readonly string[]
  the: readonly The[]
}
export interface TrangThaiThe extends TungDong {
  bo: BoThe
  /** Giỏ vừa chọn sai ở cảnh hỏi đang xem; −1 là chưa chọn sai. */
  sai: number
  /** Cảnh lúc bắt đầu: chọn sai chỉ có nghĩa ở đúng cảnh này. */
  tu: number
}

/** Hai tham số ẩn của trò chơi: đang ở cảnh nào, vừa chọn sai giỏ nào. Đừng đưa vào `thamSo` của bước dạy. */
export const THAM_SO_THE: readonly ParamDef[] = [
  { key: 'vt', label: 'Cảnh', min: 0, max: 60, step: 1, default: 0 },
  { key: 'sai', label: 'Giỏ chọn sai', min: 0, max: 9, step: 1, default: 0 },
]

export function moThe(bo: BoThe, p: Params): TrangThaiThe {
  const tong = bo.the.length * 2
  const tu = Math.min(p.vt ?? 0, tong - 1)
  return { ...batDau(tong), i: tu, t: tu * NHIP_THE, u: tu % 2 ? 0 : 1, bo, sai: (p.sai ?? 0) - 1, tu }
}
export const soThe = (s: TrangThaiThe): number => Math.floor(s.i / 2)
export const dangDap = (s: TrangThaiThe): boolean => s.i % 2 === 1
export const chonSai = (s: TrangThaiThe): number => (s.i === s.tu && !dangDap(s) ? s.sai : -1)

export function loiKeThe(s: TrangThaiThe): LoiKe {
  const k = soThe(s)
  const the = s.bo.the[k]
  if (dangDap(s)) return { nhan: 'Đúng rồi', chu: `${s.bo.gio[the.gio]}: ${the.vi}` }
  const sai = chonSai(s)
  if (sai >= 0) return { nhan: 'Thử lại', chu: `Chưa phải "${s.bo.gio[sai]}". ${the.goi ?? 'Đọc lại tên thẻ rồi chọn nhóm khác nhé.'}` }
  return { nhan: `Thẻ ${k + 1}/${s.bo.the.length}`, chu: s.bo.hoi }
}
/** Bấm vào giỏ `g`: đúng thì sang cảnh đáp, sai thì ở lại và nhắc. Đang ở cảnh đáp thì sang thẻ kế. */
export function chonGio(s: TrangThaiThe, p: Params, g: number): Params {
  if (dangDap(s)) return s.i + 1 < s.tong ? { ...p, vt: s.i + 1, sai: 0 } : p
  return s.bo.the[soThe(s)].gio === g ? { ...p, vt: s.i + 1, sai: 0 } : { ...p, vt: s.i, sai: g + 1 }
}
/** Mở thẻ thứ k. */
export const moTheSo = (p: Params, k: number): Params => ({ ...p, vt: 2 * k, sai: 0 })

/** Dùng trong test của từng bài: các lỗi soạn bộ thẻ (giỏ không có, lời kể quá dài, giỏ không có thẻ nào). */
export function loiBoThe(bo: BoThe): string[] {
  const loi: string[] = []
  bo.the.forEach((t, i) => {
    if (!bo.gio[t.gio]) loi.push(`thẻ ${t.ten}: không có giỏ ${t.gio}`)
    const dai = (l: LoiKe) => l.nhan.length + l.chu.length
    const d = dai(loiKeThe({ ...moThe(bo, { vt: 2 * i + 1 }) }))
    if (d > 108) loi.push(`thẻ ${t.ten}: lời đáp dài ${d}`)
    for (let g = 0; g < bo.gio.length; g++) {
      const n = g === t.gio ? 0 : dai(loiKeThe(moThe(bo, { vt: 2 * i, sai: g + 1 })))
      if (n > 108) loi.push(`thẻ ${t.ten}, chọn sai giỏ ${g}: dài ${n}`)
    }
  })
  bo.gio.forEach((g, i) => bo.the.some((t) => t.gio === i) || loi.push(`giỏ ${g} trống`))
  if (loiKeThe(moThe(bo, {})).chu.length > 98) loi.push('câu hỏi chung quá dài')
  return loi
}
