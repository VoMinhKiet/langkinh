// Model: mô phỏng xếp hàng, mô phỏng lây bệnh, gieo xúc xắc bằng số ngẫu nhiên có hạt giống. Thuần TS, không React/DOM.
// Nguồn: Tin học 12 (Khoa học máy tính), Kết nối tri thức, Bài 29 "Mô phỏng trong giải quyết vấn đề" (trang 155–158), Bài 30 "Ứng dụng mô phỏng trong giáo dục" (159–163). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): mỗi quầy phục vụ đúng 1 người mỗi phút; bệnh chỉ lây cho bạn ngồi sát bên, ốm đúng 3 ngày rồi khỏi và không mắc lại. Con số chỉ để minh họa cách làm, không phải số liệu dịch tễ.
import { formatDecimal } from '../../../../engine/models/decimal.ts'
import { type KeVaChoi, moChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'
import { ngauNhien, type Rng } from '../../../../engine/models/rng.ts'

export const BUOC = { cangTin: 0, benh: 1, xucXac: 2, choi: 3 }
export const PHUT = 10
/** Khả năng có người tới trong mỗi 10 giây, theo mức vắng, vừa, đông. */
export const TOI = [0.2, 0.4, 0.65]
export const CHU = { quay: 'Quầy', nua: 'người nữa', ly: 'lí thuyết 16,7%' }
export interface Nguoi { id: number; toi: number; mua: number }
export interface Canh extends LoiKe {
  loai: 'cang' | 'benh' | 'xuc'
  /** Căng tin: ai đang mua ở quầy nào, ai đang chờ. */
  mua?: number[]
  cho?: number[]
  /** Lớp học: 0 khỏe, 1 ốm, 2 đã khỏi, 3 ốm và nghỉ ở nhà. */
  lop?: number[]
  /** Xúc xắc: số lần ra mỗi mặt. */
  dem?: number[]
  phu?: PhuKe
}
const so = (v: number, d = 1) => formatDecimal(v, d)
const moRng = (hat: number): Rng => ({ seed: hat * 7919 })
/** Chạy cả giờ ra chơi. Dòng người tới chỉ phụ thuộc hạt giống, nên so các số quầy với nhau là công bằng. */
export function chayCangTin(quay: number, dong: number, hat: number): { phut: { mua: number[]; cho: number[] }[]; nguoi: Nguoi[]; cho: number; lau: number } {
  const r = moRng(hat)
  const nguoi: Nguoi[] = []
  const phut: { mua: number[]; cho: number[] }[] = []
  let hang: number[] = []
  for (let t = 0; t < PHUT; t++) {
    for (let k = 0; k < 6; k++) if (ngauNhien(r) < TOI[dong]) {
      hang.push(nguoi.length)
      nguoi.push({ id: nguoi.length, toi: t, mua: -1 })
    }
    const mua = hang.slice(0, quay)
    for (const i of mua) nguoi[i].mua = t
    hang = hang.slice(quay)
    phut.push({ mua, cho: [...hang] })
  }
  const cho = nguoi.map((x) => (x.mua < 0 ? PHUT : x.mua) - x.toi)
  return { phut, nguoi, cho: cho.length ? cho.reduce((a, b) => a + b, 0) / cho.length : 0, lau: Math.max(0, ...cho) }
}
function keCangTin(p: Params): Canh[] {
  const c = { loai: 'cang' as const }
  const kq = chayCangTin(p.quay, p.dong, p.hat)
  const cac = [1, 2, 3, 4].map((q) => chayCangTin(q, p.dong, p.hat))
  const phu: PhuKe = { bang: { dau: ['Số quầy', 'Chờ trung bình', 'Chờ lâu nhất'], hang: cac.map((x, i) => [String(i + 1), `${so(x.cho)} phút`, `${x.lau} phút`]), dang: p.quay - 1 } }
  const con = kq.phut[PHUT - 1].cho.length
  return [
    { ...c, mua: [], cho: [], nhan: 'Đặt vấn đề', chu: 'Xây thêm quầy thì tốn tiền. Thử trên máy trước xem có đáng không.', phu },
    ...kq.phut.map((x, t): Canh => ({ ...c, ...x, nhan: `Phút ${t + 1}`, chu: `${kq.nguoi.filter((n) => n.toi === t).length} bạn mới tới, ${x.mua.length} bạn được mua. Còn ${x.cho.length} bạn đang chờ.`, phu })),
    { ...c, mua: [], cho: kq.phut[PHUT - 1].cho, nhan: 'Kết quả', chu: `${p.quay} quầy: chờ trung bình ${so(kq.cho)} phút${con ? `, hết giờ còn ${con} bạn chưa mua được` : ', ai cũng mua được'}.`, phu },
  ]
}
export const COT_LOP = 6
export const HANG_LOP = 5
export const NGAY = 8
const NGAY_OM = 3
/** Từng ngày của lớp học. Bạn đầu tiên bị ốm ngồi giữa lớp. */
export function chayBenh(lay: number, nghi: number, hat: number): number[][] {
  const r = moRng(hat)
  const n = COT_LOP * HANG_LOP
  let om: number[] = Array.from({ length: n }, (_, i) => (i === 2 * COT_LOP + 2 ? 1 : 0))
  // om: 0 khỏe, 1..NGAY_OM là ngày ốm thứ mấy, NGAY_OM + 1 là đã khỏi.
  const ngay = [om]
  for (let t = 0; t < NGAY; t++) {
    const moi = om.map((v) => (v > 0 && v <= NGAY_OM ? v + 1 : v))
    om.forEach((v, i) => {
      if (v === 0 || v > NGAY_OM || (nghi && v > 1)) return
      const [h, c] = [Math.floor(i / COT_LOP), i % COT_LOP]
      for (const [dh, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
        const [a, b] = [h + dh, c + dc]
        if (a < 0 || a >= HANG_LOP || b < 0 || b >= COT_LOP) continue
        const j = a * COT_LOP + b
        if (ngauNhien(r) < lay / 100 && om[j] === 0) moi[j] = 1
      }
    })
    om = moi
    ngay.push(om)
  }
  return ngay.map((d) => d.map((v) => (v === 0 ? 0 : v > NGAY_OM ? 2 : nghi && v > 1 ? 3 : 1)))
}
const demOm = (d: readonly number[]) => d.filter((v) => v === 1 || v === 3).length
const demKhoi = (d: readonly number[]) => d.filter((v) => v === 2).length
function keBenh(p: Params): Canh[] {
  const c = { loai: 'benh' as const }
  const ds = chayBenh(p.lay, p.nghi, p.hat)
  const phu = (t: number): PhuKe => ({ bang: { dau: ['Ngày', 'Khỏe', 'Ốm', 'Đã khỏi'], hang: ds.slice(0, t + 1).map((d, i) => [String(i), String(d.filter((v) => v === 0).length), String(demOm(d)), String(demKhoi(d))]), dang: t } })
  return [
    ...ds.map((lop, t): Canh => {
      const them = t ? demOm(lop) + demKhoi(lop) - demOm(ds[t - 1]) - demKhoi(ds[t - 1]) : 0
      return { ...c, lop, nhan: `Ngày ${t}`, chu: t === 0 ? `Một bạn bị cúm. Mỗi ngày, bạn ngồi sát bên có ${so(p.lay, 0)}% khả năng bị lây.` : `${them ? `Thêm ${them} bạn bị lây` : 'Không ai bị lây thêm'}. Đang ốm ${demOm(lop)}, đã khỏi ${demKhoi(lop)}.`, phu: phu(t) }
    }),
    { ...c, lop: ds[NGAY], nhan: 'Kết quả', chu: `Sau ${NGAY} ngày, ${demOm(ds[NGAY]) + demKhoi(ds[NGAY])} trong ${COT_LOP * HANG_LOP} bạn đã từng ốm. Đổi một lựa chọn rồi chạy lại để so.`, phu: phu(NGAY) },
  ]
}
/** Số lần ra mỗi mặt sau từng mốc gieo. */
export function gieo(moc: readonly number[], hat: number): number[][] {
  const r = moRng(hat)
  const dem = [0, 0, 0, 0, 0, 0]
  const kq: number[][] = []
  for (let i = 1; i <= moc[moc.length - 1]; i++) {
    dem[Math.floor(ngauNhien(r) * 6)]++
    if (moc.includes(i)) kq.push([...dem])
  }
  return kq
}
export const lech = (dem: readonly number[]): number => {
  const n = dem.reduce((a, b) => a + b, 0)
  return Math.max(...dem.map((d) => Math.abs(d / n - 1 / 6))) * 100
}
export const mocGieo = (n: number): number[] => [...[6, 30, 120, 600, 3000, 10000].filter((m) => m < n), n]
function keXucXac(p: Params): Canh[] {
  const c = { loai: 'xuc' as const }
  const moc = mocGieo(p.n)
  const ds = gieo(moc, p.hat)
  const phu = (t: number): PhuKe => ({ bang: { dau: ['Số lần gieo', 'Lệch nhiều nhất'], hang: moc.map((m, i) => [so(m, 0), i <= t ? `${so(lech(ds[i]))}%` : '...']), dang: t } })
  return [
    { ...c, dem: [0, 0, 0, 0, 0, 0], nhan: 'Lí thuyết', chu: 'Xúc xắc cân đối: mỗi mặt có xác suất 1/6, tức khoảng 16,7%. Gieo thử xem.', phu: phu(-1) },
    ...ds.map((dem, i): Canh => ({ ...c, dem, nhan: `${so(moc[i], 0)} lần`, chu: i === ds.length - 1 && i ? `Lệch nhiều nhất ${so(lech(dem))}%. Gieo càng nhiều thì thường càng sát lí thuyết.` : `Cột cao nhất và thấp nhất còn chênh nhau. Lệch nhiều nhất ${so(lech(dem))}%.`, phu: phu(i) })),
  ]
}
export const BO_THE: BoThe = {
  hoi: 'Nên mô phỏng trước hay làm thật được luôn?',
  gio: ['Mô phỏng trước', 'Làm thật luôn'],
  the: [
    { ten: 'Tập lái máy bay', hinh: 'mayBay', gio: 0, vi: 'tập sai trong buồng lái giả thì không ai bị thương.', goi: 'Lái sai một lần thì chuyện gì xảy ra?' },
    { ten: 'Đo chiều cao cả lớp', hinh: 'nhom', gio: 1, vi: 'đo thật vừa nhanh vừa đúng, chẳng nguy hiểm gì.', goi: 'Việc này có khó hay nguy hiểm không?' },
    { ten: 'Thử nhà chịu động đất', hinh: 'nha', gio: 0, vi: 'không thể xây nhà thật rồi chờ động đất.', goi: 'Có tạo ra động đất thật để thử được không?' },
    { ten: 'Dự báo bệnh lan', hinh: 'virus', gio: 0, vi: 'không ai thả bệnh ra thật để xem nó lan thế nào.', goi: 'Thử thật thì ai là người chịu?' },
    { ten: 'Xem hạt đậu nảy mầm', hinh: 'cayXanh', gio: 1, vi: 'gieo hạt thật rất dễ, rẻ và thú vị hơn.', goi: 'Gieo một hạt đậu có tốn kém không?' },
    { ten: 'Trộn hai chất dễ nổ', hinh: 'ongNghiem', gio: 0, vi: 'phòng thí nghiệm ảo cho xem mà không nguy hiểm.', goi: 'Làm thật ở lớp có an toàn không?' },
  ],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === BUOC.choi) return moChoi<Canh>(BO_THE, p)
  return moKe<Canh>(p.buoc === BUOC.cangTin ? keCangTin(p) : p.buoc === BUOC.benh ? keBenh(p) : keXucXac(p))
}
