// Model: các câu lệnh SQL cơ bản, chạy thật bằng bộ chạy SQL nhỏ (engine/models/sql.ts) trên CSDL âm nhạc của SGK. Thuần TS, không React/DOM.
// Nguồn: Tin học 11, Kết nối tri thức, Bài 14 "SQL – Ngôn ngữ truy vấn có cấu trúc" (trang 69–72); Tin học ứng dụng Bài 19–23 thực hành với MySQL và HeidiSQL (91–112). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
import { AM_NHAC, type BangDuLieuVe, bangVe } from '../../../../engine/models/bangDuLieu.ts'
import { type KeVaChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import { chaySql } from '../../../../engine/models/sql.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { tao: 0, loc: 1, xep: 2, noi: 3, sua: 4 }
export const TAO = ['CREATE TABLE nhacsi (', '  Aid INT,', '  TenNS VARCHAR(255),', '  PRIMARY KEY (Aid)', ');']
export function cauLenh(p: Params): string {
  if (p.buoc === BUOC.loc) return `SELECT Mid, TenBN\nFROM bannhac\nWHERE Aid = ${p.aid}`
  if (p.buoc === BUOC.xep) return `SELECT TenBN, Aid\nFROM bannhac\nORDER BY ${['TenBN', 'Aid'][p.cot]} ${p.chieu ? 'DESC' : 'ASC'}`
  if (p.buoc === BUOC.noi) return `SELECT TenBN, TenNS\nFROM bannhac\nINNER JOIN nhacsi\nON bannhac.Aid = nhacsi.Aid${p.loc ? "\nWHERE TenNS = 'Đỗ Nhuận'" : ''}`
  return [`INSERT INTO nhacsi\nVALUES (5, 'Trần Hoàn')`, `UPDATE nhacsi\nSET TenNS = 'Hoàng Việt (1928–1967)'\nWHERE Aid = 3`, `DELETE FROM bannhac\nWHERE Mid = 4`][p.lenh]
}
/** Bảng ghép có tên cột dài (bảng.cột): bỏ tên bảng ở những cột không trùng tên. */
export const rutCot = (cot: readonly string[]): string[] => {
  const ngan = cot.map((c) => c.split('.').pop()!)
  return cot.map((c, i) => (ngan.filter((x) => x === ngan[i]).length > 1 ? c : ngan[i]))
}
export interface Canh extends LoiKe {
  bang: BangDuLieuVe
  phu: PhuKe
}
export const NHAN: Record<string, string> = { lay: 'Lấy bảng', noi: 'Ghép dòng', loc: 'Xét điều kiện', chon: 'Kết quả', xep: 'Sắp xếp', them: 'Thêm dòng', sua: 'Sửa', xoa: 'Xóa', loi: 'Báo lỗi' }
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === BUOC.tao) {
    const cot = [[], [], ['Aid'], ['Aid', 'TenNS'], ['Aid', 'TenNS'], ['Aid', 'TenNS']]
    const loi: [string, string][] = [
      ['Chưa có gì', 'CSDL music còn trống. Chạy từng dòng để tạo bảng nhạc sĩ.'],
      ['Tạo bảng', 'CREATE TABLE tạo bảng mới, đặt tên là nhacsi.'],
      ['Cột Aid', 'Cột thứ nhất tên Aid, kiểu INT, tức là số nguyên.'],
      ['Cột TenNS', 'Cột thứ hai tên TenNS, kiểu VARCHAR(255): chuỗi dài tối đa 255 kí tự.'],
      ['Khóa chính', 'PRIMARY KEY chọn Aid làm khóa chính: không trùng, không trống.'],
      ['Xong', 'Bảng đã sẵn sàng, chưa có dòng dữ liệu nào.'],
    ]
    return moKe<Canh>(loi.map(([nhan, chu], i) => ({ nhan, chu, bang: { ten: i ? 'nhacsi' : '', cot: cot[i], hang: [], khoaChinh: i >= 4 ? 'Aid' : undefined }, phu: { ma: { dong: TAO, dang: i, thuong: true } } })))
  }
  const cau = cauLenh(p)
  const dong = cau.split('\n')
  const kq = chaySql(AM_NHAC, cau)
  const dau = AM_NHAC[p.buoc === BUOC.sua && p.lenh < 2 ? 'nhacsi' : 'bannhac']
  return moKe<Canh>([
    { nhan: 'Câu lệnh', chu: ['', `Hỏi: những bản nhạc nào của nhạc sĩ có Aid = ${p.aid}?`, 'Hỏi: liệt kê các bản nhạc, có thứ tự.', 'Tên nhạc sĩ ở bảng khác, nên phải nối hai bảng qua cột Aid.', ['Thêm một nhạc sĩ mới vào bảng.', 'Sửa tên của nhạc sĩ có Aid = 3.', 'Xóa bản nhạc có Mid = 4.'][p.lenh]][p.buoc], bang: bangVe(dau, { khoaNgoai: 'Aid' }), phu: { ma: { dong, dang: 0, thuong: true } } },
    ...kq.buoc.map((b): Canh => ({ nhan: NHAN[b.loai] ?? '', chu: b.giai, bang: bangVe({ ...b.bang, cot: rutCot(b.bang.cot) }, { khoaNgoai: b.bang.ten === 'bannhac' ? 'Aid' : undefined, dang: b.dang, giu: b.giu, moi: b.moi }), phu: { ma: { dong, dang: b.dong, thuong: true } } })),
  ])
}
