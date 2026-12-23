// Sân viết SQL tự do trên cơ sở dữ liệu âm nhạc của bài. Mỗi lần chạy là trên bản dữ liệu gốc, nên xóa nhầm cũng không mất gì.
import { AM_NHAC, bangVe } from '../../../../engine/models/bangDuLieu.ts'
import { buocKe, dangVaoKe, type KeVaChoi, loiKeKe, moKe, nhipKe, xongKe } from '../../../../engine/models/keVaChoi.ts'
import type { SanChu } from '../../../../engine/models/sanChoi.ts'
import { chaySql } from '../../../../engine/models/sql.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import { type Canh, NHAN, rutCot } from './model.ts'
import { draw } from './view.ts'

/** Các cảnh của một câu lệnh bất kì: bảng ban đầu, từng dòng được xét, rồi kết quả hoặc câu báo lỗi. */
export function canhCauLenh(chu: string): Canh[] {
  const cau = chu.trim()
  if (!cau) return [{ nhan: 'Chưa có lệnh', chu: 'Viết một câu SELECT ở khung soạn rồi bấm Chạy.', bang: bangVe(AM_NHAC.bannhac), phu: {} }]
  const kq = chaySql(AM_NHAC, cau)
  const dau = Object.values(AM_NHAC).find((b) => new RegExp(`\\b${b.ten}\\b`, 'i').test(cau)) ?? AM_NHAC.bannhac
  let cu = bangVe(dau)
  return kq.buoc.map((b) => {
    // Lúc báo lỗi không có bảng riêng thì giữ bảng đang hiện.
    if (b.bang.cot.length > 0) cu = bangVe({ ...b.bang, cot: rutCot(b.bang.cot) }, { dang: b.dang, giu: b.giu, moi: b.moi })
    return { nhan: NHAN[b.loai] ?? '', chu: b.giai, bang: cu, phu: {} }
  })
}
export const san: SanChu = {
  ten: 'Viết SQL tự do',
  loiMoi: 'Có hai bảng: nhacsi (Aid, TenNS) và bannhac (Mid, TenBN, Aid). Bạn muốn hỏi điều gì?',
  ngonNgu: 'Câu lệnh của bạn',
  mau: [
    { ten: 'Lọc theo tên', chu: "SELECT TenNS, Aid\nFROM nhacsi\nWHERE TenNS = 'Văn Cao'" },
    { ten: 'Nối hai bảng', chu: 'SELECT TenBN, TenNS\nFROM bannhac\nINNER JOIN nhacsi\nON bannhac.Aid = nhacsi.Aid\nORDER BY TenNS ASC' },
    { ten: 'Xóa thử một dòng', chu: 'DELETE FROM bannhac\nWHERE Mid = 2' },
  ],
  dung: (chu) =>
    defineSim<KeVaChoi<Canh>>({
      id: 'san-sql', title: 'Viết SQL tự do', mon: 'tin', lop: 11, chuDe: '', params: [], cauHoiGoiY: [], content: '',
      mode: 'time', fixedDt: 1 / 60, nhip: nhipKe(), nen: 'kho',
      init: () => moKe(canhCauLenh(chu)),
      step: buocKe, xong: xongKe, dangVao: dangVaoKe, loiKe: loiKeKe, draw,
    }),
}
