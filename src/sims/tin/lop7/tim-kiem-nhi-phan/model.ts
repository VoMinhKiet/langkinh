// Model: tìm kiếm nhị phân trên dãy đã sắp xếp. Thuần TS, không React/DOM.
// Nguồn: Tin học 7, Kết nối tri thức, Bài 15 "Thuật toán tìm kiếm nhị phân" (trang 74–77). Mười số trên thẻ và năm bước mô tả lấy theo SGK.
// (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Vị trí giữa = phần nguyên của (vị trí đầu + vị trí cuối) : 2, vị trí đếm từ 1.
import { moKichBan, type KichBan } from '../../../../engine/models/kichBan.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const NHIP = 2.6
export const BUOC = { lat: 0, khong: 1, viet: 2, tuThu: 3, nhanh: 4 }
export const THE: readonly number[] = [2, 3, 5, 6, 8, 9, 11, 15, 16, 18]

export const CAC_BUOC: readonly string[] = [
  'Bước 1. Nếu vùng tìm kiếm không có phần tử nào thì kết luận không tìm thấy và kết thúc.',
  'Bước 2. Xác định vị trí giữa của vùng tìm kiếm.',
  'Bước 3. Nếu giá trị cần tìm bằng giá trị ở vị trí giữa thì kết luận tìm thấy và kết thúc.',
  'Bước 4. Nếu giá trị cần tìm nhỏ hơn thì vùng tìm kiếm mới là nửa trước, nếu lớn hơn thì là nửa sau.',
  'Bước 5. Lặp lại từ Bước 1.',
]

export interface Canh extends LoiKe {
  buoc: number
  /** Vùng tìm kiếm từ `dau` đến `cuoi` (chỉ số từ 0). `dau` > `cuoi` là vùng rỗng. */
  dau: number
  cuoi: number
  /** Lá giữa đang xét, -1 là chưa chọn. */
  giua: number
  /** Các lá đã lật. */
  lat: number[]
  /** Dấu so sánh giữa số cần tìm và lá giữa. */
  dau2: '' | '=' | '<' | '>'
  ketQua: number
  /** Bước Nhanh cỡ nào: số phần tử còn phải tìm sau từng lần so sánh. */
  con?: number[]
}
export interface TrangThai extends KichBan<Canh> {
  ds: readonly number[]
  can: number
}

export const viTriGiua = (dau: number, cuoi: number): number => Math.floor((dau + cuoi) / 2)

export function dungCanh(ds: readonly number[], can: number): Canh[] {
  let [dau, cuoi] = [0, ds.length - 1]
  let lat: number[] = []
  const vung = () => ({ dau, cuoi, lat, giua: -1, dau2: '' as Canh['dau2'], ketQua: 0 })
  const viet = (a: number, b: number) => (a === b ? `chỉ còn lá thứ ${a + 1}` : `còn ${b - a + 1} lá: từ lá thứ ${a + 1} đến lá thứ ${b + 1}`)
  const kq: Canh[] = [{ ...vung(), buoc: 0, nhan: 'Cần tìm', chu: `${ds.length} lá bài úp, đã xếp từ bé đến lớn. Có số ${can} trong đó không?` }]
  for (;;) {
    if (dau > cuoi) {
      kq.push({ ...vung(), buoc: 1, ketQua: -1, nhan: 'Bước 1', chu: `Không còn lá nào để tìm. Kết luận: không có số ${can}.` })
      return kq
    }
    kq.push({ ...vung(), buoc: 1, nhan: 'Bước 1', chu: `Vùng tìm kiếm ${viet(dau, cuoi)}. Tìm tiếp.` })
    const g = viTriGiua(dau, cuoi)
    lat = [...lat, g]
    kq.push({ ...vung(), giua: g, buoc: 2, nhan: 'Bước 2', chu: `Vị trí giữa: (${dau + 1} + ${cuoi + 1}) : 2, lấy phần nguyên được ${g + 1}. Lật lá thứ ${g + 1}.` })
    if (ds[g] === can) {
      kq.push({ ...vung(), giua: g, buoc: 3, dau2: '=', ketQua: 1, nhan: 'Bước 3', chu: `Đúng là ${can}! Tìm thấy ở vị trí ${g + 1} sau ${lat.length} lần lật.` })
      return kq
    }
    kq.push({ ...vung(), giua: g, buoc: 3, dau2: can < ds[g] ? '<' : '>', nhan: 'Bước 3', chu: `${can} khác ${ds[g]}, chưa tìm thấy.` })
    const truoc = can < ds[g]
    kq.push({ ...vung(), giua: g, buoc: 4, dau2: truoc ? '<' : '>', nhan: 'Bước 4', chu: truoc ? `${can} nhỏ hơn ${ds[g]} nên chỉ có thể nằm ở nửa trước. Bỏ nửa sau.` : `${can} lớn hơn ${ds[g]} nên chỉ có thể nằm ở nửa sau. Bỏ nửa trước.` })
    if (truoc) cuoi = g - 1
    else dau = g + 1
    kq.push({ ...vung(), buoc: 5, nhan: 'Bước 5', chu: 'Quay lại Bước 1 với vùng tìm kiếm mới, ngắn hơn một nửa.' })
  }
}

/** Viết số nguyên theo nhóm ba chữ số, cách nhau bằng dấu cách như SGK. */
const so = (v: number): string => String(v).replace(/\B(?=(\d{3})+$)/g, ' ')

/** Trường hợp xấu nhất: số phần tử còn lại sau từng lần so sánh, cho tới khi hết. */
export function conLai(n: number): number[] {
  const kq = [n]
  while (kq[kq.length - 1] > 0) kq.push(Math.floor(kq[kq.length - 1] / 2))
  return kq
}
export const soLanNhiPhan = (n: number): number => conLai(n).length - 1

function canhNhanh(n: number): Canh[] {
  const con = conLai(n)
  const chung = { dau: 0, cuoi: -1, giua: -1, lat: [], dau2: '' as const, ketQua: 0, buoc: 0 }
  const kq: Canh[] = con.map((v, i) => ({
    ...chung,
    con: con.slice(0, i + 1),
    nhan: i === 0 ? 'Bắt đầu' : `Lần ${i}`,
    chu: i === 0 ? `Danh sách có ${so(n)} phần tử. Xét trường hợp xui nhất.` : v > 0 ? `So sánh một lần, từ ${so(con[i - 1])} phần tử chỉ còn nhiều nhất ${so(v)}.` : 'So với phần tử cuối cùng. Không còn gì để tìm.',
  }))
  kq.push({ ...chung, con, nhan: 'So với nhau', chu: `Tuần tự: nhiều nhất ${so(n)} lần so sánh. Nhị phân: nhiều nhất ${so(con.length - 1)} lần.` })
  return kq
}

export function init(p: Params): TrangThai {
  const ds = THE.slice(0, p.n)
  return { ...moKichBan(p.buoc === BUOC.nhanh ? canhNhanh(p.lon) : dungCanh(ds, p.can)), ds, can: p.can }
}
export const step = (s: TrangThai, dt: number): void => tienThoiGian(s, dt, NHIP)
export { loiKeCanh as loiKe } from '../../../../engine/models/kichBan.ts'
export const CHU = { can: 'Cần tìm', vung: 'vùng tìm kiếm', con: (v: number) => `còn ${so(v)}`, lan: (i: number) => (i === 0 ? 'Lúc đầu' : `Lần ${i}`) }
