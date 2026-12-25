// Model: bốn phần của một bài, từ đọc hiểu tới tự làm. Thuần dữ liệu.
import type { TenIcon } from '../../../engine/models/icon.ts'

export type PhanBai = 'hieu' | 'xem' | 'that' | 'luyen'
export const CAC_PHAN: readonly { id: PhanBai; ten: string; icon: TenIcon; sang: string }[] = [
  { id: 'hieu', ten: 'Hiểu', icon: 'hieu', sang: '' },
  { id: 'xem', ten: 'Máy chạy', icon: 'tungBuoc', sang: 'Xem máy chạy từng bước' },
  { id: 'that', ten: 'Đời thường', icon: 'khamPha', sang: 'Xem ngoài đời dùng thế nào' },
  { id: 'luyen', ten: 'Luyện tập', icon: 'thu', sang: 'Luyện tập 10 câu' },
]
export const docPhan = (x: string | null): PhanBai => CAC_PHAN.find((p) => p.id === x)?.id ?? 'hieu'
export const phanSau = (p: PhanBai) => CAC_PHAN[CAC_PHAN.findIndex((x) => x.id === p) + 1] ?? null
