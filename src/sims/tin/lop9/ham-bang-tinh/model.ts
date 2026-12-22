// Model: xác thực dữ liệu, COUNTIF, SUMIF, IF trong bảng quản lí tài chính gia đình. Thuần TS, không React/DOM.
// Nguồn: Tin học 9, Kết nối tri thức, Bài 9a–13a (trang 34–54): công cụ xác thực dữ liệu, hàm COUNTIF, SUMIF, IF, quy tắc 50-30-20.
// Số tiền và các hàng dữ liệu tự đặt. (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): SGK để Thu nhập, Chi tiêu, Tổng hợp ở nhiều trang tính; ở đây gộp vào một trang cho dễ nhìn.
// Mọi con số đều do engine/models/bangTinh.ts tính từ chính công thức hiện trên hình.
import { TrangTinh, vietO, vietTrongO, type Bang } from '../../../../engine/models/bangTinh.ts'
import type { CanhBang, VaiO } from '../../../../engine/models/canhBang.ts'
import { moKichBan, type KichBan } from '../../../../engine/models/kichBan.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { Params } from '../../../../engine/models/types.ts'

export const NHIP = 2.4
export const BUOC = { xacThuc: 0, countif: 1, sumif: 2, neu: 3 }
export const KHOAN = ['Ăn uống', 'Học tập', 'Đi lại', 'Giải trí']
/** Các khoản đã chi: [thứ tự trong KHOAN, số tiền (nghìn đồng)]. */
export const CHI: readonly (readonly [number, number])[] = [[0, 120], [2, 50], [0, 85], [1, 200], [0, 60], [1, 75]]
const H0 = 2
const HC = H0 + CHI.length - 1

export interface Canh extends CanhBang {
  /** Danh sách thả xuống ở một ô: các mục và mục đang chỉ. */
  danhSach?: { o: string; muc: readonly string[]; chi: number }
  /** Hộp báo lỗi khi nhập sai. */
  baoLoi?: string
}
export type TrangThai = KichBan<Canh>

const RONG = [1.35, 0.95, 0.3, 1.35, 0.95, 1]
const DAU: Record<string, VaiO> = { A1: 'dau', B1: 'dau', D1: 'dau', E1: 'dau', F1: 'dau' }

function bangChi(so = CHI.length): Record<string, string | number> {
  const b: Record<string, string | number> = { A1: 'Khoản chi', B1: 'Số tiền' }
  CHI.slice(0, so).forEach(([k, t], i) => {
    b[`A${H0 + i}`] = KHOAN[k]
    b[`B${H0 + i}`] = t
  })
  return b
}

function canhXacThuc(): Canh[] {
  const o = `A${HC}`
  const goc = { ...bangChi(CHI.length - 1), [`B${HC}`]: CHI[CHI.length - 1][1] }
  const nen = { rong: RONG.slice(0, 2), soHang: HC, chon: o, khoi: [], vai: { A1: 'dau', B1: 'dau' } as Record<string, VaiO> }
  const viTri = CHI[CHI.length - 1][0]
  return [
    { ...nen, bang: goc, thanh: '', nhan: 'Sổ chi tiêu', chu: `Cần điền khoản chi cho hàng ${HC}. Tự gõ tay thì dễ viết mỗi lần một kiểu.` },
    { ...nen, bang: { ...goc, [o]: 'hoc tap' }, thanh: 'hoc tap', vai: { ...nen.vai, [o]: 'sai' }, baoLoi: 'Giá trị không có trong danh sách', nhan: 'Gõ sai', chu: 'Gõ "hoc tap" không dấu. Công cụ xác thực dữ liệu chặn lại ngay.' },
    { ...nen, bang: goc, thanh: '', danhSach: { o, muc: KHOAN, chi: -1 }, nhan: 'Danh sách', chu: 'Bấm mũi tên cạnh ô: chỉ có bốn khoản được phép chọn.' },
    { ...nen, bang: goc, thanh: '', danhSach: { o, muc: KHOAN, chi: viTri }, nhan: 'Chọn', chu: `Chọn ${KHOAN[viTri]}, không phải gõ chữ nào.` },
    { ...nen, bang: { ...goc, [o]: KHOAN[viTri] }, thanh: KHOAN[viTri], vai: { ...nen.vai, [o]: 'dung' }, nhan: 'Đúng mẫu', chu: 'Khoản nào cũng viết giống nhau, nhờ vậy lát nữa máy đếm và cộng mới đúng.' },
  ]
}

