// Model: bốn tính chất của thông tin có chất lượng, đánh giá nguồn tin, đính kèm dữ liệu vào sơ đồ tư duy. Thuần TS, không React/DOM.
// Nguồn: Tin học 9, Kết nối tri thức, Bài 2 "Thông tin trong giải quyết vấn đề" (trang 9–11), Bài 3 "Thực hành: Đánh giá chất lượng thông tin" (12–14), Bài 7 "Trình bày thông tin trong trao đổi và hợp tác" (27–29), Bài 8 (30–33). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Bốn tính chất theo SGK: tính chính xác, tính mới, tính đầy đủ, tính sử dụng được. Tình huống, tên trường và các con số do bài tự đặt.
import { type KeVaChoi, moChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const TINH = ['Chính xác', 'Mới', 'Đầy đủ', 'Sử dụng được'] as const
export const CHU = { truong: 'Trường THPT Hoa Sen', dich: 'Chọn trường', dinhKem: ['Hình ảnh', 'Tệp văn bản', 'Liên kết', 'Ghi chú'] }
export interface Canh extends LoiKe {
  loai: 'chon' | 'danh-gia' | 'so-do'
  /** Chữ trên tờ tin An cầm. */
  tin?: string
  ket?: string
  vui?: boolean
  ng?: number
  /** Kết quả từng tiêu chí, theo thứ tự TINH; chỉ gồm các tiêu chí đã chấm. */
  cham?: readonly boolean[]
  dk?: number
}
export const NGUON = [
  { ten: 'Trang web của trường', hinh: 'manHinh', dat: [true, true, true, true], vi: ['có tên trường, có người chịu trách nhiệm', 'cập nhật năm nay', 'có chỉ tiêu, lịch, hồ sơ', 'có số điện thoại, bản đồ'] },
  { ten: 'Bài đăng của người lạ', hinh: 'hopChat', dat: [false, true, false, false], vi: ['không rõ tác giả, không dẫn nguồn', 'mới đăng hôm qua', 'chỉ khen, không có số liệu', 'không biết phải làm gì tiếp'] },
  { ten: 'Tờ rơi năm ngoái', hinh: 'vanBan', dat: [true, false, true, false], vi: ['do trường in', 'chỉ tiêu và lịch đã đổi', 'có đủ các mục cần biết', 'lịch cũ nên không làm theo được'] },
] as const
const TIN = [
  { tin: 'Nộp hồ sơ: 1–5/6\nĐiện thoại, địa chỉ', ket: 'Nộp đúng hạn', chu: 'Tin chính xác, mới, đầy đủ, dùng được ngay. An nộp hồ sơ đúng hạn.' },
  { tin: 'Nghe đồn: trường\nkhông cần thi', ket: 'Không ôn thi', chu: 'Tin không chính xác. An không ôn thi, tới nơi mới biết trường có thi tuyển.' },
  { tin: 'Năm ngoái:\nnộp tới 20/6', ket: 'Trễ hạn nộp', chu: 'Tin từng đúng nhưng đã cũ. Năm nay hạn nộp sớm hơn, An tới thì hết hạn.' },
  { tin: 'Hồ sơ gồm\nđơn và học bạ', ket: 'Phải về lấy thêm', chu: 'Tin thiếu mất giấy khai sinh. An phải quay về nhà lấy.' },
  { tin: 'Bản chụp mờ,\nkhông đọc được', ket: 'Không dùng được', chu: 'Tin có đúng tới mấy mà không đọc được thì cũng không giúp gì.' },
]
export const NHANH = [
  { ten: 'Khung cảnh', hinh: 'anh', chu: 'Nhánh "Khung cảnh" gắn hình ảnh: người xem hình dung ngay ngôi trường.' },
  { ten: 'Chỉ tiêu', hinh: 'vanBan', chu: 'Nhánh "Chỉ tiêu" gắn tệp văn bản: ai cần số liệu chi tiết thì mở ra đọc.' },
  { ten: 'Trang web', hinh: 'lienKet', chu: 'Nhánh "Trang web" gắn liên kết: bấm là tới nguồn tin gốc để kiểm tra.' },
  { ten: 'Ý kiến', hinh: 'hopChat', chu: 'Nhánh "Ý kiến" gắn ghi chú: mỗi bạn trong nhóm góp thêm một ý.' },
] as const
export const BO_THE: BoThe = {
  hoi: 'Thông tin này chưa đạt tính chất nào?',
  gio: ['Chính xác', 'Mới', 'Đầy đủ', 'Dùng được'],
  the: [
    { ten: 'Số điện thoại đã đổi', hinh: 'dongHo', gio: 1, vi: 'trước đây đúng nhưng nay đã thay đổi mà chưa cập nhật.', goi: 'Trước đây tin này từng đúng.' },
    { ten: 'Trái Đất hình vuông', hinh: 'quaCau', gio: 0, vi: 'sai so với sự thật, chưa bao giờ đúng.', goi: 'So với sự thật thì sao?' },
    { ten: 'Lịch thi quên ghi phòng', hinh: 'lich', gio: 2, vi: 'thiếu phòng thi nên chưa biết phải tới đâu.', goi: 'Bạn còn phải hỏi thêm điều gì?' },
    { ten: 'Bài viết tiếng nước lạ', hinh: 'vanBan', gio: 3, vi: 'không đọc hiểu được nên không dùng được.', goi: 'Tin có thể đúng, nhưng bạn làm gì được với nó?' },
    { ten: 'Dự báo mưa tuần trước', hinh: 'mua', gio: 1, vi: 'không cho biết hôm nay có mưa hay không.', goi: 'Hôm nay còn dùng tin này được không?' },
    { ten: 'Tin mời, không ghi giờ', hinh: 'email', gio: 2, vi: 'thiếu giờ thì không biết lúc nào tới.', goi: 'Bạn còn phải hỏi thêm điều gì?' },
  ],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === 3) return moChoi<Canh>(BO_THE, p)
  if (p.buoc === 2) return moKe<Canh>([{ loai: 'so-do', dk: p.dk, nhan: CHU.dinhKem[p.dk], chu: NHANH[p.dk].chu }])
  if (p.buoc === 1) {
    const n = NGUON[p.ng]
    const dat = n.dat.filter(Boolean).length
    return moKe<Canh>([
      { loai: 'danh-gia', ng: p.ng, cham: [], nhan: 'Nguồn tin', chu: `${n.ten}. Ta chấm lần lượt bốn tính chất.` },
      ...TINH.map((t, i): Canh => ({ loai: 'danh-gia', ng: p.ng, cham: n.dat.slice(0, i + 1), nhan: t, chu: `${n.dat[i] ? 'Đạt' : 'Chưa đạt'}: ${n.vi[i]}.` })),
      { loai: 'danh-gia', ng: p.ng, cham: n.dat, nhan: `Đạt ${dat}/4`, chu: dat === 4 ? 'Nên dựa vào nguồn này. Dù vậy vẫn nên so với một nguồn khác.' : 'Chưa nên quyết định chỉ dựa vào nguồn này. Hãy tìm thêm nguồn khác.' },
    ])
  }
  const t = TIN[p.tin]
  return moKe<Canh>([
    { loai: 'chon', tin: t.tin, nhan: 'An có tin này', chu: 'An sắp vào lớp 10 và tìm hiểu cách nộp hồ sơ. Bấm Tiến xem chuyện gì xảy ra.' },
    { loai: 'chon', tin: t.tin, ket: t.ket, vui: p.tin === 0, nhan: ['Suôn sẻ', 'Tin sai', 'Tin cũ', 'Tin thiếu', 'Khó dùng'][p.tin], chu: t.chu },
  ])
}
