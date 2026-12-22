// Model: sơ đồ tư duy của cuốn sổ lưu niệm. Thuần TS, không React/DOM.
// Nguồn: Tin học 6, Kết nối tri thức, Bài 10 "Sơ đồ tư duy" (trang 42–47): sơ đồ tư duy cho cuốn sổ lưu niệm của lớp. (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Tên các nhánh do bài tự đặt cho gọn; sơ đồ trong SGK có thể khác. ĐƠN GIẢN HÓA (ghi trong content.md): chỉ có hai cấp nhánh, mỗi nhánh hai ý.
import { type KeVaChoi, moChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const CHU_DE = 'SỔ LƯU NIỆM\nLỚP 6A'
export const NHANH = [
  { ten: 'Giới thiệu', con: ['Tên lớp', 'Ảnh tập thể'] },
  { ten: 'Thành viên', con: ['Thầy cô', 'Các bạn'] },
  { ten: 'Hoạt động', con: ['Trại Ba Vì', 'Văn nghệ'] },
  { ten: 'Cảm nghĩ', con: ['Lời chúc', 'Kỉ niệm vui'] },
]
export const DOAN = 'Sổ lưu niệm lớp 6A có phần giới thiệu gồm tên lớp và ảnh tập thể. Phần thành viên viết về thầy cô và các bạn. Lớp có các hoạt động như đi trại Ba Vì, thi văn nghệ. Cuối sổ là cảm nghĩ, gồm lời chúc và kỉ niệm vui.'
export interface Canh extends LoiKe {
  /** Ghi bằng đoạn văn thay cho sơ đồ. */
  van: boolean
  /** Số nhánh lớn đã vẽ, và nhánh nào đã có ý nhỏ (mỗi nhánh một bit). */
  so: number
  mo: number
  /** Nhánh đang nói tới; −1 là chủ đề chính, −2 là không có. */
  noi: number
  cham: boolean
}
const nen = { van: false, cham: false }
const VE: Canh[] = [
  { ...nen, so: 0, mo: 0, noi: -1, nhan: 'Chủ đề chính', chu: 'Viết chủ đề chính ở giữa, đóng khung cho nổi bật.' },
  { ...nen, so: 1, mo: 0, noi: 0, nhan: 'Nhánh đầu', chu: 'Từ chủ đề chính, vẽ một đường ra nhánh lớn đầu tiên.' },
  { ...nen, so: 4, mo: 0, noi: -2, nhan: 'Đủ nhánh lớn', chu: 'Bốn nhánh lớn tỏa ra bốn phía. Mỗi nhánh là một phần của cuốn sổ.' },
  { ...nen, so: 4, mo: 1, noi: 0, nhan: 'Ý nhỏ', chu: 'Từ mỗi nhánh lớn, vẽ tiếp các ý nhỏ. Chỉ ghi từ khóa, không ghi cả câu.' },
  { ...nen, so: 4, mo: 15, noi: -2, nhan: 'Hoàn thành', chu: 'Nhìn một lần là thấy hết cuốn sổ có gì. Nhớ thêm ý nào thì vẽ thêm nhánh đó.' },
]
/** Bấm nhánh i: đang đóng thì mở, đang mở thì đóng. */
export const batNhanh = (mo: number, i: number): number => mo ^ (1 << i)
const daMo = (mo: number) => NHANH.filter((_, i) => mo & (1 << i)).length
export const BO_THE: BoThe = {
  hoi: 'Ý này nên gắn vào nhánh nào của cuốn sổ?',
  gio: NHANH.map((n) => n.ten),
  the: [
    { ten: 'Địa chỉ trường', hinh: 'banDo', gio: 0, vi: 'đó là thông tin chung, đặt ở phần đầu sổ.', goi: 'Đây là thông tin chung về lớp.' },
    { ten: 'Cô giáo chủ nhiệm', hinh: 'baiHoc', gio: 1, vi: 'cô là một người trong tập thể lớp.', goi: 'Đây là một người.' },
    { ten: 'Giải bóng đá khối 6', hinh: 'bong', gio: 2, vi: 'đó là việc cả lớp đã cùng làm.', goi: 'Đây là một việc cả lớp cùng làm.' },
    { ten: 'Mong lớp mình mãi thân nhau', hinh: 'traiTim', gio: 3, vi: 'đó là một lời chúc.', goi: 'Đây là điều một bạn đang nghĩ.' },
    { ten: 'Bạn lớp trưởng', hinh: 'nguoi', gio: 1, vi: 'bạn ấy là thành viên của lớp.', goi: 'Đây là một người.' },
    { ten: 'Buổi trồng cây đầu năm', hinh: 'cayXanh', gio: 2, vi: 'đó là một buổi làm việc chung.', goi: 'Đây là một việc cả lớp cùng làm.' },
  ],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === 3) return moChoi<Canh>(BO_THE, p)
  if (p.buoc === 0) return moKe(VE)
  if (p.buoc === 1)
    return moKe<Canh>([
      p.kieu === 0
        ? { ...nen, van: true, so: 4, mo: 15, noi: -2, nhan: 'Đoạn văn', chu: 'Đủ ý, nhưng phải đọc cả đoạn mới tìm ra nơi cắm trại.' }
        : { ...nen, so: 4, mo: 15, noi: 2, nhan: 'Sơ đồ', chu: 'Đi theo nhánh "Hoạt động" là thấy ngay: trại Ba Vì.' },
    ])
  const n = daMo(p.mo)
  return moKe<Canh>([{ ...nen, cham: true, so: 4, mo: p.mo, noi: -2, nhan: `Đã mở ${n}/4`, chu: n === 0 ? 'Bốn nhánh đang gập lại. Bấm vào một nhánh lớn để mở.' : n < 4 ? 'Phần mềm cho gập và mở nhánh, nhờ vậy sơ đồ lớn vẫn gọn. Bấm tiếp nhé.' : 'Cả sơ đồ đã mở. Bấm lần nữa vào một nhánh thì nhánh đó gập lại.' }])
}