/** COUNTIF hoặc SUMIF dò từng hàng. */
function canhDo(p: Params, cong: boolean): Canh[] {
  const ten = KHOAN[p.khoan]
  const oKq = cong ? 'F2' : 'E2'
  const ct = cong ? `=SUMIF(A${H0}:A${HC},D2,B${H0}:B${HC})` : `=COUNTIF(A${H0}:A${HC},D2)`
  const chua: Record<string, string | number> = { ...bangChi(), D1: 'Khoản chi', E1: 'Số lần', F1: 'Tổng', D2: ten }
  if (cong) chua.E2 = `=COUNTIF(A${H0}:A${HC},D2)`
  const nen = { rong: RONG, soHang: HC, chon: oKq, thanh: ct, khoi: cong ? [`A${H0}:A${HC}`, 'D2', `B${H0}:B${HC}`] : [`A${H0}:A${HC}`, 'D2'] }
  const canh: Canh[] = [{ ...nen, bang: chua, vai: DAU, giai: [ct, cong ? 'tổng = 0' : 'đếm = 0'], nhan: cong ? 'SUMIF' : 'COUNTIF', chu: cong ? `Cộng tiền ở cột B, nhưng chỉ những hàng có cột A là ${ten}.` : `Đếm xem trong cột A có bao nhiêu ô là ${ten}.` }]
  let dem = 0
  const so: number[] = []
  const vai: Record<string, VaiO> = { ...DAU }
  CHI.forEach(([k, t], i) => {
    const khop = k === p.khoan
    if (khop) {
      dem++
      so.push(t)
    }
    const o = `A${H0 + i}`
    vai[o] = khop ? 'dung' : 'mo'
    if (cong) vai[`B${H0 + i}`] = khop ? 'dung' : 'mo'
    const tong = so.reduce((a, b) => a + b, 0)
    canh.push({
      ...nen,
      bang: chua,
      vai: { ...vai, ...(khop ? { [o]: 'noi', ...(cong ? { [`B${H0 + i}`]: 'noi' } : {}) } : {}) },
      giai: [ct, cong ? `tổng = ${so.length > 1 ? `${so.join(' + ')} = ${tong}` : tong}` : `đếm = ${dem}`],
      nhan: `Hàng ${H0 + i}`,
      chu: khop ? (cong ? `Đúng là ${ten}: cộng thêm ${t}, tổng thành ${tong}.` : `Đúng là ${ten}: đếm thêm 1, được ${dem}.`) : `${KHOAN[k]} khác ${ten}: bỏ qua.`,
    })
  })
  const xong = { ...chua, [oKq]: ct }
  canh.push({ ...nen, bang: xong, vai: { ...vai, [oKq]: 'noi' }, giai: [ct, `kết quả: ${vietTrongO(new TrangTinh(xong).giaTri(oKq))}`], nhan: 'Kết quả', chu: cong ? `Đã chi ${so.reduce((a, b) => a + b, 0)} nghìn đồng cho ${ten}, máy viết vào ô ${oKq}.` : `Có ${dem} lần chi cho ${ten}, máy viết vào ô ${oKq}.` })
  return canh
}

