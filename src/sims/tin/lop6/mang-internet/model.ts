// Model: mạng máy tính, thành phần mạng, Internet và đặc điểm. Thuần TS, không React/DOM.
// Nguồn: Tin học 6, Kết nối tri thức, Bài 4 "Mạng máy tính" (trang 16–19), Bài 5 "Internet" (trang 20–22).
// (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): đường đi trên Internet rút gọn còn vài chặng; thực tế qua rất nhiều bộ định tuyến và tin nhắn được chia nhỏ.
import { moChoi, moKe, type KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const MAY = ['An', 'Bình', 'Chi']
export const TEN = { mayIn: 'Máy in', boChia: 'Bộ chuyển mạch', nha: 'An, Việt Nam', ncc1: 'Nhà cung cấp\ndịch vụ', the: 'Internet', ncc2: 'Nhà cung cấp\ndịch vụ', ban: 'Mai, nước ngoài', loi: 'Chào Mai!', dap: 'Chào An!' }
export interface Canh extends LoiKe {
  loai: 'lan' | 'net' | 'dac'
  /** Mức của cảnh: ý nghĩa tùy loại. */
  muc: number
  gui: number
}
const lan = (gui: number): Canh[] =>
  [
    { nhan: 'Ba máy lẻ', chu: 'Ba bạn dùng ba máy riêng. Chỉ có một máy in, mỗi lần in phải chép bài mang sang.' },
    { nhan: 'Nối lại', chu: 'Nối các máy với bộ chuyển mạch. Bây giờ chúng tạo thành một mạng máy tính.' },
    { nhan: 'Gửi bài', chu: `${MAY[gui]} bấm in. Bài đi theo đường truyền tới bộ chuyển mạch.` },
    { nhan: 'Tới máy in', chu: 'Bộ chuyển mạch chuyển bài tới đúng máy in, không gửi nhầm máy khác.' },
    { nhan: 'Dùng chung', chu: 'Cả ba máy dùng chung một máy in. Mạng còn giúp trao đổi và chia sẻ dữ liệu.' },
  ].map((c, i) => ({ ...c, loai: 'lan', muc: i, gui }))
const NET: Canh[] = [
  { nhan: 'Ở nhà An', chu: 'An muốn chào bạn Mai đang sống ở nước ngoài.' },
  { nhan: 'Ra khỏi nhà', chu: 'Lời chào đi từ máy của An tới nhà cung cấp dịch vụ Internet.' },
  { nhan: 'Internet', chu: 'Internet liên kết các mạng máy tính khắp thế giới, tìm đường cho lời chào.' },
  { nhan: 'Sang bên kia', chu: 'Lời chào tới nhà cung cấp dịch vụ bên chỗ Mai.' },
  { nhan: 'Mai nhận được', chu: 'Cả chặng đường dài chỉ mất chưa tới một giây.' },
  { nhan: 'Mai trả lời', chu: 'Mai gửi lại lời chào. Trên Internet, thông tin đi được cả hai chiều.' },
].map((c, i) => ({ ...c, loai: 'net', muc: i, gui: 0 }))
const DAC: Canh[] = [
  { nhan: 'Toàn cầu', chu: 'Tính toàn cầu: ở bất cứ nước nào cũng có thể kết nối và trao đổi thông tin.' },
  { nhan: 'Tương tác', chu: 'Tính tương tác: bạn vừa nhận tin, vừa gửi được tin và trả lời ngay.' },
  { nhan: 'Dễ tiếp cận', chu: 'Tính dễ tiếp cận: chỉ cần một thiết bị và kết nối là dùng được, mọi lúc.' },
  { nhan: 'Không chủ', chu: 'Tính không chủ sở hữu: không ai và không tổ chức nào làm chủ cả Internet.' },
].map((c, i) => ({ ...c, loai: 'dac', muc: i, gui: 0 }))
export const DAC_DIEM = ['Toàn cầu', 'Tương tác', 'Dễ tiếp cận', 'Không chủ sở hữu']

export const BO_THE: BoThe = {
  hoi: 'Đây là thành phần nào của mạng máy tính?',
  gio: ['Thiết bị đầu cuối', 'Thiết bị kết nối', 'Phần mềm mạng'],
  the: [
    { ten: 'Máy tính', hinh: 'manHinh', gio: 0, vi: 'người dùng trực tiếp gửi, nhận tin trên máy.', goi: 'Người dùng có ngồi trước nó để làm việc không?' },
    { ten: 'Dây cáp mạng', hinh: 'lienKet', gio: 1, vi: 'cáp là đường truyền dữ liệu giữa các máy.', goi: 'Nó dùng để nối các máy với nhau.' },
    { ten: 'Ứng dụng nhắn tin', hinh: 'hopChat', gio: 2, vi: 'đây là chương trình giúp truyền tin qua mạng.', goi: 'Bạn không cầm được nó trên tay.' },
    { ten: 'Bộ thu phát Wi-Fi', hinh: 'wifi', gio: 1, vi: 'nó nối các máy với nhau bằng sóng.', goi: 'Nó làm cầu nối cho các máy khác.' },
    { ten: 'Máy in dùng chung', hinh: 'mayIn', gio: 0, vi: 'máy in nằm ở đầu đường truyền và nhận bài in.', goi: 'Nó là nơi cuối cùng nhận dữ liệu.' },
    { ten: 'Trình duyệt web', hinh: 'quaCau', gio: 2, vi: 'đây là chương trình dùng để xem các trang web.', goi: 'Nó được cài vào máy.' },
    { ten: 'Máy tính bảng', hinh: 'camUng', gio: 0, vi: 'người dùng gửi, nhận tin trực tiếp trên máy.', goi: 'Người dùng có cầm nó để làm việc không?' },
  ],
}
export const init = (p: Params): KeVaChoi<Canh> => (p.buoc === 3 ? moChoi<Canh>(BO_THE, p) : moKe([lan(p.gui), NET, DAC][p.buoc]))
