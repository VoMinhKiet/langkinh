// Các "tia" của trang bài: ánh sáng qua lăng kính tách thành nhiều màu, mỗi màu là một việc của người học, theo thứ tự nên làm.
// Mỗi lúc chỉ mở một tia nên màn hình không dồn hết mọi thứ. Thuần TS.
import type { KhoiKey } from './content.ts'
import type { AnySimDefinition } from './types.ts'

export type Tia = 'xem' | 'thu' | 'tao' | 'hieu' | 'kiemTra'
export interface ThongTinTia {
  id: Tia
  ten: string
  /** Mở tia này để làm gì, đọc cho người dùng trình đọc màn hình và hiện khi rê chuột. */
  mo: string
  /** Các mục của content.md hiện trong tia này. */
  khoi: readonly KhoiKey[]
}
const TAT_CA: readonly ThongTinTia[] = [
  { id: 'xem', ten: 'Xem', mo: 'Câu hỏi của bước này và ô ghi nhớ', khoi: ['ghi-nho'] },
  { id: 'thu', ten: 'Thử', mo: 'Chỉnh số, đọc số đo', khoi: ['huong-dan'] },
  { id: 'tao', ten: 'Sáng tạo', mo: 'Sân chơi tự do', khoi: [] },
  { id: 'hieu', ten: 'Hiểu', mo: 'Lý thuyết', khoi: ['ly-thuyet'] },
  { id: 'kiemTra', ten: 'Kiểm tra', mo: 'Câu hỏi và bài tự kiểm tra', khoi: ['cau-hoi', 'tu-kiem-tra'] },
]
/** Các tia của một bài: chỉ bài có sân chơi mới có tia Sáng tạo. */
export const cacTia = (def: Pick<AnySimDefinition, 'san'>): readonly ThongTinTia[] => TAT_CA.filter((t) => t.id !== 'tao' || def.san !== undefined)

/** Bước này có gì để chỉnh ngoài góc nhìn không. */
export function coChinhSo(def: Pick<AnySimDefinition, 'cacBuoc' | 'params'>, buoc: number): boolean {
  const b = def.cacBuoc?.[buoc]
  return b ? b.thamSo.some((k) => k !== 'goc') : def.params.length > 0
}
/** Tia nên mở khi vừa sang bước `buoc`: bước có gì để chỉnh thì mở Thử, bước chỉ để xem thì mở Xem. Đang đọc lý thuyết hay làm bài thì để yên. */
export const tiaKhiVaoBuoc = (dang: Tia, def: Pick<AnySimDefinition, 'cacBuoc' | 'params'>, buoc: number): Tia => (dang === 'hieu' || dang === 'kiemTra' ? dang : coChinhSo(def, buoc) ? 'thu' : 'xem')
/** Bước đầu tiên có chỗ để chỉnh số, −1 là bài không có. */
export const buocDeThu = (def: Pick<AnySimDefinition, 'cacBuoc' | 'params'>): number => def.cacBuoc?.findIndex((_, i) => coChinhSo(def, i)) ?? -1
