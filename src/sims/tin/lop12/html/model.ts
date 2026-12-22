// Model: các đoạn mã HTML của bài, chạy từng dòng. Trang hiện ra do bộ đọc HTML của engine dựng thật. Thuần TS, không React/DOM.
// Nguồn: Tin học 12, Kết nối tri thức, Bài 7 "HTML và cấu trúc trang web" (trang 40–45), Bài 8 "Định dạng văn bản" (46–51), Bài 9 "Tạo danh sách, bảng" (52–57). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): trang được vẽ lại bằng bộ đọc HTML nhỏ, viền bảng gộp thành một nét.
import { type CanhTrang, type DongKe, keTungDong } from '../../../../engine/models/keTrang.ts'
import { type KeVaChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { Params } from '../../../../engine/models/types.ts'

export const BUOC = { khung: 0, chu: 1, ds: 2, bang: 3 }
export type Canh = CanhTrang
export const DIA_CHI = 'clb.html'
const KHUNG: DongKe[] = [
  ['<!DOCTYPE html>', 'Khai báo', 'Dòng đầu báo cho trình duyệt: đây là tệp HTML. Trên trang chưa hiện gì.'],
  ['<html>', 'Gốc', 'Thẻ html là phần tử gốc, bao trọn mọi thứ còn lại.'],
  ['  <head>', 'Phần đầu', 'head chứa thông tin về trang, không hiện trong trang.'],
  ['    <title>CLB lớp 12A</title>', 'Tên trang', 'Nhìn lên thẻ của trình duyệt: tên trang đã hiện ở đó.'],
  ['  </head>', 'Đóng thẻ', 'Thẻ kết thúc có thêm dấu / để báo hết phần đầu.'],
  ['  <body>', 'Phần thân', 'Mọi thứ người xem nhìn thấy đều viết trong body.'],
  ['    <h1>Câu lạc bộ</h1>', 'Tiêu đề', 'h1 là tiêu đề lớn nhất. Nhỏ dần là h2, h3, ... h6.'],
  ['    <p>Chào mừng các bạn đến chơi!</p>', 'Đoạn văn', 'Mỗi cặp thẻ p tạo một đoạn văn bản.'],
  ['  </body>'],
  ['</html>', 'Xong trang', 'Thẻ mở sau thì đóng trước, như những chiếc hộp lồng nhau.'],
]
const CHU_: DongKe[] = [
  ['<h1>Nước</h1>', 'Tiêu đề lớn', 'Tiêu đề chính của cả bài dùng h1.'],
  ['<h2>Công thức</h2>', 'Tiêu đề nhỏ', 'Mục con dùng h2: chữ nhỏ hơn h1.'],
  ['<p>Nước là H<sub>2</sub>O.</p>', 'Chỉ số dưới', 'Thẻ sub hạ số 2 xuống dưới.'],
  ['<p>Bể rộng 90 m<sup>2</sup>.</p>', 'Số mũ', 'Thẻ sup nâng số 2 lên trên.'],
  ['<p><strong>Nhớ</strong> uống <em>đủ nước</em>.</p>', 'Đậm, nghiêng', 'strong làm chữ đậm, em làm chữ nghiêng. Cả hai để nhấn mạnh.'],
  ['<p>Sáng 1 cốc.<br>Trưa 1 cốc.</p>', 'Xuống dòng', 'br là thẻ đơn: xuống dòng nhưng vẫn trong cùng một đoạn.'],
  ['<hr>', 'Kẻ ngang', 'hr cũng là thẻ đơn, kẻ một đường ngang trang.'],
  ['<p style="color:red">Hết giờ!</p>', 'Đổi màu', 'Thuộc tính style viết trong thẻ mở. Ở đây chữ thành màu đỏ.'],
]
/** Thẻ mở của danh sách theo kiểu đang chọn. */
export function theMo(kieu: number, dau: number): string {
  if (kieu < 2) return kieu ? '<ul style="list-style-type:square">' : '<ul>'
  return `<ol type="${['1', 'A', 'a', 'I', 'i'][kieu - 2]}"${dau === 1 ? '' : ` start="${dau}"`}>`
}
const danhSach = (kieu: number, dau: number): DongKe[] => {
  const ol = kieu >= 2
  return [
    ['<h2>Câu lạc bộ</h2>'],
    [theMo(kieu, dau), 'Mở danh sách', ol ? `ol là danh sách có thứ tự. type chọn kiểu đánh số${dau === 1 ? '.' : ', start chọn số bắt đầu.'}` : 'ul là danh sách không có thứ tự, đầu dòng là một kí hiệu.'],
    ['  <li>Bóng đá</li>', 'Mục thứ nhất', ol ? 'Mỗi mục là một thẻ li. Số thứ tự do trình duyệt tự đánh.' : 'Mỗi mục là một thẻ li. Dấu đầu dòng tự hiện.'],
    ['  <li>Cờ vua</li>', 'Mục thứ hai', ol ? 'Thêm mục mới, số tự tăng lên một.' : 'Thêm mục mới, dấu đầu dòng lại hiện.'],
    ['  <li>Âm nhạc</li>', 'Mục thứ ba', 'Thêm hay bớt mục đều không phải sửa các mục khác.'],
    [ol ? '</ol>' : '</ul>', 'Hết danh sách', ol ? 'Muốn đổi cả kiểu đánh số chỉ cần sửa thẻ ol.' : 'Đóng thẻ ul là hết danh sách.'],
  ]
}
const bang = (gop: number): DongKe[] => [
  ['<style>'],
  ['  table, th, td {border: 1px solid;}'],
  ['</style>', 'Kẻ khung', 'Ba dòng này kẻ khung cho bảng và các ô. Chưa có bảng nên chưa thấy gì.'],
  ['<table>'],
  ['  <caption>Lịch tập</caption>', 'Tên bảng', 'caption là tên bảng, viết ngay sau thẻ table.'],
  ['  <tr><th>Buổi</th><th>Môn</th></tr>', 'Hàng đầu', 'tr là một hàng. th là ô tiêu đề, chữ đậm và ở giữa.'],
  [gop === 1 ? '  <tr><td rowspan="2">Sáng</td><td>Bóng đá</td></tr>' : '  <tr><td>Sáng</td><td>Bóng đá</td></tr>', 'Hàng dữ liệu', gop === 1 ? 'td là ô thường. rowspan="2" cho ô "Sáng" cao bằng hai hàng.' : 'td là ô dữ liệu thường.'],
  [gop === 1 ? '  <tr><td>Cầu lông</td></tr>' : '  <tr><td>Sáng</td><td>Cầu lông</td></tr>', gop === 1 ? 'Bớt một ô' : 'Hàng nữa', gop === 1 ? 'Ô bên trái đã bị "Sáng" chiếm nên hàng này chỉ còn viết một ô.' : 'Mỗi hàng viết đủ hai ô.'],
  [gop === 2 ? '  <tr><td colspan="2">Chiều nghỉ</td></tr>' : '  <tr><td>Chiều</td><td>Cờ vua</td></tr>', gop === 2 ? 'Gộp cột' : 'Hàng cuối', gop === 2 ? 'colspan="2" cho một ô rộng bằng hai cột.' : 'Hàng này lại viết đủ hai ô.'],
  ['</table>', 'Xong bảng', 'Số ô mỗi hàng, cộng cả phần gộp, phải bằng nhau.'],
]
export const cacDong = (p: Params): DongKe[] => (p.buoc === BUOC.khung ? KHUNG : p.buoc === BUOC.chu ? CHU_ : p.buoc === BUOC.ds ? danhSach(p.kieu, p.dau) : bang(p.gop))
export const init = (p: Params): KeVaChoi<Canh> => moKe<Canh>(keTungDong(cacDong(p), p.buoc === BUOC.khung ? { diaChi: DIA_CHI } : { diaChi: DIA_CHI, ten: 'CLB lớp 12A' }))
