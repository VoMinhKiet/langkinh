// Model: máy cộng bánh răng có nhớ, kiến trúc máy của Babbage, năm thế hệ máy tính điện tử. Thuần TS, không React/DOM.
// Nguồn: Tin học 8, Kết nối tri thức, Bài 1 "Lược sử công cụ tính toán" (trang 5–9). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Mốc thời gian: máy cộng của Pascal (1642), dự án máy tính đa năng của Babbage (1837). Khoảng năm của các thế hệ ghi theo SGK (TODO-KIEMTRA từng mốc).
// ĐƠN GIẢN HÓA (ghi trong content.md): bánh xe chỉ có mười nấc 0–9 và quay từ hàng đơn vị; máy thật dùng que gài và cơ cấu nhớ phức tạp hơn.
import { type KeVaChoi, moChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const SO_BANH = 5
const SO_THUA = 10 ** SO_BANH
export const chuSo = (n: number): number[] => Array.from({ length: SO_BANH }, (_, i) => Math.floor(n / 10 ** i) % 10)

export interface Canh extends LoiKe {
  loai: 'banh' | 'babbage' | 'the-he'
  /** Góc quay tính bằng nấc của từng bánh xe, hàng đơn vị trước; cộng dồn để bánh luôn quay một chiều. */
  nac: number[]
  /** Bánh đang quay; −1 là không có. */
  hang: number
  /** Có nhớ sang bánh bên trái không. */
  nho: boolean
  a: number
  b: number
  o: number
}
const nen = { nac: [], hang: -1, nho: false, a: 0, b: 0, o: 0 }
const HANG = ['đơn vị', 'chục', 'trăm', 'nghìn', 'chục nghìn']
/** Cộng b vào a bằng cách quay từng bánh xe, từ hàng đơn vị. */
export function congBanhXe(a: number, b: number): Canh[] {
  const nac = chuSo(a)
  const them = chuSo(b)
  const n = { ...nen, loai: 'banh' as const, a, b }
  const kq: Canh[] = [{ ...n, nac: [...nac], nhan: `Đặt số ${a}`, chu: `Các bánh xe đang chỉ số ${a}. Ta sẽ cộng thêm ${b}, bắt đầu từ hàng đơn vị.` }]
  them.forEach((t, i) => {
    if (t === 0) return
    const cu = nac[i] % 10
    nac[i] += t
    const nho = cu + t >= 10
    let j = i
    // Bánh đi qua số 0 thì gạt bánh kế bên một nấc; bánh kế bên cũng có thể đi qua số 0.
    while (j + 1 < SO_BANH && nac[j] % 10 < (j === i ? t : 1)) {
      j++
      nac[j] += 1
    }
    kq.push({ ...n, nac: [...nac], hang: i, nho, nhan: `Quay ${t} nấc`, chu: nho ? `Hàng ${HANG[i]}: ${cu} quay thêm ${t} nấc, đi qua số 0 nên gạt bánh bên trái thêm 1 nấc.` : `Hàng ${HANG[i]}: từ ${cu} quay thêm ${t} nấc tới ${cu + t}.` })
  })
  kq.push({ ...n, nac: [...nac], nhan: 'Kết quả', chu: `Đọc các bánh xe: ${a} + ${b} = ${docBanh(nac)}. Máy tự nhớ, người không phải nhớ.` })
  return kq
}
export const docBanh = (nac: readonly number[]): number => nac.reduce((t, v, i) => t + (v % 10) * 10 ** i, 0) % SO_THUA
export const BO_PHAN = ['Thẻ đục lỗ', 'Bộ nhớ', 'Bộ tính toán', 'Máy in']
export const NAY = ['Thiết bị vào', 'Bộ nhớ', 'Bộ xử lí', 'Thiết bị ra']
const BABBAGE: [string, string][] = [
  ['Năm 1837', 'Charles Babbage thiết kế một chiếc máy tính đa năng chạy bằng cơ khí. Máy có bốn phần.'],
  ['Thẻ đục lỗ', 'Lệnh và số được đục thành lỗ trên thẻ rồi đưa vào máy.'],
  ['Bộ nhớ', 'Các cột bánh xe giữ số, giống bộ nhớ ngày nay.'],
  ['Bộ tính toán', 'Lấy số từ bộ nhớ ra để cộng, trừ, nhân, chia, giống bộ xử lí.'],
  ['Máy in', 'In kết quả ra giấy.'],
  ['Đi trước', 'Máy không kịp hoàn thành khi ông còn sống, nhưng ý tưởng ấy có trong mọi máy tính ngày nay.'],
]
export const THE_HE = [
  { nam: '1945–1955', linh: 'Đèn điện tử\nchân không', may: 'To bằng căn phòng', co: 0.17 },
  { nam: '1955–1965', linh: 'Bóng bán dẫn', may: 'To bằng cái tủ', co: 0.13 },
  { nam: '1965–1974', linh: 'Mạch tích hợp', may: 'Vừa một chiếc bàn', co: 0.1 },
  { nam: '1974–1989', linh: 'Bộ vi xử lí', may: 'Đặt trên bàn học', co: 0.075 },
  { nam: '1990–nay', linh: 'Vi xử lí\nmật độ rất cao', may: 'Bỏ vừa túi áo', co: 0.055 },
]
const LOI_THE_HE = [
  'Đèn điện tử chân không to, nóng, hay hỏng. Máy chiếm cả căn phòng.',
  'Bóng bán dẫn nhỏ, mát và bền hơn đèn điện tử. Máy thu nhỏ lại.',
  'Nhiều bóng bán dẫn được gộp vào một mạch tích hợp (IC).',
  'Cả bộ xử lí nằm gọn trong một con chip. Máy tính cá nhân ra đời.',
  'Hàng tỉ bóng bán dẫn trong một con chip. Máy nằm gọn trong tay và ngày càng thông minh.',
]
export const BO_THE: BoThe = {
  hoi: 'Thứ này gắn với giai đoạn nào?',
  gio: ['Máy cơ khí', 'Đèn điện tử', 'Bóng bán dẫn', 'Bộ vi xử lí'],
  the: [
    { ten: 'Máy cộng của Pascal', hinh: 'thietKe', gio: 0, vi: 'máy cộng nhờ các bánh răng quay, chưa dùng điện.', goi: 'Máy này có từ năm 1642.' },
    { ten: 'Điện thoại thông minh', hinh: 'camUng', gio: 3, vi: 'bên trong là một con chip chứa cả bộ xử lí.', goi: 'Nó nhỏ gọn, bỏ vừa túi áo.' },
    { ten: 'Máy chiếm cả căn phòng, rất nóng', hinh: 'nhaMay', gio: 1, vi: 'hàng nghìn đèn điện tử tỏa nhiệt mạnh.', goi: 'Linh kiện nào to và nóng nhất?' },
    { ten: 'Máy tính cá nhân đầu tiên', hinh: 'manHinh', gio: 3, vi: 'có bộ vi xử lí thì máy mới đủ nhỏ, đủ rẻ.', goi: 'Máy đặt vừa trên bàn học.' },
    { ten: 'Thế hệ thứ hai, 1955–1965', hinh: 'cpu', gio: 2, vi: 'bóng bán dẫn thay cho đèn điện tử.', goi: 'Thế hệ này thay ngay sau đèn điện tử.' },
    { ten: 'Thiết kế của Babbage', hinh: 'bang', gio: 0, vi: 'dùng bánh răng, có bộ nhớ và bộ tính toán riêng.', goi: 'Bản thiết kế có từ năm 1837.' },
  ],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === 3) return moChoi<Canh>(BO_THE, p)
  if (p.buoc === 0) return moKe(congBanhXe(p.a, p.b))
  if (p.buoc === 1) return moKe(BABBAGE.map(([nhan, chu], o): Canh => ({ ...nen, loai: 'babbage', o, nhan, chu })))
  return moKe(THE_HE.map((_, o): Canh => ({ ...nen, loai: 'the-he', o, nhan: `Thế hệ ${o + 1}`, chu: LOI_THE_HE[o] })))
}
