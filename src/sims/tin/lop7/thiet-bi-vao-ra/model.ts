// Model: dữ liệu đi qua thiết bị vào, máy tính, thiết bị ra; hình dạng các cổng cắm. Thuần TS, không React/DOM.
// Nguồn: Tin học 7, Kết nối tri thức, Bài 1 "Thiết bị vào – ra" (trang 5–9). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): hình các cổng vẽ cách điệu; máy tính thật có thể có nhiều loại cổng hơn (USB-C, DisplayPort...).
import { type KeVaChoi, moChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const VIEC = [
  { vao: 'Bàn phím', ra: 'Màn hình', gui: 'phím A', so: '01000001', nhan: 'chữ A', lam: 'Ngón tay nhấn phím A.', thay: 'Màn hình hiện chữ A cho bạn nhìn.' },
  { vao: 'Micro', ra: 'Loa', gui: 'giọng nói', so: '0110…', nhan: 'âm thanh', lam: 'Bạn nói vào micro.', thay: 'Loa phát lại giọng nói cho bạn nghe.' },
  { vao: 'Máy quét', ra: 'Máy in', gui: 'bức tranh', so: '1011…', nhan: 'tranh giấy', lam: 'Đặt bức tranh giấy lên máy quét.', thay: 'Máy in in bức tranh ra giấy.' },
  { vao: 'Màn hình cảm ứng', ra: 'Màn hình cảm ứng', gui: 'nét vẽ', so: '0101…', nhan: 'nét màu', lam: 'Ngón tay lướt trên màn hình cảm ứng.', thay: 'Nét màu hiện ngay dưới ngón tay. Màn hình này vừa là thiết bị vào vừa là thiết bị ra.' },
]
export type DangCong = 'chu-nhat' | 'thang' | 'vuong' | 'tron'
/** Thứ tự cổng trên thân máy và đầu dây đúng của mỗi cổng. */
export const CONG: { dang: DangCong; ten: string }[] = [
  { dang: 'tron', ten: 'Cổng tai nghe' },
  { dang: 'chu-nhat', ten: 'Cổng USB' },
  { dang: 'vuong', ten: 'Cổng mạng' },
  { dang: 'thang', ten: 'Cổng HDMI' },
]
export const DAY: { dang: DangCong; ten: string }[] = [
  { dang: 'chu-nhat', ten: 'Dây chuột' },
  { dang: 'thang', ten: 'Dây màn hình' },
  { dang: 'vuong', ten: 'Dây mạng' },
  { dang: 'tron', ten: 'Dây tai nghe' },
]
export const vua = (day: number, cong: number): boolean => cong > 0 && CONG[cong - 1].dang === DAY[day].dang
export interface Canh extends LoiKe {
  loai: 'chay' | 'cam'
  viec: number
  /** Dữ liệu đang ở đâu: 0 người, 1 thiết bị vào, 2 máy tính, 3 thiết bị ra, 4 người. */
  o: number
  day: number
  cong: number
}
function chay(viec: number): Canh[] {
  const v = VIEC[viec]
  const n = { loai: 'chay' as const, viec, day: 0, cong: 0 }
  return [
    { ...n, o: 0, nhan: 'Con người', chu: v.lam },
    { ...n, o: 1, nhan: 'Thiết bị vào', chu: `${v.vao} nhận ${v.gui} rồi đổi thành dãy bit để máy hiểu.` },
    { ...n, o: 2, nhan: 'Máy tính', chu: 'Máy tính nhận dãy bit, xử lí rồi gửi kết quả đi.' },
    { ...n, o: 3, nhan: 'Thiết bị ra', chu: `${v.ra} nhận dãy bit rồi đổi thành ${v.nhan}.` },
    { ...n, o: 4, nhan: 'Nhận biết', chu: v.thay },
  ]
}
function cam(day: number, cong: number): Canh {
  const n = { loai: 'cam' as const, viec: 0, o: 0, day, cong }
  if (cong === 0) return { ...n, nhan: 'Chọn cổng', chu: `Bạn đang cầm ${DAY[day].ten.toLowerCase()}. Bấm vào cổng có hình giống đầu dây.` }
  return vua(day, cong)
    ? { ...n, nhan: 'Vừa khít', chu: `${CONG[cong - 1].ten} có hình giống đầu dây. Cắm nhẹ là vào.` }
    : { ...n, nhan: 'Không vừa', chu: `${CONG[cong - 1].ten} có hình khác. Đừng cố ấn, sẽ gãy chân cắm. Chọn cổng khác.` }
}
export const BO_THIET_BI: BoThe = {
  hoi: 'Thiết bị này thuộc nhóm nào?',
  gio: ['Thiết bị vào', 'Thiết bị ra', 'Vừa vào vừa ra'],
  the: [
    { ten: 'Bàn phím', hinh: 'banPhim', gio: 0, vi: 'đưa chữ và lệnh vào máy.', goi: 'Bàn phím có hiện gì cho bạn xem không?' },
    { ten: 'Loa', hinh: 'loa', gio: 1, vi: 'phát âm thanh từ máy ra ngoài.', goi: 'Âm thanh đi từ máy ra hay từ ngoài vào?' },
    { ten: 'Màn hình cảm ứng', hinh: 'camUng', gio: 2, vi: 'nhận ngón tay chạm và hiện hình ảnh.', goi: 'Nó làm được cả hai việc đấy.' },
    { ten: 'Máy chiếu', hinh: 'chieu', gio: 1, vi: 'chiếu hình ảnh từ máy lên màn.', goi: 'Hình ảnh đi từ máy ra hay từ ngoài vào?' },
    { ten: 'Webcam', hinh: 'webcam', gio: 0, vi: 'thu hình ảnh đưa vào máy.', goi: 'Hình ảnh đi từ ngoài vào hay từ máy ra?' },
    { ten: 'Tai nghe có micro', hinh: 'taiNghe', gio: 2, vi: 'tai nghe phát âm thanh, micro thu giọng nói.', goi: 'Tai nghe này có hai phần: phần nghe và phần nói.' },
    { ten: 'Máy in', hinh: 'mayIn', gio: 1, vi: 'đưa chữ và hình từ máy ra giấy.', goi: 'Chữ đi từ máy ra giấy hay ngược lại?' },
    { ten: 'Chuột', hinh: 'chuot', gio: 0, vi: 'đưa vị trí và lệnh nháy vào máy.', goi: 'Tay điều khiển máy hay máy báo cho tay?' },
  ],
}
export const BO_AN_TOAN: BoThe = {
  hoi: 'Nên hay không nên?',
  gio: ['Nên làm', 'Không nên làm'],
  the: [
    { ten: 'Đọc hướng dẫn trước khi dùng máy mới', hinh: 'sach', gio: 0, vi: 'biết cách dùng đúng thì máy bền và an toàn.', goi: 'Đọc trước có hại gì không?' },
    { ten: 'Để cốc nước cạnh bàn phím', hinh: 'giot', gio: 1, vi: 'nước đổ vào làm hỏng máy, có thể chập điện.', goi: 'Lỡ tay làm đổ thì sao?' },
    { ten: 'Rút USB khi máy đang chép tệp', hinh: 'usb', gio: 1, vi: 'tệp có thể hỏng. Hãy ngắt kết nối an toàn trước khi rút.', goi: 'Tệp đang chép dở sẽ ra sao?' },
    { ten: 'Tắt máy bằng lệnh Shut down', hinh: 'nen', gio: 0, vi: 'hệ điều hành kịp lưu và đóng mọi thứ.', goi: 'So với rút phích điện thì cách nào an toàn hơn?' },
    { ten: 'Vừa ăn bánh vừa gõ phím', hinh: 'banPhim', gio: 1, vi: 'vụn bánh rơi vào kẽ phím, tay bẩn làm hỏng thiết bị.', goi: 'Vụn bánh rơi vào đâu?' },
    { ten: 'Giữ bàn máy tính khô ráo, gọn gàng', hinh: 'manHinh', gio: 0, vi: 'máy sạch, dây không vướng thì an toàn.', goi: 'Bàn gọn thì có lợi gì?' },
  ],
}
export const CHU = { ban: 'Bạn', may: 'Máy tính' }
export const init = (p: Params): KeVaChoi<Canh> => (p.buoc === 2 ? moChoi<Canh>(BO_THIET_BI, p) : p.buoc === 3 ? moChoi<Canh>(BO_AN_TOAN, p) : moKe(p.buoc === 0 ? chay(p.viec) : [cam(p.day, p.cong)]))
