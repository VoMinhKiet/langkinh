// Một cảnh của bài bảng tính: nội dung trang tính, ô đang chọn, các khối ô được tô, dòng giải thích phép tính. Thuần TS.
import { docDiaChi, TrangTinh, vietTrongO, vungDung, type Bang, type DiaChi } from './bangTinh.ts'
import type { LoiKe } from './types.ts'

/** Vai trò của ô để hình chọn màu nền (tên, không phải mã màu). */
export type VaiO = 'dau' | 'ten' | 'tong' | 'noi' | 'dung' | 'sai' | 'mo'

export interface CanhBang extends LoiKe {
  bang: Bang
  /** Bề rộng tương đối của các cột; số cột bằng độ dài mảng. */
  rong: readonly number[]
  soHang: number
  /** Ô đang chọn, vd 'E4'. */
  chon?: string
  /** Hiện thanh công thức với nội dung ô đang chọn (hoặc chữ đang gõ dở). */
  thanh?: string
  /** Các khối ô được viền, vd ['C4:D4']. Không ghi thì lấy theo công thức của ô đang chọn. */
  khoi?: readonly string[]
  vai?: Readonly<Record<string, VaiO>>
  /** Vùng đích khi sao chép bằng tay nắm. */
  keo?: string
  /** Các dòng giải thích dưới trang tính, viết kiểu mã. */
  giai?: readonly string[]
  /** Các ô viết theo nhóm nghìn (tiền). */
  tien?: (o: string) => boolean
  /** Các ô viết theo kiểu phần trăm. */
  phanTram?: readonly string[]
  /** Hiện chính công thức trong ô thay cho kết quả. */
  hienCt?: boolean
}

export function docVung(s: string): { dau: DiaChi; cuoi: DiaChi } {
  const [a, b] = s.split(':')
  const dau = docDiaChi(a)!
  return { dau, cuoi: b ? docDiaChi(b)! : dau }
}
export const khoiCua = (c: CanhBang): { dau: DiaChi; cuoi: DiaChi }[] => {
  if (c.khoi) return c.khoi.map(docVung)
  const nd = c.chon ? c.bang[c.chon] : undefined
  return typeof nd === 'string' ? vungDung(nd) : []
}

/** Chữ hiện trong một ô. */
export function chuTrongO(c: CanhBang, trang: TrangTinh, o: string): { chu: string; so: boolean } {
  const nd = c.bang[o]
  if (nd === undefined || nd === '') return { chu: '', so: false }
  if (c.hienCt && typeof nd === 'string' && nd.startsWith('=')) return { chu: nd, so: false }
  const v = trang.giaTri(o)
  if (typeof v === 'number' && c.phanTram?.includes(o)) return { chu: `${vietTrongO(v * 100)}%`, so: true }
  return { chu: vietTrongO(v, c.tien?.(o) ?? false), so: typeof v === 'number' }
}

/** Thay từng địa chỉ trong công thức bằng giá trị của ô, để giải thích phép tính: "=C4*D4" → "=3*7". Khối ô thì liệt kê các giá trị. */
export function thayGiaTri(ct: string, bang: Bang): string {
  const trang = new TrangTinh(bang)
  return ct.replace(/"[^"]*"|\$?[A-Z]{1,2}\$?[1-9]\d*(:\$?[A-Z]{1,2}\$?[1-9]\d*)?/g, (m) => {
    if (m.startsWith('"')) return m
    const v = docVung(m)
    const kq: string[] = []
    for (let h = v.dau.hang; h <= v.cuoi.hang; h++) for (let c = v.dau.cot; c <= v.cuoi.cot; c++) {
      const x = trang.giaTri(String.fromCharCode(65 + c) + (h + 1))
      kq.push(x === null ? '(trống)' : typeof x === 'string' ? `"${x}"` : vietTrongO(x))
    }
    return kq.join(', ')
  })
}
