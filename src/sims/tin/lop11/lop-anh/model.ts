// Model: chồng lớp ảnh và mặt nạ lớp. Thuần TS, không React/DOM.
// Nguồn: Chuyên đề học tập Tin học 11 (Tin học ứng dụng), Kết nối tri thức, chuyên đề phần mềm chỉnh sửa ảnh (Bài 11: lớp ảnh, mặt nạ, ghép ảnh). TODO-KIEMTRA: số trang.
// Mặt nạ trắng cho lớp hiện hẳn, đen che hẳn, xám hiện một phần: kết quả = trên · m + dưới · (1 − m), với m là độ trắng từ 0 tới 1.
// Độ sáng một điểm ảnh từ 0 (đen) tới 255 (trắng). Hai giá trị 220 và 60 là số tự chọn.
import { type KeVaChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { lop: 0, matNa: 1, phong: 2 }
export type Lop = 'canh0' | 'canh1' | 'canh2' | 'lopHoc' | 'ban' | 'chu'
export const TEN: Record<Lop, string> = { canh0: 'Bãi biển', canh1: 'Núi', canh2: 'Thành phố', lopHoc: 'Lớp học', ban: 'Bạn nhỏ', chu: 'Dòng chữ' }
/** Từ dưới lên trên. */
export const THU_TU: readonly (readonly Lop[])[] = [['canh0', 'ban', 'chu'], ['ban', 'chu', 'canh0'], ['canh0', 'chu', 'ban']]
const DAC = new Set<Lop>(['canh0', 'canh1', 'canh2', 'lopHoc'])
/** Các lớp còn thấy được khi nhìn từ trên xuống: gặp lớp kín cả khung thì những lớp dưới nó bị che. */
export const conThay = (chong: readonly Lop[]): Lop[] => {
  const k = chong.reduce((kq, l, i) => (DAC.has(l) ? i : kq), 0)
  return chong.slice(k)
}
export const TREN = 220
export const DUOI = 60
export const tron = (tren: number, duoi: number, m: number): number => Math.round(tren * m + duoi * (1 - m))
const so = (x: number): string => String(Math.round(x * 100) / 100).replace('.', ',')

export type Canh = LoiKe & { phu: PhuKe } & (
    | { kieu: 'lop'; chong: readonly Lop[]; moi: number }
    | { kieu: 'mat'; m: number; hien: 0 | 1 | 2; tinh: string }
    | { kieu: 'phong'; muc: 0 | 1 | 2 | 3 | 4; canh: Lop; lem: boolean }
  )
export const CHU = { ghep: 'Ảnh ghép', mat: 'Mặt nạ', chu: 'HÈ VUI', trong: 'trong suốt', vien: 'viền thừa' }
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === BUOC.lop) {
    const chong = THU_TU[p.thuTu]
    const vao: Partial<Record<Lop, string>> = { canh0: 'Tấm phong cảnh kín cả khung hình.', ban: 'Tấm này chỉ có bạn nhỏ, chỗ còn lại trong suốt nên nhìn xuyên qua được.', chu: 'Dòng chữ cũng nằm trên một tấm riêng, sửa chữ không đụng tới ảnh.' }
    const c = (nhan: string, chu: string, k: number, moi: number): Canh => ({ kieu: 'lop', nhan, chu, chong: chong.slice(0, k), moi, phu: { bang: { dau: ['Lớp (trên xuống)', 'Còn thấy'], hang: chong.slice(0, k).map((l) => [TEN[l], conThay(chong.slice(0, k)).includes(l) ? 'có' : 'bị che']).reverse(), dang: moi < 0 ? undefined : k - 1 - moi } } })
    return moKe<Canh>([
      ...chong.map((l, i) => c(TEN[l], i > 0 && DAC.has(l) ? 'Tấm phong cảnh đặt lên trên cùng. Nó kín cả khung nên che hết hai tấm dưới.' : (vao[l] ?? ''), i + 1, i)),
      c('Nhìn từ trên', ['Từ trên xuống: chữ, bạn nhỏ, phong cảnh. Ba tấm gộp lại thành một bức ảnh.', 'Bạn nhỏ và dòng chữ vẫn còn đó, chỉ là bị che. Kéo phong cảnh xuống dưới là hiện lại.', 'Bạn nhỏ che một phần dòng chữ. Chỉ đổi thứ tự mà ảnh có chiều sâu hơn.'][p.thuTu], 3, -1),
    ])
  }
  if (p.buoc === BUOC.matNa) {
    const m = p.trang / 100
    const c = (nhan: string, chu: string, k: number, hien: 0 | 1 | 2): Canh => ({ kieu: 'mat', nhan, chu, m: k, hien, tinh: `${TREN} × ${so(k)} + ${DUOI} × ${so(1 - k)} = ${tron(TREN, DUOI, k)}`, phu: { bang: { dau: ['Mặt nạ', 'Độ sáng điểm ảnh'], hang: [['trắng (1)', String(TREN)], [`đang chọn (${so(k)})`, String(tron(TREN, DUOI, k))], ['đen (0)', String(DUOI)]], dang: k === 1 ? 0 : k === 0 ? 2 : 1 } } })
    return moKe<Canh>([
      c('Mặt nạ trắng', 'Mặt nạ là tấm trắng đen gắn với một lớp. Chỗ trắng: lớp hiện hẳn ra.', 1, 1),
      c('Mặt nạ đen', 'Chỗ đen: lớp bị che hẳn, lộ ra lớp bên dưới. Ảnh gốc vẫn còn nguyên.', 0, 1),
      c(p.trang === 0 ? 'Đen hẳn' : p.trang === 100 ? 'Trắng hẳn' : `Xám ${p.trang}%`, p.trang === 0 || p.trang === 100 ? 'Kéo thanh trắng đen về giữa để thấy màu xám làm gì.' : `Trắng ${p.trang}% thì lớp trên góp ${p.trang}%, lớp dưới góp ${100 - p.trang}%.`, m, 1),
      c('Một điểm ảnh', `Lớp trên sáng ${TREN}, lớp dưới sáng ${DUOI}. Trộn theo mặt nạ được ${tron(TREN, DUOI, m)}.`, m, 2),
    ])
  }
  const canh = (['canh0', 'canh1', 'canh2'] as const)[p.phong]
  const lem = p.lem === 1
  const hang = (muc: number): string[][] => [['Bạn nhỏ trong lớp', muc >= 2 ? 'có mặt nạ' : 'chưa có'], ...(muc >= 3 ? [[TEN[canh], 'không cần']] : [])]
  const c = (muc: 0 | 1 | 2 | 3 | 4, nhan: string, chu: string): Canh => ({ kieu: 'phong', nhan, chu, muc, canh, lem, phu: { bang: { dau: ['Lớp (trên xuống)', 'Mặt nạ'], hang: hang(muc), dang: muc === 3 ? 1 : 0 } } })
  return moKe<Canh>([
    c(0, 'Ảnh gốc', 'Bạn nhỏ chụp trong lớp học. Người và phông nằm chung một lớp.'),
    c(1, 'Tô mặt nạ', lem ? 'Tô trắng chỗ bạn nhỏ, đen chỗ còn lại. Tay tô hơi lem ra ngoài mép.' : 'Tô trắng đúng hình bạn nhỏ, đen chỗ còn lại.'),
    c(2, 'Mất phông cũ', 'Chỗ đen bị che nên thành trong suốt, vẽ bằng ô bàn cờ. Lớp học vẫn còn trong ảnh gốc.'),
    c(3, 'Đặt phông mới', `Thêm lớp ${TEN[canh].toLowerCase()} xuống dưới. Chỗ trong suốt nhìn xuyên xuống lớp này.`),
    c(4, lem ? 'Còn viền thừa' : 'Ghép xong', lem ? 'Chỗ lem giữ lại một viền màu tường lớp học. Tô đen lên viền đó là hết.' : 'Đổi ý thì thay lớp dưới, bạn nhỏ không phải cắt lại.'),
  ])
}
