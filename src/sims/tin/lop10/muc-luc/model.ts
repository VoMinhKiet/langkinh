// Model: dàn ý có cấp, mẫu định dạng dùng chung, mục lục và số trang sau khi chèn trang. Thuần TS, không React/DOM.
// Nguồn: Chuyên đề học tập Tin học 10 (Tin học ứng dụng), Kết nối tri thức, Bài 1 "Lập dàn ý và định dạng các công cụ nâng cao", Bài 4 "Tạo mục lục và xuất bản văn bản" (trang 20 nói về công cụ Table of Contents, theo giáo án trên mạng). Sản phẩm của chuyên đề trong sách cũng là cuốn cẩm nang du lịch. TODO-KIEMTRA: số trang.
// ĐƠN GIẢN HÓA (ghi trong content.md): cẩm nang chỉ có 8 trang, trang chèn thêm chỉ có ảnh, mục lục nằm ở trang 1 và luôn vừa một trang.
import { type KeVaChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { danY: 0, mau: 1, mucLuc: 2 }
export interface Muc {
  cap: 1 | 2
  ten: string
  trang: number
}
export const DAN_Y: readonly Muc[] = [
  { cap: 1, ten: 'Chuẩn bị', trang: 2 },
  { cap: 2, ten: 'Vé và chỗ ở', trang: 2 },
  { cap: 2, ten: 'Đồ mang theo', trang: 3 },
  { cap: 1, ten: 'Điểm đến', trang: 4 },
  { cap: 2, ten: 'Bãi biển', trang: 4 },
  { cap: 2, ten: 'Chợ đêm', trang: 6 },
  { cap: 1, ten: 'Món ngon', trang: 7 },
]
export const SO_TRANG = 8
/** Các trang ảnh được chèn vào ngay sau trang này. */
export const CHEN_SAU = 4
export const trangMoi = (trang: number, them: number): number => (trang > CHEN_SAU ? trang + them : trang)
/** Số trang ghi trong mục lục: chưa cập nhật thì vẫn là số cũ. */
export const mucLuc = (them: number, capNhat: boolean): { ghi: number; that: number }[] => DAN_Y.map((m) => ({ ghi: capNhat ? trangMoi(m.trang, them) : m.trang, that: trangMoi(m.trang, them) }))
export const soSai = (them: number, capNhat: boolean): number => mucLuc(them, capNhat).filter((m) => m.ghi !== m.that).length
/** Trang này thuộc chương nào (thứ tự đề mục lớn), −1 là trang mục lục. */
export const chuongCua = (trang: number): number => DAN_Y.filter((m) => m.cap === 1 && m.trang <= trang).length - 1

export const CHUONG = DAN_Y.filter((m) => m.cap === 1).map((m) => m.ten)
export type Canh = LoiKe &
  (
    | { kieu: 'danY'; /** Cấp đã đánh dấu tới đâu: 0 chưa có, 1 mới có đề mục lớn, 2 đủ. */ cap: 0 | 1 | 2; thut: boolean }
    | { kieu: 'mau'; mau: number; /** Đề mục thứ mấy đã đổi màu. */ da: number; dungMau: boolean; dang: number; lan: number }
    | { kieu: 'mucLuc'; them: number; dong: readonly { ghi: number; sai: boolean }[]; moi: boolean }
  )
export const CHU = { mucLuc: 'Mục lục', mau: 'Mẫu "Đề mục 1"', tay: 'Bút sửa tay', lan: (n: number) => `Đã sửa: ${n} lần`, chuong: CHUONG, anh: 'ảnh', cap: ['', 'Cấp 1', 'Cấp 2'] }
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === BUOC.danY) {
    const c = (nhan: string, chu: string, cap: 0 | 1 | 2, thut = false): Canh => ({ kieu: 'danY', nhan, chu, cap, thut })
    return moKe<Canh>([
      c('Bảy dòng chữ', 'Đây là các mục của cuốn cẩm nang. Dòng nào cũng như dòng nào, khó thấy đâu là ý lớn.', 0),
      c('Đề mục cấp 1', 'Đánh dấu ba ý lớn là đề mục cấp 1. Phần mềm tự làm chữ to và đậm.', 1),
      c('Đề mục cấp 2', 'Bốn ý nhỏ là đề mục cấp 2, thuộc về ý lớn đứng ngay trên nó.', 2),
      c('Dàn ý', 'Lùi vào theo cấp là thấy ngay khung của cả cuốn, dù chưa viết một đoạn nào.', 2, true),
    ])
  }
  if (p.buoc === BUOC.mau) {
    const dungMau = p.cach === 1
    const n = CHUONG.length
    const c = (nhan: string, chu: string, da: number, dang: number, lan: number): Canh => ({ kieu: 'mau', nhan, chu, mau: p.mau, da, dungMau, dang, lan })
    return moKe<Canh>([
      c('Đổi màu', 'Ba đề mục lớn nằm ở ba trang khác nhau. Giờ muốn đổi màu cả ba.', 0, -1, 0),
      ...(dungMau
        ? [
            c('Sửa mẫu', 'Đổi màu ở mẫu định dạng, một lần thôi. Đề mục nào dùng mẫu này cũng đổi theo.', n, -1, 1),
            c('Đều tăm tắp', `${n} đề mục đổi cùng lúc, chỉ sửa 1 lần. Sách có 50 đề mục cũng vẫn là 1 lần.`, n, -1, 1),
          ]
        : [
            ...CHUONG.map((t, i) => c(`Chỗ thứ ${i + 1}`, `Lật tới trang có "${t}", bôi đen rồi đổi màu.`, i + 1, i, i + 1)),
            c('Mệt quá', `${n} đề mục là ${n} lần sửa. Sách có 50 đề mục thì 50 lần, rất dễ sót một chỗ.`, n, -1, n),
          ]),
    ])
  }
  const c = (nhan: string, chu: string, them: number, capNhat: boolean, moi = false): Canh => ({ kieu: 'mucLuc', nhan, chu, them, moi, dong: mucLuc(them, capNhat).map((m) => ({ ghi: m.ghi, sai: m.ghi !== m.that })) })
  const dau = c('Mục lục', 'Phần mềm gom các đề mục đã đánh dấu, ghi kèm số trang. Dòng nào cũng đúng.', 0, true)
  if (p.them === 0) return moKe<Canh>([dau, c('Chưa chèn gì', 'Tăng số trang ảnh chèn thêm rồi xem mục lục có còn đúng không.', 0, true)])
  const sai = soSai(p.them, false)
  return moKe<Canh>([
    dau,
    c(`Chèn ${p.them} trang`, `Thêm ${p.them} trang ảnh sau trang ${CHEN_SAU}. Mọi trang phía sau bị đẩy lùi ${p.them} số.`, p.them, false),
    c(`Sai ${sai} dòng`, `Mục lục vẫn ghi số cũ. Lật theo mục lục tìm "Chợ đêm" ở trang 6 thì không thấy.`, p.them, false),
    ...(p.capNhat ? [c('Cập nhật', 'Bấm cập nhật mục lục: phần mềm dò lại từng đề mục và ghi số trang mới.', p.them, true, true)] : [c('Nhớ cập nhật', 'Mục lục không tự đổi. Chọn "Đã cập nhật" để phần mềm dò lại số trang.', p.them, false)]),
  ])
}
