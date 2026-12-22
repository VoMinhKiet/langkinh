// Model: quyền chia sẻ tệp, lọc thư theo nhãn, nhận biết lừa đảo. Thuần TS, không React/DOM.
// Nguồn: Tin học 11, Kết nối tri thức, Bài 6 "Lưu trữ và chia sẻ tệp tin trên Internet" (trang 32–35), Bài 7 "Thực hành tìm kiếm thông tin trên Internet" (36–38), Bài 8 "Thực hành nâng cao sử dụng thư điện tử và mạng xã hội" (39–42), Bài 9 "Giao tiếp an toàn trên Internet" (43–48). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Người, thư và tin nhắn trong bài đều là hư cấu. Ba nguyên tắc: chậm lại, kiểm tra ngay, dừng lại không gửi (SGK, Bài 9).
import { type KeVaChoi, moChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { chiaSe: 0, loc: 1, ngo: 2, tien: 3 }
export const VIEC = ['Xem', 'Nhận xét', 'Sửa']
export const QUYEN = ['Người xem', 'Người nhận xét', 'Người chỉnh sửa']
/** Quyền cao hơn thì gồm cả các quyền thấp hơn. */
export const duocLam = (quyen: number, viec: number): boolean => viec <= quyen
export interface ThuMail { ten: string; tu: string; chuDe: string; dinhKem: boolean }
export const THU: ThuMail[] = [
  { ten: 'Cô Lan', tu: 'colan@truonghoc.vn', chuDe: 'Bài tập tuần 5', dinhKem: true },
  { ten: 'Cửa hàng', tu: 'tin@cuahang.vn', chuDe: 'Giảm giá 50%', dinhKem: false },
  { ten: 'Bạn Minh', tu: 'minh@thu.vn', chuDe: 'Hỏi bài tập', dinhKem: false },
  { ten: 'Thư viện', tu: 'thuvien@truonghoc.vn', chuDe: 'Sách sắp đến hạn', dinhKem: false },
  { ten: 'Bạn Hà', tu: 'ha@thu.vn', chuDe: 'Ảnh dã ngoại', dinhKem: true },
]
export const khop = (t: ThuMail, loc: number): boolean => [t.tu.endsWith('truonghoc.vn'), t.chuDe.toLowerCase().includes('bài tập'), t.dinhKem][loc]
export const NHAN = ['Trường học', 'Bài tập', 'Có tệp']
export const CHU = { an: 'An', binh: 'Bình', hop: 'Hộp thư', coTep: ' [tệp]', nhan: (l: number) => `Nhãn: ${NHAN[l]}`, la: 'Tài khoản tên "Hà"', em: 'Bạn', that: 'Hà thật', xin: 'Mình kẹt tiền, chuyển gấp nhé!', goi: 'Hà ơi, cậu vừa nhắn à?', khong: 'Không, tớ bị mất tài khoản!', tien: 'Tiền' }
export interface Canh extends LoiKe {
  loai: 'chiaSe' | 'loc' | 'tien'
  i: number
}
export const BO_THE: BoThe = {
  hoi: 'Tin này bình thường hay đáng ngờ?',
  gio: ['Bình thường', 'Đáng ngờ'],
  the: [
    { ten: 'Bạn trúng xe, đóng phí để nhận!', hinh: 'qua', gio: 1, vi: 'không chơi mà lại trúng, còn bắt đóng tiền trước.', goi: 'Bạn có tham gia trò nào không?' },
    { ten: 'Nhóm lớp nhắc nộp bài', hinh: 'nhom', gio: 0, vi: 'đúng nhóm quen, không đòi tiền hay mật khẩu.', goi: 'Tin này có đòi tiền hay mật khẩu không?' },
    { ten: 'Ngân hàng xin mã OTP', hinh: 'matKhau', gio: 1, vi: 'ngân hàng thật không bao giờ hỏi mã OTP hay mật khẩu.', goi: 'Mã OTP có được đưa cho ai không?' },
    { ten: 'Tài khoản sắp bị khóa, bấm ngay!', hinh: 'canhBao', gio: 1, vi: 'dọa và giục để mình bấm vào trang giả.', goi: 'Vì sao họ giục bạn bấm ngay?' },
    { ten: 'Thư viện báo hạn trả sách', hinh: 'sach', gio: 0, vi: 'đúng việc mình đang làm, không yêu cầu gì lạ.', goi: 'Bạn có đang mượn sách không?' },
  ],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === BUOC.ngo) return moChoi<Canh>(BO_THE, p)
  if (p.buoc === BUOC.chiaSe)
    return moKe<Canh>(([
      ['Tải lên', 'An đưa bài nhóm lên ổ đĩa trực tuyến. Máy nào có mạng cũng mở được.'],
      ['Chia sẻ', `An mời Bình với quyền ${QUYEN[p.quyen].toLowerCase()}.`],
      ...VIEC.map((v, k) => [`Bình ${v.toLowerCase()}`, duocLam(p.quyen, k) ? ['Bình mở được bài để đọc.', 'Bình ghi được lời góp ý bên lề, chữ của An còn nguyên.', 'Bình sửa thẳng vào bài. Ổ đĩa có lưu lịch sử để xem lại bản cũ.'][k] : ['', 'Quyền người xem chỉ để đọc, không ghi góp ý được.', p.quyen ? 'Người nhận xét chỉ góp ý bên lề, không sửa được bài.' : 'Quyền người xem không sửa được bài.'][k]]),
    ] as [string, string][]).map(([nhan, chu], i) => ({ loai: 'chiaSe', i, nhan, chu })))
  if (p.buoc === BUOC.loc) {
    const da = THU.filter((t) => khop(t, p.loc)).length
    return moKe<Canh>([
      { loai: 'loc', i: 0, nhan: 'Bộ lọc', chu: `Hộp thư có ${THU.length} thư lẫn lộn. Máy xét từng thư theo điều kiện bạn đặt.` },
      ...THU.map((t, k): Canh => ({ loai: 'loc', i: k + 1, nhan: t.ten, chu: `${[`Gửi từ ${t.tu}`, `Chủ đề: ${t.chuDe}`, t.dinhKem ? 'Có tệp đính kèm' : 'Không có tệp đính kèm'][p.loc]}. ${khop(t, p.loc) ? 'Khớp, dán nhãn.' : 'Không khớp, để yên.'}` })),
      { loai: 'loc', i: THU.length + 1, nhan: 'Xong', chu: `Đã dán nhãn ${da} thư. Lần sau chỉ cần bấm vào nhãn là thấy.` },
    ])
  }
  return moKe<Canh>((p.lam
    ? [['Tin lạ', 'Nửa đêm, tài khoản mang tên bạn Hà nhắn vay tiền gấp.'], ['Chậm lại', 'Giục gấp là dấu hiệu đáng ngờ. Bạn chưa trả lời vội.'], ['Kiểm tra', 'Bạn gọi điện thẳng cho Hà để hỏi.'], ['Dừng lại', 'Hà bị mất tài khoản! Bạn không gửi tiền, báo cho mọi người cùng biết.']]
    : [['Tin lạ', 'Nửa đêm, tài khoản mang tên bạn Hà nhắn vay tiền gấp.'], ['Vội vàng', 'Bạn chuyển tiền ngay, không hỏi lại.'], ['Bị lừa', 'Tiền vào tay kẻ xấu. Hà thật thì không biết gì cả.'], ['Bài học', 'Báo ngay cho người lớn, ngân hàng và công an. Lần sau nhớ chậm lại.']]
  ).map(([nhan, chu], i) => ({ loai: 'tien', i, nhan, chu })))
}
