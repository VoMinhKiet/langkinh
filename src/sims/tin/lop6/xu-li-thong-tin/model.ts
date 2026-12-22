// Model: thông tin, dữ liệu, vật mang tin; bốn hoạt động xử lí thông tin ở người và máy tính. Thuần TS, không React/DOM.
// Nguồn: Tin học 6, Kết nối tri thức, Bài 1 "Thông tin và dữ liệu" (trang 5–7), Bài 2 "Xử lí thông tin" (trang 8–11).
// (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): vẽ bốn hoạt động lần lượt; thực tế chúng diễn ra gần như cùng lúc và lặp lại liên tục.
import { moChoi, moKe, type KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { duLieu: 0, bonViec: 1, may: 2, xep: 3 }
export const VIEC = ['Thu nhận', 'Lưu trữ', 'Xử lí', 'Truyền'] as const

export interface Canh extends LoiKe {
  loai: 'duong' | 'nguoi' | 'may'
  /** 0 đỏ, 1 xanh. */
  den: number
  /** Việc đang diễn ra (0–3); −1 là chưa, 4 là đã xong cả bốn. */
  viec: number
  /** Cảnh qua đường: mức hiểu 0 chỉ có đèn, 1 mắt nhìn thấy, 2 hiểu ra, 3 hành động. */
  muc: number
}

/** Chữ trên hình, theo cảnh. */
export const CHU = {
  vatMang: 'Vật mang tin',
  duLieu: ['Dữ liệu: đèn màu đỏ', 'Dữ liệu: đèn màu xanh'],
  thongTin: ['Phải đứng lại chờ!', 'Được sang đường!'],
  nguoi: ['Mắt nhìn', 'Trí nhớ', 'Bộ não', 'Chân sút'],
  may: ['Thiết bị vào', 'Bộ nhớ', 'Bộ xử lí', 'Thiết bị ra'],
  phep: ['7 + 8', '7 + 8', '7 + 8 = 15', '15'],
}

const QUA_DUONG = (den: number): Canh[] => {
  const nen = { loai: 'duong' as const, den, viec: -1 }
  return [
    { ...nen, muc: 0, nhan: 'Cột đèn', chu: 'Đèn tín hiệu là vật mang tin: nó giữ dữ liệu cho mọi người cùng nhìn.' },
    { ...nen, muc: 1, nhan: 'Dữ liệu', chu: `Mắt bạn nhỏ thấy ${den ? 'hình người màu xanh' : 'hình người màu đỏ'}. Màu sắc đó là dữ liệu.` },
    { ...nen, muc: 2, nhan: 'Thông tin', chu: den ? 'Nhờ dữ liệu, bạn hiểu ra: được phép sang đường. Điều hiểu ra là thông tin.' : 'Nhờ dữ liệu, bạn hiểu ra: phải đứng lại chờ. Điều hiểu ra là thông tin.' },
    { ...nen, muc: 3, nhan: 'Quyết định', chu: den ? 'Có thông tin, bạn bước sang đường an toàn.' : 'Có thông tin, bạn đứng yên trên vỉa hè. Thông tin giúp ta chọn đúng.' },
  ]
}
const NGUOI: Canh[] = [
  { nhan: 'Sút bóng', chu: 'Một cầu thủ nhí sắp sút phạt. Cơ thể bạn ấy đang xử lí thông tin.', viec: -1 },
  { nhan: 'Thu nhận', chu: 'Mắt nhìn quả bóng, khung thành và thủ môn: thu nhận thông tin.', viec: 0 },
  { nhan: 'Lưu trữ', chu: 'Bộ não ghi nhớ vị trí của thủ môn và cách sút đã tập: lưu trữ thông tin.', viec: 1 },
  { nhan: 'Xử lí', chu: 'Bộ não suy nghĩ rồi chọn góc trống bên phải: xử lí thông tin.', viec: 2 },
  { nhan: 'Truyền', chu: 'Bộ não ra lệnh cho đôi chân: truyền thông tin. Chân sút bóng!', viec: 3 },
  { nhan: 'Đủ bốn việc', chu: 'Thu nhận, lưu trữ, xử lí, truyền: đó là quá trình xử lí thông tin.', viec: 4 },
].map((c) => ({ ...c, loai: 'nguoi' as const, den: 0, muc: 0 }))
const MAY: Canh[] = [
  { nhan: 'Bốn thành phần', chu: 'Máy tính cũng xử lí thông tin nhờ bốn thành phần.', viec: -1 },
  { nhan: 'Thiết bị vào', chu: 'Gõ 7 + 8 trên bàn phím. Thiết bị vào thu nhận thông tin, giống như mắt và tai.', viec: 0 },
  { nhan: 'Bộ nhớ', chu: 'Hai số 7 và 8 được cất trong bộ nhớ để dùng dần.', viec: 1 },
  { nhan: 'Bộ xử lí', chu: 'Bộ xử lí tính 7 + 8 = 15, giống như bộ não suy nghĩ.', viec: 2 },
  { nhan: 'Thiết bị ra', chu: 'Màn hình hiện số 15. Thiết bị ra đưa kết quả tới người dùng.', viec: 3 },
  { nhan: 'Nhanh và bền', chu: 'Máy tính nhanh, nhớ nhiều, không biết mệt, nhưng chỉ làm theo lệnh của con người.', viec: 4 },
].map((c) => ({ ...c, nhan: c.nhan === 'Bốn thành phần' ? 'Máy tính' : c.nhan, loai: 'may' as const, den: 0, muc: 0 }))

export const BO_THE: BoThe = {
  hoi: 'Việc này thuộc hoạt động nào trong quá trình xử lí thông tin?',
  gio: VIEC,
  the: [
    { ten: 'Nghe cô giảng bài', hinh: 'baiHoc', gio: 0, vi: 'tai nhận lời giảng từ bên ngoài.', goi: 'Thông tin đang đi từ ngoài vào hay từ trong ra?' },
    { ten: 'Ghi bài vào vở', hinh: 'vanBan', gio: 1, vi: 'chữ trong vở giữ lại thông tin để sau này xem.', goi: 'Ghi lại để làm gì?' },
    { ten: 'Tính nhẩm một phép toán', hinh: 'den', gio: 2, vi: 'từ các số đã biết, bộ não tìm ra kết quả mới.', goi: 'Có kết quả mới được tạo ra không?' },
    { ten: 'Kể chuyện cho bạn nghe', hinh: 'hopChat', gio: 3, vi: 'thông tin đi từ mình sang bạn.', goi: 'Thông tin đang đi tới ai?' },
    { ten: 'Chụp ảnh rồi cất trong thẻ nhớ', hinh: 'theNho', gio: 1, vi: 'thẻ nhớ giữ ảnh lại, đó là vật mang tin.', goi: 'Chú ý chữ "cất".' },
    { ten: 'Xem dự báo thời tiết', hinh: 'mua', gio: 0, vi: 'mắt và tai nhận bản tin.', goi: 'Bạn đang nhận tin hay đang gửi tin?' },
    { ten: 'Chọn áo mưa vì trời sắp mưa', hinh: 'nguoi', gio: 2, vi: 'từ bản tin thời tiết, bạn suy ra việc cần làm.', goi: 'Đây là kết quả của việc suy nghĩ.' },
    { ten: 'Gửi thư cho ông bà', hinh: 'email', gio: 3, vi: 'thông tin đi từ mình tới ông bà.', goi: 'Thông tin đang đi tới ai?' },
  ],
}

export const init = (p: Params): KeVaChoi<Canh> => (p.buoc === BUOC.xep ? moChoi<Canh>(BO_THE, p) : moKe([QUA_DUONG(p.den), NGUOI, MAY][p.buoc]))
