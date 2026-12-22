// Model: quy trình khoa học dữ liệu, xử lí song song, bảng tổng hợp theo nhóm. Mọi con số đều tính từ dữ liệu. Thuần TS, không React/DOM.
// Nguồn: Tin học 12 (Khoa học máy tính), Kết nối tri thức, Bài 26 "Làm quen với Khoa học dữ liệu" (trang 139–143), Bài 27 "Máy tính và Khoa học dữ liệu" (144–148), Bài 28 "Thực hành trải nghiệm trích rút thông tin và tri thức" (149–154). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): số liệu căng tin và khách hàng là giả định, rút gọn từ ví dụ khả năng tín dụng của Bài 28; mọi phần việc dài đúng 1 giờ và chia được độc lập.
import { formatDecimal } from '../../../../engine/models/decimal.ts'
import { type KeVaChoi, moChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'


export const BUOC = { quyTrinh: 0, may: 1, tongHop: 2, choi: 3 }
/** Sổ ghi của căng tin, còn lỗi: một dòng ghi hai lần, một dòng thiếu số. [thứ, trời, số bánh]. */
export const SO_GHI: readonly (readonly [string, string, string])[] = [['T2', 'nắng', '40'], ['T3', 'mưa', '60'], ['T3', 'mưa', '60'], ['T4', 'nắng', '43'], ['T5', 'mưa', '?'], ['T6', 'mưa', '64'], ['T7', 'nắng', '37']]
export const SACH = SO_GHI.filter((d, i) => d[2] !== '?' && SO_GHI.findIndex((x) => x[0] === d[0]) === i)
export const TROI = ['nắng', 'mưa']
export const trungBinh = (troi: string): number => {
  const ds = SACH.filter((d) => d[1] === troi).map((d) => Number(d[2]))
  return ds.reduce((a, b) => a + b, 0) / ds.length
}
export const PHAN = 12
/** Khách vay: [tuổi, thu nhập (triệu/tháng), trả nợ đúng hạn hay không]. */
export const KHACH: readonly (readonly [number, number, boolean])[] = [[24, 8, false], [45, 20, true], [31, 15, true], [52, 9, false], [28, 18, true], [38, 7, false], [60, 14, true], [22, 6, true]]
export const CHU = { canTin: 'Căng tin', banh: 'số bánh bán được', tongViec: 'Việc phải làm', ten: 'Máy', xong: 'xong', hinh: 'Bán trung bình mỗi ngày' }
export interface Canh extends LoiKe {
  loai: 'quy' | 'may' | 'tong'
  /** Quy trình: 0 vấn đề, 1 sổ ghi, 2 sổ đã sạch, 3 trung bình, 4 biểu đồ, 5 quyết định. */
  muc?: number
  bang?: { dau: string[]; hang: string[][]; dang: number }
  cot?: { ten: string; v: number }[]
  /** Song song: giờ thứ mấy, số phần đã xong, số phần đang làm. */
  gio?: number
  daXong?: number
  dangLam?: number
  phu?: PhuKe
}
export const QUY_TRINH = ['Thu thập dữ liệu', 'Tiền xử lí: làm sạch', 'Phân tích, tìm quy luật', 'Trực quan hóa', 'Đánh giá, quyết định']
const so = (v: number, d = 1) => formatDecimal(v, d)
function keQuyTrinh(p: Params): Canh[] {
  const c = { loai: 'quy' as const }
  const phu = (dang: number): PhuKe => ({ buoc: { buoc: QUY_TRINH, dang } })
  const bang = (hang: readonly (readonly string[])[]) => ({ dau: ['Ngày', 'Trời', 'Số bánh'], hang: hang.map((h) => [...h]), dang: -1 })
  const [n, m] = TROI.map(trungBinh)
  const cot = [{ ten: 'Trời nắng', v: n }, { ten: 'Trời mưa', v: m }]
  const kq = p.mai ? m : n
  return [
    { ...c, muc: 0, nhan: 'Vấn đề', chu: 'Căng tin hôm thì thừa bánh, hôm thì thiếu. Ngày mai nên làm bao nhiêu cái?', phu: phu(0) },
    { ...c, muc: 1, nhan: 'Thu thập', chu: 'Lấy sổ ghi một tuần: ngày nào, trời thế nào, bán được bao nhiêu bánh.', bang: bang(SO_GHI), phu: phu(1) },
    { ...c, muc: 1, nhan: 'Soát lỗi', chu: 'Dòng T3 bị ghi hai lần. Dòng T5 quên ghi số bánh.', bang: { ...bang(SO_GHI.map((d, i) => (i === 2 ? [d[0], d[1], `${d[2]} trùng`] : i === 4 ? [d[0], d[1], '? thiếu'] : d))), dang: 2 }, phu: phu(2) },
    { ...c, muc: 2, nhan: 'Làm sạch', chu: `Bỏ dòng trùng và dòng thiếu, còn ${SACH.length} dòng dùng được.`, bang: bang(SACH), phu: phu(2) },
    { ...c, muc: 3, nhan: 'Phân tích', chu: `Trời nắng bán trung bình ${so(n)} cái, trời mưa ${so(m)} cái.`, bang: bang([...SACH.filter((d) => d[1] === 'nắng'), ...SACH.filter((d) => d[1] === 'mưa')]), phu: phu(3) },
    { ...c, muc: 4, nhan: 'Vẽ ra', chu: 'Vẽ thành hai cột thì ai nhìn cũng hiểu ngay: trời mưa bán chạy hơn.', cot, phu: phu(4) },
    { ...c, muc: 5, nhan: 'Quyết định', chu: `Mai trời ${TROI[p.mai]}: làm khoảng ${Math.round(kq)} cái. Bán xong lại ghi sổ để lần sau đoán tốt hơn.`, cot, phu: phu(5) },
  ]
}
/** Số giờ cần để m máy làm xong PHAN phần việc như nhau. */
export const soGio = (m: number): number => Math.ceil(PHAN / m)
function keMay(p: Params): Canh[] {
  const c = { loai: 'may' as const }
  const g = soGio(p.may)
  const hang = [...new Set([1, 2, 3, 4, 6, 12, p.may])].sort((a, b) => a - b).map((m) => [String(m), `${soGio(m)} giờ`])
  const phu: PhuKe = { bang: { dau: ['Số máy', 'Thời gian'], hang, dang: hang.findIndex((h) => h[0] === String(p.may)) } }
  const ds: Canh[] = [{ ...c, gio: 0, daXong: 0, dangLam: 0, nhan: 'Việc lớn', chu: `Dữ liệu chia thành ${PHAN} phần, mỗi phần một máy làm mất 1 giờ.`, phu }]
  for (let i = 1; i <= g; i++) {
    const truoc = (i - 1) * p.may
    const lam = Math.min(p.may, PHAN - truoc)
    ds.push({ ...c, gio: i, daXong: truoc, dangLam: lam, nhan: `Giờ ${i}`, chu: lam < p.may ? `Chỉ còn ${lam} phần nên ${p.may - lam} máy ngồi chơi.` : p.may === 1 ? 'Một máy làm một phần.' : `${lam} máy làm cùng lúc ${lam} phần.`, phu })
  }
  ds.push({ ...c, gio: g, daXong: PHAN, dangLam: 0, nhan: 'Xong', chu: p.may === 1 ? `Một máy làm mất ${g} giờ. Thêm máy thử xem.` : `${p.may} máy mất ${g} giờ, một máy thì mất ${PHAN} giờ. Đó là xử lí song song.`, phu })
  return ds
}
/** Tên nhóm của một khách, tính như hàm IF trong bảng tính. */
export const nhomCua = (p: Params, k: readonly [number, number, boolean]): number => (p.theo ? (k[0] >= p.tuoi ? 1 : 0) : k[1] >= p.tn ? 1 : 0)
export const TEN_NHOM = [['Thấp', 'Cao'], ['Trẻ', 'Lớn tuổi']]
/** Bảng tổng hợp sau khi xét n khách: mỗi nhóm có mấy người tốt, mấy người kém. */
export function tongHop(p: Params, n: number): [number, number][] {
  const kq: [number, number][] = [[0, 0], [0, 0]]
  for (const k of KHACH.slice(0, n)) kq[nhomCua(p, k)][k[2] ? 0 : 1]++
  return kq
}
const phanTram = ([t, k]: readonly [number, number]) => (t + k ? `${so((t / (t + k)) * 100, 0)}%` : '...')
function keTong(p: Params): Canh[] {
  const c = { loai: 'tong' as const }
  const ten = TEN_NHOM[p.theo]
  const moc = p.theo ? `${p.tuoi} tuổi` : `${so(p.tn)} triệu`
  const phu = (n: number, dang = -1): PhuKe => ({ bang: { dau: ['Nhóm', 'Tốt', 'Kém', '% Tốt'], hang: tongHop(p, n).map((d, i) => [ten[i], String(d[0]), String(d[1]), phanTram(d)]), dang } })
  const bang = (n: number, dang = -1) => ({ dau: ['Tuổi', 'Thu nhập', 'Tín dụng', 'Nhóm'], hang: KHACH.map((k, i) => [String(k[0]), String(k[1]), k[2] ? 'Tốt' : 'Kém', i < n ? ten[nhomCua(p, k)] : '']), dang })
  const cuoi = tongHop(p, KHACH.length)
  const [a, b] = cuoi.map(([t, k]) => (t + k ? t / (t + k) : NaN))
  const kl = Number.isNaN(a) || Number.isNaN(b) ? 'Mọi khách rơi vào một nhóm nên không so sánh được. Đổi mốc thử xem.' : a === b ? 'Hai nhóm có tỉ lệ tốt như nhau: cách chia này không cho biết gì.' : `Nhóm "${ten[a > b ? 0 : 1]}" có tỉ lệ tốt cao hơn: ${phanTram(cuoi[a > b ? 0 : 1])} so với ${phanTram(cuoi[a > b ? 1 : 0])}.`
  return [
    { ...c, nhan: 'Bảng gốc', chu: 'Tám khách vay tiền. Nhìn bảng gốc khó thấy ai có khả năng trả nợ tốt.', bang: bang(0), phu: phu(0) },
    { ...c, nhan: 'Đặt quy tắc', chu: `Dùng hàm IF: từ ${moc} trở lên là "${ten[1]}", còn lại là "${ten[0]}".`, bang: bang(0), phu: phu(0) },
    ...KHACH.map((k, i): Canh => ({ ...c, nhan: `Khách ${i + 1}`, chu: `${p.theo ? `${k[0]} tuổi` : `${k[1]} triệu`}: nhóm "${ten[nhomCua(p, k)]}". Tín dụng ${k[2] ? 'tốt' : 'kém'}, cộng thêm 1.`, bang: bang(i + 1, i), phu: phu(i + 1, nhomCua(p, k)) })),
    { ...c, nhan: 'Tri thức', chu: kl, bang: bang(KHACH.length), phu: phu(KHACH.length) },
  ]
}
export const BO_THE: BoThe = {
  hoi: 'Việc này dựa vào kiến thức của ngành nào?',
  gio: ['Khoa học máy tính', 'Toán, thống kê', 'Chuyên ngành'],
  the: [
    { ten: 'Lưu triệu dòng dữ liệu', hinh: 'oCung', gio: 0, vi: 'lưu trữ và quản lí dữ liệu lớn là việc của máy tính.', goi: 'Phải dùng công cụ gì để lưu?' },
    { ten: 'Tính xác suất mưa', hinh: 'mua', gio: 1, vi: 'xác suất thuộc về toán học và thống kê.', goi: 'Xác suất học ở môn nào?' },
    { ten: 'Hiểu triệu chứng bệnh', hinh: 'bacSi', gio: 2, vi: 'chỉ người ngành y mới hiểu dữ liệu này nói gì.', goi: 'Ai hiểu rõ về bệnh nhất?' },
    { ten: 'Viết chương trình lọc', hinh: 'vanBan', gio: 0, vi: 'lập trình là phần của khoa học máy tính.', goi: 'Ai viết chương trình?' },
    { ten: 'Biết mùa vụ cây lúa', hinh: 'cayXanh', gio: 2, vi: 'đó là tri thức của ngành nông nghiệp.', goi: 'Hỏi người trồng lúa hay hỏi máy tính?' },
    { ten: 'Đo mối tương quan', hinh: 'bieuDo', gio: 1, vi: 'đo hai đại lượng có liên quan không là việc của thống kê.', goi: 'Phép đo này dùng công thức của môn nào?' },
  ],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === BUOC.choi) return moChoi<Canh>(BO_THE, p)
  return moKe<Canh>(p.buoc === BUOC.quyTrinh ? keQuyTrinh(p) : p.buoc === BUOC.may ? keMay(p) : keTong(p))
}
