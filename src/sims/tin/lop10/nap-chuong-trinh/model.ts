// Model: đường đi của một chương trình từ khối lệnh, qua bước dịch, qua kênh kết nối, vào bộ nhớ của robot. Thuần TS, không React/DOM.
// Nguồn: Chuyên đề học tập Tin học 10 (Khoa học máy tính), Kết nối tri thức, Bài 5 "Phần mềm lập trình điều khiển robot", Bài 6 "Chương trình điều khiển robot", Bài 7 "Cài đặt và kết nối robot", Bài 8 "Kiểm tra tình trạng hoạt động của robot" (tên bài, mục tiêu đọc từ giáo án trên mạng). TODO-KIEMTRA: số trang, thứ tự các mục cần kiểm tra trong Bài 8.
// ĐƠN GIẢN HÓA (ghi trong content.md): mã nhị phân của từng lệnh do bài tự đặt để minh họa, không phải mã máy thật của bảng mạch nào; mỗi lệnh chỉ dài một byte.
import { type KeVaChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { dich: 0, nap: 1, quen: 2, kiem: 3 }
export type Lenh = 'bat' | 'tien' | 'phai' | 'doi' | 'dung'
/** Mã minh họa của từng lệnh. */
export const MA: Record<Lenh, { ten: string; so: number; mau: 'yellow' | 'blue' | 'green' | 'red' | 'particle2' }> = {
  bat: { ten: 'Khi bật nguồn', so: 0b10100001, mau: 'yellow' },
  tien: { ten: 'Tiến 1 giây', so: 0b00010001, mau: 'blue' },
  phai: { ten: 'Rẽ phải', so: 0b00100010, mau: 'green' },
  doi: { ten: 'Bật đèn', so: 0b01000100, mau: 'particle2' },
  dung: { ten: 'Dừng', so: 0b11111111, mau: 'red' },
}
export const nhiPhan = (n: number): string => n.toString(2).padStart(8, '0')
export const BAN_1: readonly Lenh[] = ['bat', 'tien', 'tien', 'dung']
export const BAN_2: readonly Lenh[] = ['bat', 'tien', 'phai', 'tien', 'dung']
export const SO_O = 6
/** Đường robot đi trên sàn khi chạy chương trình: các điểm [x, y], y hướng lên, mỗi lệnh Tiến là 1 đơn vị. */
export function duongDi(ct: readonly Lenh[]): [number, number][] {
  let [x, y, g] = [0, 0, 0]
  const kq: [number, number][] = [[0, 0]]
  for (const l of ct) {
    if (l === 'phai') g = (g + 90) % 360
    if (l !== 'tien') continue
    x += Math.round(Math.sin((g * Math.PI) / 180))
    y += Math.round(Math.cos((g * Math.PI) / 180))
    kq.push([x, y])
  }
  return kq
}
/** Các chỗ cần kiểm khi robot nằm im, xếp từ dễ tới khó. */
export const KIEM = [
  { ten: 'Nguồn', hoi: 'Đèn nguồn có sáng không?', sua: 'Thay pin hoặc sạc đầy rồi bật lại.' },
  { ten: 'Dây nối', hoi: 'Cáp đã cắm chặt cả hai đầu chưa?', sua: 'Cắm lại cáp, máy tính kêu một tiếng là nhận.' },
  { ten: 'Cổng', hoi: 'Phần mềm đã chọn đúng cổng của robot chưa?', sua: 'Chọn lại đúng cổng trong phần mềm.' },
  { ten: 'Chương trình', hoi: 'Bản mới đã được nạp vào robot chưa?', sua: 'Bấm nạp rồi chờ tới lúc báo xong.' },
] as const

export type Canh = LoiKe & { phu?: PhuKe } & (
    | { kieu: 'may'; lenh: readonly Lenh[]; /** Số lệnh đầu đã dịch thành số. */ dich: number; dang: number }
    | { kieu: 'nap'; lenh: readonly Lenh[]; cach: number; roi: number; noi: boolean; chay: boolean }
    | { kieu: 'quen'; may: readonly Lenh[]; robot: readonly Lenh[]; /** Đường robot đã chạy tới điểm thứ mấy. */ toi: number; bay: boolean }
    | { kieu: 'kiem'; xong: number; dang: number; hong: number; chay: boolean }
  )
export const CHU = { may: 'Trên máy tính', robot: 'Trong robot', boNho: 'Bộ nhớ', cach: ['Cáp USB', 'Bluetooth', 'Wifi'], trong: 'trống' }
const bang = (ct: readonly Lenh[], dich: number, dang: number): PhuKe => ({ bang: { dau: ['Khối lệnh', 'Mã nhị phân (minh họa)'], hang: ct.map((l, i) => [MA[l].ten, i < dich ? nhiPhan(MA[l].so) : '']), dang } })
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === BUOC.dich) {
    const c = (nhan: string, chu: string, dich: number, dang: number): Canh => ({ kieu: 'may', nhan, chu, lenh: BAN_1, dich, dang, phu: bang(BAN_1, dich, dang) })
    return moKe<Canh>([
      c('Khối lệnh', 'Trong phần mềm lập trình, chương trình là các khối lệnh xếp chồng. Người đọc thì dễ hiểu.', 0, -1),
      ...BAN_1.map((l, i) => c(`Lệnh ${i + 1}`, `Khối "${MA[l].ten}" được dịch thành một dãy bit mà mạch điện hiểu được.`, i + 1, i)),
      c('Dịch xong', 'Bảng mạch của robot chỉ chạy được dãy bit này, nên phần mềm luôn dịch trước khi gửi.', BAN_1.length, -1),
    ])
  }
  if (p.buoc === BUOC.nap) {
    const c = (nhan: string, chu: string, roi: number, o: Partial<{ noi: boolean; chay: boolean }> = {}): Canh => ({ kieu: 'nap', nhan, chu, lenh: BAN_1, cach: p.cach, roi, noi: o.noi ?? true, chay: o.chay ?? false })
    return moKe<Canh>([
      c('Chưa nối', 'Bộ nhớ của robot đang trống. Muốn gửi chương trình sang thì phải có đường nối.', 0, { noi: false }),
      c('Kết nối', ['Cắm cáp USB. Dây vừa truyền dữ liệu, vừa có thể cấp điện cho bảng mạch.', 'Ghép đôi Bluetooth. Không vướng dây, nhưng robot phải ở gần máy.', 'Hai máy cùng vào một mạng wifi. Robot ở xa hơn vẫn nhận được.'][p.cach], 0),
      ...BAN_1.map((_, i) => c(`${i + 1}/${BAN_1.length}`, 'Từng dãy bit đi sang và được ghi vào một ô nhớ của robot.', i + 1)),
      c('Nạp xong', 'Chương trình đã nằm trong bộ nhớ của robot. Ngắt kết nối cũng không mất.', BAN_1.length, { noi: false }),
      c('Tự chạy', 'Bật nguồn là robot đọc lệnh từ bộ nhớ của chính nó, không cần máy tính nữa.', BAN_1.length, { noi: false, chay: true }),
    ])
  }
  if (p.buoc === BUOC.quen) {
    const da = p.nap === 1
    const c = (nhan: string, chu: string, may: readonly Lenh[], robot: readonly Lenh[], toi = 0, bay = false): Canh => ({ kieu: 'quen', nhan, chu, may, robot, toi, bay })
    const chay = da ? BAN_2 : BAN_1
    return moKe<Canh>([
      c('Giống nhau', 'Bản trên máy và bản trong robot đang giống nhau: tiến, tiến, dừng.', BAN_1, BAN_1),
      c('Sửa trên máy', 'Ta chèn thêm khối "Rẽ phải". Nhưng chỉ bản trên máy tính đổi.', BAN_2, BAN_1),
      da ? c('Nạp lại', 'Bấm nạp: bản mới ghi đè lên bản cũ trong bộ nhớ robot.', BAN_2, BAN_2, 0, true) : c('Quên nạp', 'Chưa bấm nạp mà đã đem robot ra chạy thử.', BAN_2, BAN_1),
      c('Bật nguồn', 'Robot chạy bản đang có trong bộ nhớ của nó.', BAN_2, chay, 1),
      da ? c('Rẽ phải', 'Hai bản giống nhau nên robot rẽ phải đúng như vừa sửa.', BAN_2, chay, 2) : c('Vẫn đi thẳng', 'Chương trình không sai. Robot chạy bản cũ vì bản mới chưa được nạp.', BAN_2, chay, 2),
    ])
  }
  const h = p.hong
  const c = (nhan: string, chu: string, xong: number, dang: number, chay = false): Canh => ({ kieu: 'kiem', nhan, chu, xong, dang, chay, hong: h - 1 })
  const n = h === 0 ? KIEM.length : h
  return moKe<Canh>([
    c('Nằm im', 'Bật lên mà robot không chạy. Kiểm lần lượt từ chỗ dễ nhìn thấy nhất.', 0, -1),
    ...KIEM.slice(0, n).map((k, i) => c(k.ten, `${k.hoi} ${i === h - 1 ? 'Chưa. Lỗi ở đây!' : 'Rồi, chỗ này ổn.'}`, i === h - 1 ? i : i + 1, i)),
    h === 0 ? c('Đều ổn', 'Bốn chỗ đều ổn thì xem lại chính chương trình: có thể nó đang đợi một nút bấm.', n, -1) : c('Đã sửa', `${KIEM[h - 1].sua} Robot chạy rồi!`, n, -1, true),
  ])
}
