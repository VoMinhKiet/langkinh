// Model: phân quyền theo nhóm người dùng, GRANT và REVOKE, sao lưu và phục hồi, xử lí sự cố. Thuần TS, không React/DOM.
// Nguồn: Tin học 11, Kết nối tri thức, Bài 14 mục 4 (trang 72), Bài 15 "Bảo mật và an toàn hệ cơ sở dữ liệu" (73–76), Bài 16 "Công việc quản trị cơ sở dữ liệu" (77–80); Tin học ứng dụng Bài 24 "Thực hành sao lưu dữ liệu" (113–116). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Bốn nhóm người dùng theo Hoạt động 1, Bài 15. Quyền cao gồm cả quyền thấp hơn. TODO-KIEMTRA: SGK có cho nhóm biên tập thêm dòng mới hay chỉ sửa và xóa.
// ĐƠN GIẢN HÓA (ghi trong content.md): bản sao lưu làm vào cuối ngày, sự cố xảy ra giữa ngày.
import { type KeVaChoi, moChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { quyen: 0, cap: 1, sao: 2, suCo: 3 }
export const VAI = ['Khách', 'Nhập liệu', 'Biên tập', 'Quản trị']
export const VIEC = ['Xem', 'Thêm', 'Sửa', 'Xóa', 'Tạo bảng']
const LENH = ['SELECT', 'INSERT', 'UPDATE', 'DELETE', 'CREATE, DROP']
/** Mỗi nhóm làm được tới việc thứ mấy. */
const TOI = [0, 1, 3, 4]
export const duocLam = (vai: number, viec: number): boolean => viec <= TOI[vai]
export const SO_NGAY = 14
export const banCuoi = (k: number, d: number): number => Math.floor((d - 1) / k) * k
/** Những ngày bị mất dữ liệu: sau bản sao lưu cuối cùng, tính cả ngày xảy ra sự cố. */
export const ngayMat = (k: number, d: number): number[] => Array.from({ length: d - banCuoi(k, d) }, (_, i) => banCuoi(k, d) + 1 + i)
export const CHU = { csdl: 'CSDL music', mod: 'Tài khoản mod', ngay: (n: number) => `Ngày ${n}`, sao: 'Bản sao lưu', rieng: '(nhacsi)', mat: 'mất', con: 'còn' }
export const CAP = ['GRANT SELECT, INSERT', '  ON music.* TO mod;', 'GRANT DELETE', '  ON music.nhacsi TO mod;', 'REVOKE DELETE', '  ON music.nhacsi FROM mod;']
export interface Canh extends LoiKe {
  loai: 'quyen' | 'cap' | 'sao'
  i: number
  /** Quyền của mod: 0 không, 1 có, 2 chỉ có trên bảng nhacsi. */
  co?: readonly number[]
  phu?: PhuKe
}
export const BO_THE: BoThe = {
  hoi: 'Gặp sự cố này thì đề phòng bằng cách nào?',
  gio: ['Bộ lưu điện (UPS)', 'Sao lưu định kì', 'Quy định tài khoản'],
  the: [
    { ten: 'Mất điện đột ngột', hinh: 'den', gio: 0, vi: 'UPS giữ máy chạy thêm một lúc để lưu và tắt an toàn.', goi: 'Cần nguồn điện dự phòng.' },
    { ten: 'Ổ đĩa bị hỏng', hinh: 'oCung', gio: 1, vi: 'có bản sao thì phục hồi được. Ổ quá tuổi thọ cũng nên thay.', goi: 'Dữ liệu còn ở đâu khác không?' },
    { ten: 'Dùng chung mật khẩu', hinh: 'matKhau', gio: 2, vi: 'mỗi người một tài khoản, tự giữ mật khẩu của mình.', goi: 'Đây là chuyện ý thức người dùng.' },
    { ten: 'Lỡ tay xóa cả bảng', hinh: 'thungRac', gio: 1, vi: 'lấy lại từ bản sao lưu gần nhất.', goi: 'Lấy lại bảng cũ từ đâu?' },
    { ten: 'Nhân viên cũ vẫn đăng nhập', hinh: 'nguoi', gio: 2, vi: 'phải thu hồi quyền ngay khi người đó nghỉ.', goi: 'Có nên để nguyên quyền không?' },
  ],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === BUOC.suCo) return moChoi<Canh>(BO_THE, p)
  if (p.buoc === BUOC.quyen) {
    const ok = duocLam(p.vai, p.viec)
    const bang = { dau: ['', ...VIEC], hang: VAI.map((v, i) => [v, ...VIEC.map((_, j) => (duocLam(i, j) ? '✓' : '–'))]), dang: p.vai }
    return moKe<Canh>([{ loai: 'quyen', i: 0, nhan: ok ? 'Cho qua' : 'Chặn lại', chu: `${VAI[p.vai]} xin ${VIEC[p.viec].toLowerCase()} (${LENH[p.viec]}). ${ok ? 'Quyền này có trong bảng phân quyền.' : 'Nhóm này không được cấp quyền đó.'}`, phu: { bang } }])
  }
  if (p.buoc === BUOC.cap)
    return moKe<Canh>(([
      ['Tài khoản mới', 'Tài khoản mod vừa tạo, chưa có quyền gì trên CSDL music.', 0, [0, 0, 0, 0]],
      ['Cấp quyền', 'GRANT cấp quyền xem và thêm trên mọi bảng của music (viết music.*).', 1, [1, 1, 0, 0]],
      ['Cấp thêm', 'Thêm quyền xóa, nhưng chỉ trên bảng nhacsi (viết music.nhacsi).', 3, [1, 1, 0, 2]],
      ['Thu hồi', 'REVOKE lấy lại quyền xóa trên bảng nhacsi. Các quyền khác vẫn còn.', 5, [1, 1, 0, 0]],
    ] as [string, string, number, number[]][]).map(([nhan, chu, dang, co], i) => ({ loai: 'cap', i, nhan, chu, co, phu: { ma: { dong: CAP, dang, thuong: true } } })))
  const [c, mat] = [banCuoi(p.k, p.d), ngayMat(p.k, p.d)]
  return moKe<Canh>([
    { loai: 'sao', i: 0, nhan: 'Lên lịch', chu: `Cứ ${p.k === 1 ? 'cuối mỗi ngày' : `cuối ngày thứ ${p.k}, ${2 * p.k}…`} thì chép toàn bộ dữ liệu ra ổ đĩa khác.` },
    { loai: 'sao', i: 1, nhan: 'Sự cố', chu: `Giữa ngày ${p.d}, ổ đĩa chính hỏng. Dữ liệu trên máy chủ mất hết.` },
    { loai: 'sao', i: 2, nhan: 'Phục hồi', chu: c ? `Lấy bản sao cuối ngày ${c}. Mất dữ liệu ${mat.length === 1 ? `của riêng ngày ${p.d}` : `từ ngày ${mat[0]} tới ngày ${p.d}`}.` : 'Chưa kịp sao lưu lần nào nên không lấy lại được gì.' },
  ])
}