export const MUC = ['Thiết yếu', 'Mong muốn', 'Để dành']
export const TI_LE = [0.5, 0.3, 0.2]
/** Bảng so mức đã chi với quy tắc 50-30-20; `so` là số hàng đã có công thức nhận xét. */
export function bangQuyTac(p: Params, so: number): Record<string, string | number> {
  const b: Record<string, string | number> = { A1: 'Thu nhập', B1: p.thu, A2: 'Mục', B2: 'Tỉ lệ', C2: 'Mức', D2: 'Thực tế', E2: 'Nhận xét' }
  MUC.forEach((m, i) => {
    const h = 3 + i
    b[`A${h}`] = m
    b[`B${h}`] = TI_LE[i]
    b[`C${h}`] = `=$B$1*B${h}`
    b[`D${h}`] = p[`c${i + 1}`]
    if (i < so) b[`E${h}`] = congThucIf(i)
  })
  return b
}
/** Chi thì vượt mức là chưa ổn; để dành thì thiếu mức mới là chưa ổn. */
export const congThucIf = (i: number): string => (i < 2 ? `=IF(D${3 + i}>C${3 + i},"Vượt mức","Hợp lí")` : `=IF(D5<C5,"Còn thiếu","Hợp lí")`)

function canhIf(p: Params): Canh[] {
  const nen = { rong: [1.1, 0.8, 0.95, 0.95, 1.2], soHang: 5, phanTram: ['B3', 'B4', 'B5'], tien: (o: string) => /^(B1|[CD][345])$/.test(o) }
  const vai0: Record<string, VaiO> = { A1: 'ten', B1: 'tong', A2: 'dau', B2: 'dau', C2: 'dau', D2: 'dau', E2: 'dau' }
  const canh: Canh[] = [{ ...nen, bang: bangQuyTac(p, 0), vai: vai0, chon: 'C3', thanh: '=$B$1*B3', giai: ['=$B$1*B3', `${p.thu} * 50% = ${p.thu / 2}`], nhan: 'Quy tắc', chu: 'Quy tắc 50-30-20: nửa thu nhập cho thiết yếu, 30% cho mong muốn, 20% để dành.' }]
  const vai: Record<string, VaiO> = { ...vai0 }
  MUC.forEach((m, i) => {
    const h = 3 + i
    const ct = congThucIf(i)
    const bang = bangQuyTac(p, i + 1)
    const t = new TrangTinh(bang)
    const [d, c] = [t.giaTri(`D${h}`) as number, t.giaTri(`C${h}`) as number]
    const dau = i < 2 ? '>' : '<'
    const dung = i < 2 ? d > c : d < c
    const kq = String(t.giaTri(`E${h}`))
    canh.push({ ...nen, bang: bangQuyTac(p, i), vai: { ...vai, [`C${h}`]: 'noi', [`D${h}`]: 'noi' }, chon: `E${h}`, thanh: ct, khoi: [`D${h}`, `C${h}`], giai: [ct, `${d}${dau}${c} là ${dung ? 'ĐÚNG' : 'SAI'}`], nhan: 'Điều kiện', chu: `${m}: ${vietO(d, true)} ${dau} ${vietO(c, true)} là ${dung ? 'đúng, nên lấy giá trị thứ nhất' : 'sai, nên lấy giá trị thứ hai'}.` })
    vai[`E${h}`] = dung ? 'sai' : 'dung'
    canh.push({ ...nen, bang, vai: { ...vai }, chon: `E${h}`, thanh: ct, khoi: [], giai: [ct, `kết quả: "${kq}"`], nhan: kq, chu: dung ? (i < 2 ? `${m} đã chi quá mức ${vietO(d - c, true)} nghìn đồng.` : `Cần để dành thêm ${vietO(c - d, true)} nghìn đồng.`) : `${m} đúng theo quy tắc.` })
  })
  return canh
}

export const init = (p: Params): TrangThai => moKichBan([canhXacThuc, () => canhDo(p, false), () => canhDo(p, true), () => canhIf(p)][p.buoc]())
export const step = (s: TrangThai, dt: number): void => tienThoiGian(s, dt, NHIP)
export { loiKeCanh as loiKe } from '../../../../engine/models/kichBan.ts'
export const coSai = (c: Canh): boolean => c.baoLoi !== undefined || Object.values(c.vai ?? {}).includes('sai')
export const giaTri = (bang: Bang, o: string) => new TrangTinh(bang).giaTri(o)
