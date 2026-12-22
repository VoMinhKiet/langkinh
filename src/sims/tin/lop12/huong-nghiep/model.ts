// Model: tìm nguyên nhân hỏng máy theo từng bước kiểm tra, việc của nghề sửa chữa và nhóm nghề quản trị, tin học trong bốn lĩnh vực. Thuần TS, không React/DOM.
// Nguồn: Tin học 12, Kết nối tri thức, Bài 19 "Dịch vụ sửa chữa và bảo trì máy tính", 20 "Nhóm nghề quản trị thuộc ngành Công nghệ thông tin", 21 "Hội thảo hướng nghiệp". (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): mỗi ca hỏng chỉ có một nguyên nhân và vài bước kiểm tra; ngoài đời một biểu hiện có nhiều nguyên nhân.
// Ba nghề của nhóm quản trị lấy theo các câu hỏi trắc nghiệm Bài 20 trên vietjack.com (TODO-KIEMTRA: đối chiếu tên gọi trong sách giấy).
import { type KeVaChoi, moChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { benh: 0, choiSua: 1, choiQt: 2, noi: 3 }
export interface KiemTra { ten: string; hinh: 'nhom' | 'virus' | 'ram' | 'usb' | 'manHinh' | 'wifi' | 'banhRang' | 'hopChat' | 'den'; kq: string; chu: string; trung?: boolean }
export const BENH: readonly { bao: string; kiem: readonly KiemTra[]; sua: string; loi: string; phan: string }[] = [
  { bao: 'Máy tôi chạy chậm như rùa!', kiem: [{ ten: 'Mở quá nhiều phần mềm?', hinh: 'manHinh', kq: 'Không', chu: 'Đóng bớt rồi máy vẫn chậm. Không phải do mở nhiều phần mềm.' }, { ten: 'Có mã độc?', hinh: 'virus', kq: 'Không', chu: 'Quét cả máy, không thấy mã độc.' }, { ten: 'RAM quá ít?', hinh: 'ram', kq: 'Đúng', trung: true, chu: 'RAM chỉ có 2 GB, lúc nào cũng đầy. Đây là nguyên nhân.' }], sua: 'Lắp thêm RAM', loi: 'Lắp thêm RAM dung lượng lớn hơn. Máy chạy nhanh hẳn.', phan: 'phần cứng' },
  { bao: 'Bật máy mà màn hình tối đen!', kiem: [{ ten: 'Màn hình có điện?', hinh: 'den', kq: 'Có', chu: 'Đèn báo của màn hình vẫn sáng, vậy là có điện.' }, { ten: 'Cáp nối bị lỏng?', hinh: 'usb', kq: 'Đúng', trung: true, chu: 'Cáp nối từ máy tới màn hình bị lỏng. Đây là nguyên nhân.' }], sua: 'Cắm chặt cáp', loi: 'Cắm chặt cáp nối. Hình hiện lên ngay, không phải thay gì cả.', phan: 'phần cứng' },
  { bao: 'Tôi không vào được mạng!', kiem: [{ ten: 'Cả nhà mất mạng?', hinh: 'wifi', kq: 'Không', chu: 'Điện thoại vẫn vào được mạng. Vậy lỗi nằm ở chính máy này.' }, { ten: 'Wi-Fi đang tắt?', hinh: 'wifi', kq: 'Không', chu: 'Nút Wi-Fi đang bật, nhưng máy không thấy mạng nào.' }, { ten: 'Thiếu driver?', hinh: 'banhRang', kq: 'Đúng', trung: true, chu: 'Thiếu phần mềm điều khiển thiết bị mạng (driver). Đây là nguyên nhân.' }], sua: 'Cài lại driver', loi: 'Cài driver mới cho thiết bị mạng. Máy vào mạng được.', phan: 'phần mềm' },
  { bao: 'Quảng cáo lạ cứ tự hiện lên!', kiem: [{ ten: 'Mới cài gì lạ?', hinh: 'hopChat', kq: 'Có', chu: 'Khách kể hôm qua có cài một trò chơi tải từ trang lạ.' }, { ten: 'Có mã độc?', hinh: 'virus', kq: 'Đúng', trung: true, chu: 'Quét ra mã độc đi kèm trò chơi. Đây là nguyên nhân.' }], sua: 'Gỡ mã độc', loi: 'Gỡ mã độc, cập nhật phần mềm, dặn khách chỉ tải từ nơi tin cậy.', phan: 'phần mềm' },
]
export const LINH_VUC: readonly { ten: string; hinh: 'bacSi' | 'baiHoc' | 'tien' | 'phim'; chu: string; viec: readonly { ten: string; ngan: string; hinh: 'vanBan' | 'camera' | 'khien' | 'laptop' | 'dienThoai' | 'bieuDo' | 'matKhau' | 'anh' | 'troChoi' | 'nhac'; lam: string }[] }[] = [
  { ten: 'Bệnh viện', hinh: 'bacSi', chu: 'Bệnh viện cần bệnh án điện tử, máy chụp chiếu nối mạng và dữ liệu an toàn.', viec: [{ ten: 'Bệnh án điện tử', ngan: 'Bệnh án', hinh: 'vanBan', lam: 'Lập trình và quản trị phần mềm bệnh án, để bác sĩ tra cứu nhanh.' }, { ten: 'Ảnh chụp phim', ngan: 'Ảnh chụp', hinh: 'camera', lam: 'Lưu trữ ảnh chụp và làm phần mềm giúp bác sĩ xem ảnh.' }, { ten: 'Giữ kín dữ liệu', ngan: 'Giữ kín', hinh: 'khien', lam: 'Bảo mật thông tin người bệnh, chỉ người có quyền mới xem được.' }] },
  { ten: 'Trường học', hinh: 'baiHoc', chu: 'Trường học cần lớp học trực tuyến, phòng máy và sổ điểm điện tử.', viec: [{ ten: 'Lớp học trực tuyến', ngan: 'Lớp trực tuyến', hinh: 'laptop', lam: 'Xây dựng và vận hành phần mềm dạy, học, kiểm tra qua mạng.' }, { ten: 'Phòng máy', ngan: 'Phòng máy', hinh: 'dienThoai', lam: 'Lắp đặt, bảo trì máy tính, mạng và các thiết bị trình chiếu.' }, { ten: 'Sổ điểm điện tử', ngan: 'Sổ điểm', hinh: 'bieuDo', lam: 'Quản trị cơ sở dữ liệu điểm và phân quyền cho từng người.' }] },
  { ten: 'Ngân hàng', hinh: 'tien', chu: 'Ngân hàng cần ứng dụng chuyển tiền, chống lừa đảo và phân tích số liệu.', viec: [{ ten: 'Ứng dụng ngân hàng', ngan: 'Ứng dụng', hinh: 'dienThoai', lam: 'Thiết kế và lập trình ứng dụng để khách chuyển tiền trên điện thoại.' }, { ten: 'Chống lừa đảo', ngan: 'Chống lừa đảo', hinh: 'matKhau', lam: 'Theo dõi các giao dịch lạ, bảo vệ tài khoản của khách.' }, { ten: 'Phân tích số liệu', ngan: 'Số liệu', hinh: 'bieuDo', lam: 'Phân tích dữ liệu để hiểu nhu cầu và dự báo rủi ro.' }] },
  { ten: 'Làm phim, trò chơi', hinh: 'phim', chu: 'Ngành này cần đồ họa máy tính, trò chơi và nền tảng phát nội dung.', viec: [{ ten: 'Đồ họa, kĩ xảo', ngan: 'Đồ họa', hinh: 'anh', lam: 'Thiết kế hình ảnh, dựng phim, làm kĩ xảo bằng máy tính.' }, { ten: 'Trò chơi', ngan: 'Trò chơi', hinh: 'troChoi', lam: 'Lập trình trò chơi và sửa lỗi sau khi phát hành.' }, { ten: 'Nghe nhạc trực tuyến', ngan: 'Nghe nhạc', hinh: 'nhac', lam: 'Vận hành máy chủ để hàng triệu người cùng nghe, cùng xem.' }] },
]
export const CHU = { tho: 'Thợ sửa máy', khach: 'Khách', xong: 'Chạy tốt rồi, cảm ơn!', nguoi: 'Người làm tin học' }
export interface Canh extends LoiKe {
  loai: 'benh' | 'noi'
  /** Bắt bệnh: ca nào; đang kiểm tra bước nào (−1 là mới nghe khách); đã sửa xong. */
  b?: number
  k?: number
  sua?: boolean
  /** Lĩnh vực và việc đang nói (−1 là nói chung). */
  lv?: number
  v?: number
  phu?: PhuKe
}
function keBenh(p: Params): Canh[] {
  const B = BENH[p.benh]
  const c = { loai: 'benh' as const, b: p.benh }
  const phu = (n: number): PhuKe => ({ bang: { dau: ['Kiểm tra', 'Kết quả'], hang: [...B.kiem.map((k, i) => [k.ten, i < n ? k.kq : '...']), ['Cách sửa', n > B.kiem.length ? B.sua : '...']], dang: n - 1 } })
  return [
    { ...c, k: -1, nhan: 'Nghe khách', chu: 'Hỏi kĩ khách trước đã: hỏng từ khi nào, lúc đó đang làm gì.', phu: phu(0) },
    ...B.kiem.map((k, i): Canh => ({ ...c, k: i, nhan: k.trung ? 'Tìm ra rồi' : `Kiểm tra ${i + 1}`, chu: k.chu, phu: phu(i + 1) })),
    { ...c, k: B.kiem.length, sua: true, nhan: 'Sửa', chu: B.loi, phu: phu(B.kiem.length + 1) },
  ]
}
function keNoi(p: Params): Canh[] {
  const L = LINH_VUC[p.lv]
  const c = { loai: 'noi' as const, lv: p.lv }
  const phu = (n: number): PhuKe => ({ buoc: { buoc: L.viec.map((v) => v.ten), dang: n } })
  return [{ ...c, v: -1, nhan: L.ten.length > 13 ? 'Giải trí' : L.ten, chu: L.chu, phu: phu(0) }, ...L.viec.map((v, i): Canh => ({ ...c, v: i, nhan: `Việc ${i + 1}`, chu: v.lam, phu: phu(i + 1) }))]
}
export const BO_SUA: BoThe = {
  hoi: 'Việc này của thợ sửa máy thuộc nhóm nào?',
  gio: ['Phần cứng', 'Phần mềm', 'Hỗ trợ'],
  the: [
    { ten: 'Thay ổ cứng lớn hơn', hinh: 'oCung', gio: 0, vi: 'ổ cứng là linh kiện sờ được, phải tháo lắp.', goi: 'Ổ cứng là đồ vật hay là chương trình?' },
    { ten: 'Quét virus', hinh: 'virus', gio: 1, vi: 'rà soát mã độc và cài phần mềm phòng chống.', goi: 'Virus máy tính là một chương trình.' },
    { ten: 'Chỉ cách sao lưu ảnh', hinh: 'anh', gio: 2, vi: 'hướng dẫn người dùng sử dụng máy đúng cách.', goi: 'Thợ đang sửa máy hay đang chỉ dẫn cho khách?' },
    { ten: 'Cài hệ điều hành', hinh: 'banhRang', gio: 1, vi: 'cài đặt và cấu hình phần mềm.', goi: 'Hệ điều hành là đồ vật hay là chương trình?' },
    { ten: 'Thay màn hình vỡ', hinh: 'manHinh', gio: 0, vi: 'thay thế thiết bị hỏng.', goi: 'Màn hình sờ được mà.' },
    { ten: 'Tư vấn mua máy in', hinh: 'mayIn', gio: 2, vi: 'nghe nhu cầu của khách rồi tư vấn dễ hiểu.', goi: 'Lúc này đã có gì hỏng đâu.' },
  ],
}
export const BO_QT: BoThe = {
  hoi: 'Gặp chuyện này thì ai xử lí?',
  gio: ['Quản trị mạng', 'Quản trị hệ thống', 'Bảo mật'],
  the: [
    { ten: 'Mạng công ty chậm hẳn', hinh: 'wifi', gio: 0, vi: 'theo dõi hiệu suất và xử lí sự cố mạng.', goi: 'Chuyện xảy ra ở đường truyền.' },
    { ten: 'Mã độc đòi tiền chuộc', hinh: 'virus', gio: 2, vi: 'bảo vệ dữ liệu và hệ thống trước các cuộc tấn công.', goi: 'Có kẻ tấn công từ bên ngoài.' },
    { ten: 'Cập nhật máy chủ', hinh: 'banhRang', gio: 1, vi: 'cài đặt, cập nhật hệ điều hành và phần mềm của hệ thống.', goi: 'Việc này là chăm sóc máy và hệ điều hành.' },
    { ten: 'Nối thêm một tầng nhà', hinh: 'nhaMay', gio: 0, vi: 'thiết kế, lắp đặt và cấu hình thiết bị mạng.', goi: 'Cần kéo dây, đặt thêm Switch.' },
    { ten: 'Tìm lỗ hổng trước kẻ xấu', hinh: 'khien', gio: 2, vi: 'kiểm tra để vá lỗ hổng trước khi bị lợi dụng.', goi: 'Công việc này để chống lại ai?' },
    { ten: 'Máy chủ bị treo', hinh: 'canhBao', gio: 1, vi: 'giữ cho máy chủ và hệ điều hành chạy ổn định.', goi: 'Mạng vẫn tốt, chỉ có máy chủ dừng.' },
  ],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === BUOC.choiSua || p.buoc === BUOC.choiQt) return moChoi<Canh>(p.buoc === BUOC.choiSua ? BO_SUA : BO_QT, p)
  return moKe<Canh>(p.buoc === BUOC.benh ? keBenh(p) : keNoi(p))
}
