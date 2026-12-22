// Model: các bộ phận bên trong máy, cổng lôgic, mạch cộng và cổng kết nối. Thuần TS, không React/DOM.
// Nguồn: Tin học 11, Kết nối tri thức, Bài 4 "Bên trong máy tính" (trang 21–26), Bài 5 "Kết nối máy tính với các thiết bị số" (27–31). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Mạch cộng 1 bit: chữ số tổng S = A XOR B, số nhớ C = A AND B (SGK, Hình 4.8). Cộng nhiều bit: mỗi cột cộng thêm số nhớ của cột bên phải.
import { type KeVaChoi, moChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { boPhan: 0, cong: 1, nua: 2, bon: 3, day: 4 }
export const CONG = ['AND', 'OR', 'NOT', 'XOR'] as const
export const tinhCong = (g: number, a: number, b: number): number => [a & b, a | b, 1 - a, a ^ b][g]
const QUY_TAC = ['Đèn sáng khi cả hai công tắc cùng bật.', 'Đèn sáng khi có ít nhất một công tắc bật.', 'Đèn luôn làm ngược lại công tắc.', 'Đèn sáng khi hai công tắc khác nhau.']
/** Bảng chân trị của một cổng. */
export const bangChanTri = (g: number): { dau: string[]; hang: string[][] } =>
  g === 2 ? { dau: ['A', 'NOT A'], hang: [0, 1].map((a) => [`${a}`, `${tinhCong(2, a, 0)}`]) } : { dau: ['A', 'B', `A ${CONG[g]} B`], hang: [0, 1, 2, 3].map((i) => [i >> 1, i & 1]).map(([a, b]) => [`${a}`, `${b}`, `${tinhCong(g, a, b)}`]) }
export const BANG_CONG = { dau: ['A', 'B', 'Nhớ', 'Tổng'], hang: [0, 1, 2, 3].map((i) => [i >> 1, i & 1]).map(([a, b]) => [`${a}`, `${b}`, `${a & b}`, `${a ^ b}`]) }
export const SO_BIT = 4
export interface CotCong { a: number; b: number; nho: number; tong: number; ra: number }
/** Cộng từng cột từ phải sang trái; phần tử 0 là cột ngoài cùng bên phải. */
export function congCot(x: number, y: number): CotCong[] {
  const kq: CotCong[] = []
  let nho = 0
  for (let i = 0; i < SO_BIT; i++) {
    const [a, b] = [(x >> i) & 1, (y >> i) & 1]
    const t = a + b + nho
    kq.push({ a, b, nho, tong: t & 1, ra: t >> 1 })
    nho = t >> 1
  }
  return kq
}
export const CHU = { nho: 'Nhớ', tong: 'Tổng', cong: 'cộng' }
export interface Canh extends LoiKe {
  /** Số cột đã cộng xong (bước 4 bit). */
  cot: number
  phu?: PhuKe
}
export const BO_PHAN: BoThe = {
  hoi: 'Bộ phận này làm việc gì?',
  gio: ['Tính toán', 'Nhớ tạm', 'Nhớ lâu dài'],
  the: [
    { ten: 'CPU', hinh: 'cpu', gio: 0, vi: 'bộ xử lí trung tâm, tính toán và điều khiển cả máy.', goi: 'Bộ não của máy tính thì làm gì?' },
    { ten: 'RAM', hinh: 'ram', gio: 1, vi: 'giữ dữ liệu đang dùng, tắt điện là mất.', goi: 'Tắt điện thì dữ liệu ở đây còn không?' },
    { ten: 'Ổ đĩa SSD', hinh: 'oCung', gio: 2, vi: 'tắt điện dữ liệu vẫn còn.', goi: 'Tắt máy rồi mở lại, tệp có còn không?' },
    { ten: 'ALU trong CPU', hinh: 'transistor', gio: 0, vi: 'bộ số học và lôgic, nơi làm các phép tính.', goi: 'Tên gọi: bộ số học và lôgic.' },
    { ten: 'Thẻ nhớ', hinh: 'theNho', gio: 2, vi: 'rút ra cắm máy khác vẫn còn dữ liệu.', goi: 'Rút thẻ ra thì ảnh có mất không?' },
  ],
}
export const CAM_DAY: BoThe = {
  hoi: 'Thiết bị này nối với máy bằng gì?',
  gio: ['HDMI', 'USB', 'Mạng LAN', 'Bluetooth'],
  the: [
    { ten: 'Máy chiếu, tivi', hinh: 'chieu', gio: 0, vi: 'cổng HDMI truyền cả hình lẫn tiếng.', goi: 'Cổng nào truyền được cả hình và tiếng?' },
    { ten: 'Bàn phím có dây', hinh: 'banPhim', gio: 1, vi: 'cổng USB dùng cho rất nhiều loại thiết bị.', goi: 'Cổng thông dụng nhất trên máy là gì?' },
    { ten: 'Dây mạng', hinh: 'lienKet', gio: 2, vi: 'cáp mạng cắm vào cổng LAN (đầu RJ45).', goi: 'Tên cổng có chữ mạng.' },
    { ten: 'Tai nghe không dây', hinh: 'taiNghe', gio: 3, vi: 'không cần dây, nhưng phải ghép đôi trước.', goi: 'Không có dây thì cắm vào đâu?' },
    { ten: 'Máy in để bàn', hinh: 'mayIn', gio: 1, vi: 'nối bằng cáp USB rồi cài trình điều khiển.', goi: 'Trong bốn cách, cách nào quen nhất với máy in?' },
  ],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === BUOC.boPhan) return moChoi<Canh>(BO_PHAN, p)
  if (p.buoc === BUOC.day) return moChoi<Canh>(CAM_DAY, p)
  if (p.buoc === BUOC.cong) {
    const r = tinhCong(p.cong, p.a, p.b)
    return moKe<Canh>([{ cot: 0, nhan: `Cổng ${CONG[p.cong]}`, chu: `${QUY_TAC[p.cong]} Lúc này đèn ${r ? 'sáng (1)' : 'tắt (0)'}.`, phu: { bang: { ...bangChanTri(p.cong), dang: p.cong === 2 ? p.a : p.a * 2 + p.b } } }])
  }
  if (p.buoc === BUOC.nua)
    return moKe<Canh>([{ cot: 0, nhan: `${p.a} + ${p.b} = ${p.a & p.b}${p.a ^ p.b}`, chu: `XOR cho chữ số tổng là ${p.a ^ p.b}, AND cho số nhớ là ${p.a & p.b}.${p.a & p.b ? ' Hệ nhị phân: 10 nghĩa là hai.' : ''}`, phu: { bang: { ...BANG_CONG, dang: p.a * 2 + p.b } } }])
  const cot = congCot(p.x, p.y)
  const tong = p.x + p.y
  return moKe<Canh>(Array.from({ length: SO_BIT + 2 }, (_, i): Canh => {
    const c = cot[i - 1]
    return {
      cot: i, nhan: i === 0 ? 'Đặt tính' : i <= SO_BIT ? `Cột ${i}` : 'Kết quả',
      chu: i === 0 ? `Viết ${p.x} và ${p.y} ở hệ nhị phân rồi cộng từ phải sang trái.`
        : i <= SO_BIT ? `${c.a} + ${c.b}${c.nho ? ' + 1 (nhớ)' : ''} = ${c.a + c.b + c.nho}. ${c.a + c.b + c.nho > 1 ? `Viết ${c.tong}, nhớ 1.` : `Viết ${c.tong}, không nhớ.`}`
          : `${tong.toString(2)} ở hệ nhị phân là ${tong}. Đúng bằng ${p.x} + ${p.y}.`,
    }
  }))
}
/** Bấm vào công tắc thì đổi trạng thái. */
export const batTat = (p: Params, k: string): Params => ({ ...p, [k]: 1 - p[k] })
