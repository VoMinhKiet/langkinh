// Model: địa chỉ thư điện tử, đường đi của thư qua hai máy chủ, thư đáng ngờ và năm quy tắc an toàn. Thuần TS, không React/DOM.
// Nguồn: Tin học 6, Kết nối tri thức, Bài 8 "Thư điện tử" (trang 32–36) và Bài 9 "An toàn thông tin trên Internet" (trang 37–41). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Địa chỉ thư dùng tên miền example.com, example.net: hai tên dành riêng cho ví dụ, không phải của ai.
// ĐƠN GIẢN HÓA (ghi trong content.md): Internet vẽ thành một quả cầu; thật ra thư đi qua nhiều thiết bị và được chia nhỏ (học ở lớp 12).
import { type KeVaChoi, moChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const DIA_CHI = { ten: 'an.nguyen', may: 'example.com' }
export const CHU = {
  dangNhap: 'Tên đăng nhập\n(bạn tự chọn)',
  acong: 'Đọc là\n"a còng"',
  mayChu: 'Máy chủ thư\n(nhà cung cấp đặt)',
  matKhau: 'Mật khẩu: chỉ mình bạn biết',
  tram: ['An', 'Máy chủ\nthư của An', 'Internet', 'Máy chủ\nthư của Bình', 'Bình'],
  thu: ['Tới: binh.le@example.net', 'Chủ đề: Tập văn nghệ', 'Chiều nay 3 giờ nhé!'],
  tat: 'Máy đang tắt',
  doc: 'Có thư của An này!',
}
export interface Canh extends LoiKe {
  loai: 'dia-chi' | 'gui'
  /** dia-chi: phần đang nói tới (0 cả địa chỉ, 1 tên, 2 a còng, 3 máy chủ, 4 mật khẩu). gui: thư đang ở trạm nào. */
  o: number
  mo: boolean
}
const DIA: Canh[] = [
  { o: 0, nhan: 'Địa chỉ thư', chu: 'Muốn gửi thư điện tử, phải biết địa chỉ thư của người nhận.' },
  { o: 1, nhan: 'Phần trước @', chu: 'Tên đăng nhập do bạn tự chọn khi đăng kí tài khoản.' },
  { o: 2, nhan: 'Dấu @', chu: 'Địa chỉ thư nào cũng có đúng một dấu @, ngăn hai phần với nhau.' },
  { o: 3, nhan: 'Phần sau @', chu: 'Địa chỉ của máy chủ thư, do nhà cung cấp dịch vụ quy định.' },
  { o: 4, nhan: 'Mật khẩu', chu: 'Địa chỉ thì cho bạn bè biết được. Mật khẩu thì tuyệt đối giữ kín.' },
].map((c) => ({ ...c, loai: 'dia-chi' as const, mo: false }))
function gui(mo: boolean): Canh[] {
  const nen = { loai: 'gui' as const, mo }
  return [
    { ...nen, o: 0, nhan: 'Soạn thư', chu: 'An ghi địa chỉ người nhận, chủ đề, nội dung rồi bấm Gửi.' },
    { ...nen, o: 1, nhan: 'Máy chủ của An', chu: 'Thư tới máy chủ thư của An trước. Máy chủ đọc phần sau dấu @ để biết gửi đi đâu.' },
    { ...nen, o: 2, nhan: 'Trên Internet', chu: 'Thư chạy qua Internet tới máy chủ mang tên example.net.' },
    { ...nen, o: 3, nhan: mo ? 'Vào hộp thư' : 'Nằm chờ', chu: mo ? 'Thư vào hộp thư đến của Bình, nằm trên máy chủ.' : 'Máy của Bình đang tắt. Không sao, thư nằm chờ trên máy chủ, không bị mất.' },
    { ...nen, mo: true, o: 4, nhan: 'Bình đọc thư', chu: mo ? 'Bình đang mở máy nên thấy thư gần như ngay lập tức.' : 'Tối đến, Bình mở máy, đăng nhập và thấy thư của An.' },
  ].map((c) => (c.nhan.length > 13 ? { ...c, nhan: 'Máy chủ An' } : c))
}
export const BO_THU: BoThe = {
  hoi: 'Bức thư này an toàn hay đáng ngờ?',
  gio: ['Mở đọc được', 'Đáng ngờ, không mở'],
  the: [
    { ten: 'Bạn cùng lớp gửi lịch tập văn nghệ', hinh: 'email', gio: 0, vi: 'người gửi là người quen và nội dung đúng việc lớp đang làm.', goi: 'Bạn có biết người gửi không?' },
    { ten: 'Bạn trúng thưởng xe đạp! Bấm vào đây', hinh: 'canhBao', gio: 1, vi: 'không tham gia gì mà báo trúng thưởng là cách lừa quen thuộc.', goi: 'Bạn có tham gia cuộc thi nào đâu?' },
    { ten: 'Gửi mật khẩu để giữ tài khoản', hinh: 'matKhau', gio: 1, vi: 'nhà cung cấp dịch vụ không bao giờ hỏi mật khẩu qua thư.', goi: 'Ai được biết mật khẩu của bạn?' },
    { ten: 'Cô chủ nhiệm nhắc họp phụ huynh', hinh: 'baiHoc', gio: 0, vi: 'địa chỉ của cô đã lưu sẵn, nội dung bình thường.', goi: 'Địa chỉ này đã lưu từ trước.' },
    { ten: 'Người lạ gửi tệp anh_vui.exe', hinh: 'virus', gio: 1, vi: 'tệp đính kèm từ người lạ có thể chứa virus.', goi: 'Người lạ gửi tệp chạy được thì có đáng tin?' },
  ],
}
export const BO_QUY_TAC: BoThe = {
  hoi: 'Tình huống này liên quan tới quy tắc nào?',
  gio: ['Giữ an toàn', 'Không gặp gỡ', 'Không chấp nhận', 'Kiểm tra tin cậy', 'Nói ra'],
  the: [
    { ten: 'Bạn trên mạng hỏi địa chỉ nhà và số điện thoại', hinh: 'banDo', gio: 0, vi: 'thông tin cá nhân phải giữ kín.', goi: 'Bạn ấy đang xin thông tin gì của mình?' },
    { ten: 'Người mới quen qua mạng rủ ra công viên', hinh: 'nguoi', gio: 1, vi: 'không đi gặp người chỉ quen qua mạng.', goi: 'Bạn đã biết mặt người đó chưa?' },
    { ten: 'Người lạ gửi liên kết "xem ảnh bạn nè"', hinh: 'lienKet', gio: 2, vi: 'không mở liên kết và tệp từ người lạ.', goi: 'Bấm vào thì có thể nhiễm virus.' },
    { ten: 'Tin đồn: ngày mai toàn tỉnh nghỉ học', hinh: 'bao', gio: 3, vi: 'xem trang của trường hoặc hỏi thầy cô rồi mới tin.', goi: 'Tin này lấy từ đâu ra?' },
    { ten: 'Có người nhắn tin đe dọa', hinh: 'hopChat', gio: 4, vi: 'kể ngay với bố mẹ, thầy cô hoặc người mình tin cậy.', goi: 'Bạn có nên giữ kín một mình không?' },
  ],
}
export const init = (p: Params): KeVaChoi<Canh> => (p.buoc === 2 ? moChoi<Canh>(BO_THU, p) : p.buoc === 3 ? moChoi<Canh>(BO_QUY_TAC, p) : moKe(p.buoc === 0 ? DIA : gui(p.may === 1)))
