// Model: quy trình phát triển phần mềm, tin học trong các nghề, nhóm nghề quản trị, bình đẳng giới. Thuần TS, không React/DOM.
// Nguồn: Tin học 9, Kết nối tri thức, Bài 17 "Tin học và thế giới nghề nghiệp" (trang 87–90); Tin học 8, Bài 16 (91–94); Tin học 10, Bài 33, 34; Tin học 11, Bài 16 (77–80); Tin học 12, Bài 19, 20, 21. (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Quy trình lấy theo Tin học 10 Bài 34. Ada Lovelace công bố thuật toán cho máy phân tích của Babbage năm 1843; Grace Hopper viết trình biên dịch A-0 năm 1952.
import { type KeVaChoi, moChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const QUY_TRINH = [
  { ten: 'Khảo sát', hinh: 'hopChat', viec: 'Gặp khách hàng: cô thư viện muốn mượn trả sách bằng điện thoại.' },
  { ten: 'Phân tích', hinh: 'timKiem', viec: 'Ghi rõ phần mềm phải làm được những gì, ai dùng, dùng lúc nào.' },
  { ten: 'Thiết kế', hinh: 'thietKe', viec: 'Vẽ giao diện, sắp xếp dữ liệu, chia phần mềm thành từng phần.' },
  { ten: 'Lập trình', hinh: 'banPhim', viec: 'Lập trình viên viết mã theo bản thiết kế.' },
  { ten: 'Kiểm thử', hinh: 'canhBao', viec: 'Người kiểm thử cố tình tìm lỗi trước khi khách gặp phải.' },
  { ten: 'Chuyển giao', hinh: 'tenLua', viec: 'Cài đặt, nhập dữ liệu ban đầu, hướng dẫn cô thư viện dùng.' },
  { ten: 'Bảo trì', hinh: 'banhRang', viec: 'Sửa lỗi mới phát hiện, thêm tính năng khi khách cần.' },
] as const
export const NGHE = [
  { ten: 'Bác sĩ', hinh: 'bacSi', dung: 'Bệnh án điện tử', hinh2: 'vanBan', viec: 'Xem phim chụp trên máy, tra cứu bệnh án, tư vấn cho người bệnh ở xa.' },
  { ten: 'Nông dân', hinh: 'cayXanh', dung: 'Cảm biến độ ẩm', hinh2: 'camBien', viec: 'Cảm biến báo đất khô thì tự tưới. Bán nông sản qua mạng.' },
  { ten: 'Kiến trúc sư', hinh: 'nha', dung: 'Phần mềm vẽ nhà', hinh2: 'thietKe', viec: 'Vẽ nhà trên máy, xem trước ngôi nhà từ mọi phía.' },
  { ten: 'Giáo viên', hinh: 'baiHoc', dung: 'Bài giảng số', hinh2: 'phim', viec: 'Soạn bài trình chiếu, dạy trực tuyến, chấm bài trên máy.' },
  { ten: 'Nhạc sĩ', hinh: 'nhac', dung: 'Phần mềm thu âm', hinh2: 'micro', viec: 'Thu âm, trộn tiếng nhiều nhạc cụ ngay trên máy tính.' },
  { ten: 'Bán hàng', hinh: 'tien', dung: 'Bảng tính', hinh2: 'bieuDo', viec: 'Theo dõi hàng tồn, vẽ biểu đồ doanh thu, bán hàng trực tuyến.' },
] as const
export const NHAN_VAT = [
  { ten: 'Ada Lovelace', nam: '1843', chu: 'Công bố thuật toán viết cho máy của Babbage, được coi là lập trình viên đầu tiên.' },
  { ten: 'Grace Hopper', nam: '1952', chu: 'Làm ra trình biên dịch đầu tiên, giúp viết chương trình bằng chữ thay vì dãy số.' },
  { ten: 'Bạn', nam: '20??', chu: 'Nam hay nữ đều làm được nghề tin học. Cần đam mê, kiên trì và tự học.' },
] as const
export interface Canh extends LoiKe {
  loai: 'quy-trinh' | 'nghe' | 'nguoi'
  i: number
  phu?: PhuKe
}
export const BO_THE: BoThe = {
  hoi: 'Gặp chuyện này thì gọi ai?',
  gio: ['Sửa chữa máy tính', 'Quản trị mạng', 'Quản trị CSDL', 'An ninh mạng'],
  the: [
    { ten: 'Máy không lên nguồn', hinh: 'manHinh', gio: 0, vi: 'tìm linh kiện hỏng để sửa hoặc thay.', goi: 'Hỏng ở chính chiếc máy.' },
    { ten: 'Cả phòng mất Wi-Fi', hinh: 'wifi', gio: 1, vi: 'lắp đặt, cấu hình và theo dõi thiết bị mạng.', goi: 'Mọi máy trong phòng đều bị, không riêng máy nào.' },
    { ten: 'Khôi phục dữ liệu điểm', hinh: 'bang', gio: 2, vi: 'sao lưu, phục hồi và phân quyền cơ sở dữ liệu.', goi: 'Dữ liệu điểm nằm trong cơ sở dữ liệu.' },
    { ten: 'Trang web bị tấn công', hinh: 'khien', gio: 3, vi: 'phát hiện, ngăn chặn tấn công và vá lỗ hổng.', goi: 'Có kẻ xấu đang tìm cách phá.' },
    { ten: 'Lắp thêm RAM', hinh: 'ram', gio: 0, vi: 'nâng cấp phần cứng là việc của nghề này.', goi: 'RAM là một linh kiện trong máy.' },
    { ten: 'Cấp quyền xem điểm', hinh: 'chiaKhoa', gio: 2, vi: 'mỗi người chỉ được xem đúng phần dữ liệu của mình.', goi: 'Điểm được lưu ở đâu?' },
  ],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === 2) return moChoi<Canh>(BO_THE, p)
  if (p.buoc === 1) return moKe<Canh>([{ loai: 'nghe', i: p.ng, nhan: NGHE[p.ng].ten, chu: NGHE[p.ng].viec }])
  if (p.buoc === 3) return moKe<Canh>([{ loai: 'nguoi', i: p.nu, nhan: NHAN_VAT[p.nu].ten, chu: NHAN_VAT[p.nu].chu }])
  const buoc = QUY_TRINH.map((q) => q.ten)
  return moKe(QUY_TRINH.map((q, i): Canh => ({ loai: 'quy-trinh', i, nhan: q.ten, chu: q.viec, phu: { buoc: { buoc, dang: i + 1 } } })))
}
