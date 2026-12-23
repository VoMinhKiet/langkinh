// Model: sắp xếp nổi bọt và sắp xếp chọn theo cách mô tả của lớp 7. Thuần TS, không React/DOM.
// Nguồn: Tin học 7, Kết nối tri thức, Bài 16 "Thuật toán sắp xếp" (trang 78–82).
// - Nổi bọt: so hai phần tử cạnh nhau đi từ CUỐI dãy ngược lên, phần tử nhỏ nhất nổi lên vị trí đầu.
// - Chọn: so phần tử ở vị trí đang xét với TỪNG phần tử phía sau, nhỏ hơn thì hoán đổi NGAY (khác cách của lớp 11: tìm nhỏ nhất rồi mới đổi một lần).
// (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
import { moKichBan, type KichBan } from '../../../../engine/models/kichBan.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const NHIP = 2
export const KIEU = { noiBot: 0, chon: 1 }

export const CAC_BUOC: readonly (readonly string[])[] = [
  [
    '1. Bắt đầu từ vị trí đầu tiên, thực hiện vòng lặp:',
    '1.1. So sánh hai phần tử đứng cạnh nhau, từ cuối dãy ngược lên vị trí đang xét.',
    '1.2. Phần tử đứng sau nhỏ hơn phần tử đứng trước thì đổi chỗ chúng cho nhau.',
    '1.3. Hết vòng lặp, phần tử nhỏ nhất của phần còn lại đã nổi lên vị trí đang xét.',
    '2. Làm tương tự với vị trí tiếp theo, cho đến hết dãy.',
  ],
  [
    '1. Bắt đầu từ vị trí đầu tiên, thực hiện vòng lặp:',
    '1.1. So sánh từng phần tử phía sau với phần tử ở vị trí đang xét.',
    '1.2. Phần tử phía sau nhỏ hơn thì hoán đổi nó với phần tử ở vị trí đang xét.',
    '1.3. Hết vòng lặp, vị trí đang xét giữ phần tử nhỏ nhất của phần còn lại.',
    '2. Làm tương tự với vị trí tiếp theo, tới trước phần tử cuối cùng.',
  ],
]

export interface Canh extends LoiKe {
  /** Dòng của thuật toán đang làm (1–5), 0 là chưa bắt đầu hoặc đã xong. */
  buoc: number
  /** Vị trí đang đứng (từ 0) của từng số, theo thứ tự ban đầu. */
  cho: number[]
  /** Vị trí đang xét của vòng lặp ngoài, -1 là chưa có. */
  xet: number
  /** Hai số đang được so. */
  so: number[]
  /** Số vị trí đầu dãy đã xong hẳn. */
  xong: number
  soSanh: number
  doiCho: number
}
export interface TrangThai extends KichBan<Canh> {
  v: number[]
  kieu: number
}

export function dungCanh(kieu: number, v: readonly number[]): Canh[] {
  const n = v.length
  let cho = v.map((_, i) => i)
  let [soSanh, doiCho] = [0, 0]
  const o = (vt: number) => cho.indexOf(vt)
  const day = () => cho.map((_, vt) => v[o(vt)]).join(', ')
  const kq: Canh[] = []
  const ghi = (buoc: number, xet: number, so: number[], xong: number, nhan: string, chu: string) => kq.push({ buoc, cho: [...cho], xet, so, xong, soSanh, doiCho, nhan, chu })
  const doi = (a: number, b: number) => {
    const [x, y] = [o(a), o(b)]
    cho = [...cho]
    cho[x] = b
    cho[y] = a
    doiCho++
  }
  ghi(0, -1, [], 0, 'Đề bài', kieu === KIEU.noiBot ? `Dãy số ${day()} ở trong cột nước. Khối mang số nhỏ phải nổi lên trên.` : `Dãy số ${day()} trên các khối gỗ. Xếp lại từ nhỏ đến lớn.`)
  for (let i = 0; i < n - 1; i++) {
    ghi(i === 0 ? 1 : 5, i, [], i, `Vị trí ${i + 1}`, i === 0 ? 'Vòng lặp thứ nhất: tìm số cho vị trí đầu tiên.' : `Làm tương tự với vị trí ${i + 1}. Các vị trí trước đó đã xong.`)
    if (kieu === KIEU.noiBot) {
      for (let j = n - 1; j > i; j--) {
        const [sau, truoc] = [v[o(j)], v[o(j - 1)]]
        soSanh++
        ghi(2, i, [o(j), o(j - 1)], i, 'So sánh', sau < truoc ? `${sau} đứng sau, nhỏ hơn ${truoc}: chưa đúng thứ tự.` : `${sau} đứng sau, không nhỏ hơn ${truoc}: giữ nguyên.`)
        if (sau < truoc) {
          doi(j, j - 1)
          ghi(3, i, [], i, 'Đổi chỗ', `${sau} nổi lên vị trí ${j}, ${truoc} chìm xuống vị trí ${j + 1}.`)
        }
      }
    } else {
      for (let j = i + 1; j < n; j++) {
        const [sau, dau] = [v[o(j)], v[o(i)]]
        soSanh++
        ghi(2, i, [o(j), o(i)], i, 'So sánh', sau < dau ? `${sau} ở vị trí ${j + 1} nhỏ hơn ${dau} ở vị trí ${i + 1}: chưa đúng thứ tự.` : `${sau} ở vị trí ${j + 1} không nhỏ hơn ${dau} ở vị trí ${i + 1}: giữ nguyên.`)
        if (sau < dau) {
          doi(j, i)
          ghi(3, i, [], i, 'Hoán đổi', `${sau} về vị trí ${i + 1}, ${dau} ra vị trí ${j + 1}.`)
        }
      }
    }
    ghi(4, i, [], i + 1, `Xong chỗ ${i + 1}`, `Vị trí ${i + 1} đã có số đúng: ${v[o(i)]}. Từ nay không đụng tới nữa.`)
  }
  ghi(0, -1, [], n, 'Xong', `Chỉ còn một số cuối nên nó tự đúng chỗ. Dãy đã xếp: ${day()}.`)
  return kq
}

export function init(p: Params): TrangThai {
  const v = Array.from({ length: p.n }, (_, i) => p[`v${i + 1}`])
  return { ...moKichBan(dungCanh(p.kieu, v)), v, kieu: p.kieu }
}
export const step = (s: TrangThai, dt: number): void => tienThoiGian(s, dt, NHIP)
export { loiKeCanh as loiKe } from '../../../../engine/models/kichBan.ts'
export const CHU = { dauDay: 'đầu dãy', cuoiDay: 'cuối dãy', xet: 'đang xét', xong: 'đã xong' }
/** Phép so ở cảnh đang xem: số đứng sau có nhỏ hơn số đứng trước không. */
export function theSo(s: TrangThai): { chu: string; dung: boolean } | null {
  const { so } = s.canh[s.i]
  if (so.length < 2) return null
  const [a, b] = so.map((k) => s.v[k])
  return { chu: `${a} < ${b}`, dung: a < b }
}
