// Model: danh sách liệt kê, vị trí ảnh trong văn bản, đầu trang và chân trang, bản mẫu. Thuần TS, không React/DOM.
// Nguồn: Tin học 8, Kết nối tri thức, Bài 8a "Làm việc với danh sách dạng liệt kê và hình ảnh trong văn bản" (trang 36–41), Bài 9a "Tạo đầu trang, chân trang cho văn bản" (42–45), Bài 10a "Định dạng nâng cao cho trang chiếu" (46–50), Bài 11a "Sử dụng bản mẫu tạo bài trình chiếu" (51–55). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Nội dung văn bản do bài tự soạn theo tình huống "Thành lập CLB Tin học" của SGK.
// ĐƠN GIẢN HÓA (ghi trong content.md): chỉ có bốn cách đặt ảnh thường dùng; phần mềm thật có thêm vài kiểu bao quanh khác.
import { type KeVaChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'
import type { DoanVan } from '../../../../engine/models/vanBan.ts'

export const TIEU_DE = 'Kế hoạch lập CLB Tin học'
const MUC = ['Lập danh sách bạn tham gia', 'Vẽ áp phích', 'Xin phép nhà trường', 'Tổ chức buổi ra mắt']
/** Kí hiệu đứng đầu mục thứ i (từ 0). */
export const kiHieu = (kieu: number, i: number): string => (kieu === 0 ? '•' : kieu === 1 ? `${i + 1}.` : `${String.fromCharCode(97 + i)})`)
export function danhSach(kieu: number, coAp: boolean): DoanVan[] {
  const muc = MUC.filter((_, i) => i !== 1 || coAp)
  return [{ chu: TIEU_DE, dam: true, co: 1.15, sau: 0.7 }, ...muc.map((m, i): DoanVan => ({ chu: m, dau: kiHieu(kieu, i), thut: 2, sau: 0.5 }))]
}
export const DOAN = 'CLB Tin học họp vào chiều thứ Bảy hằng tuần. Mỗi buổi, các bạn cùng nhau lập trình, vẽ tranh số và chơi các trò chơi giải đố. Ai yêu máy tính đều có thể tham gia. Hãy rủ thêm một người bạn đi cùng nhé!'
export const SO_TRANG = 3
export const DAU_TRANG = ['Tài liệu dự án', 'CLB Tin học', 'Lớp 8A']
export const THAN = ['1. Mục tiêu', '2. Hoạt động', '3. Kinh phí']
export const CHU = {
  dauTrang: 'Đầu trang', chanTrang: 'Chân trang',
  trong: 'Tiêu đề', goiY: ['Nhấp để thêm chữ'],
  mauCo: ['CLB Tin học', 'Ngày ra mắt: ...', 'Địa điểm: ...', 'Người giới thiệu: ...'],
}
export type Canh = LoiKe
const LOI_DS = ['Dấu đầu dòng: các mục ngang hàng, thứ tự nào cũng được.', 'Đánh số: các mục có thứ tự trước sau.', 'Đánh chữ: hay dùng cho các ý nhỏ hoặc các phương án.']
const LOI_ANH = [
  'Ảnh được coi như một chữ rất to: đứng trong dòng và đẩy dòng cao lên.',
  'Chữ chảy vòng quanh ảnh. Gọn và đẹp, hay dùng trong báo, sách.',
  'Ảnh làm nền, chữ đè lên trên. Ảnh phải nhạt thì chữ mới đọc được.',
  'Ảnh che mất chữ. Chỉ dùng khi chỗ đó không có chữ.',
]
const LOI_MAU = [
  'Trang trắng: bạn phải tự chọn màu, phông chữ và tự nghĩ bố cục.',
  'Mẫu định dạng (theme): có sẵn màu, phông chữ, nền. Nội dung và bố cục bạn tự làm.',
  'Bản mẫu (template): có sẵn cả định dạng lẫn bố cục, nội dung gợi ý. Bạn chỉ việc thay chữ.',
]
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === 0) return moKe([p.muc ? { nhan: ['Dấu đầu dòng', 'Đánh số', 'Đánh chữ'][p.kieu], chu: LOI_DS[p.kieu] } : { nhan: 'Đã xóa mục 2', chu: p.kieu ? 'Các mục phía sau tự đánh lại số. Gõ số bằng tay thì phải tự sửa từng dòng.' : 'Dấu đầu dòng không có thứ tự nên không phải đổi gì.' }])
  if (p.buoc === 1) return moKe([{ nhan: ['Cùng dòng', 'Bao quanh', 'Dưới chữ', 'Trên chữ'][p.bao], chu: LOI_ANH[p.bao] }])
  if (p.buoc === 2) return moKe([{ nhan: p.so ? 'Tự đánh số' : 'Chưa có số', chu: p.so ? `Gõ "${DAU_TRANG[p.ghi]}" một lần, cả ${SO_TRANG} trang đều có. Số trang tự tăng 1, 2, 3.` : `Gõ "${DAU_TRANG[p.ghi]}" một lần, cả ${SO_TRANG} trang đều có. Thêm số trang để dễ tìm.` }])
  return moKe([{ nhan: ['Trang trắng', 'Mẫu định dạng', 'Bản mẫu'][p.mau], chu: LOI_MAU[p.mau] }])
}
