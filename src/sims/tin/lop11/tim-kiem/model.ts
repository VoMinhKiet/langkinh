// Model: tìm kiếm tuần tự, tìm kiếm nhị phân và số lần chia đôi. Chạy thật bằng bộ chạy Python (engine/models/python). Thuần TS, không React/DOM.
// Nguồn: Tin học 11 (Khoa học máy tính), Kết nối tri thức, Bài 19 "Bài toán tìm kiếm" (trang 89–93), Bài 20 thực hành (94–98). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Dãy A là dãy trong câu hỏi 1 của SGK (Bài 19); tìm nhị phân dùng đúng các số đó đã xếp tăng dần.
import { type BaiPython, buocDang, loiKePython, moBaiPython, NHIP_PYTHON, soBien } from '../../../../engine/models/python/baiPython.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { tuanTu: 0, nhiPhan: 1, chiaDoi: 2 }
export const DAY = [1, 91, 45, 23, 67, 9, 10, 47, 90, 46, 86]
export const DAY_XEP = [...DAY].sort((a, b) => a - b)
export const SO_THE = [11, 100, 1000, 1000000]
const DAU = ['Các thẻ úp mặt, chưa theo thứ tự. Đành lật lần lượt từ đầu.', 'Các thẻ úp mặt nhưng đã xếp tăng dần. Hãy lật tấm ở giữa trước.', 'Mỗi lần lật, số thẻ còn lại giảm một nửa. Đếm xem mấy lần thì hết.']
export const maNguon = (p: Params): string => [
  `def LinearSearch(A, K):
    for i in range(len(A)):
        if A[i] == K:
            return i
    return -1
A = [${DAY.join(', ')}]
print(LinearSearch(A, ${p.K}))`,
  `def BinarySearch(A, K):
    left = 0
    right = len(A) - 1
    while left <= right:
        mid = (left + right) // 2
        if A[mid] == K:
            return mid
        elif A[mid] < K:
            left = mid + 1
        else:
            right = mid - 1
    return -1
A = [${DAY_XEP.join(', ')}]
print(BinarySearch(A, ${p.K}))`,
  `n = ${SO_THE[p.N]}
dem = 0
while n > 0:
    n = n // 2
    dem = dem + 1
print('Lật nhiều nhất', dem, 'lần')`,
][p.buoc]
export const init = (p: Params): BaiPython => moBaiPython(maNguon(p))
export const step = (s: BaiPython, dt: number): void => tienThoiGian(s, dt, NHIP_PYTHON)
export const CHU = { tim: (k: number) => `K = ${k}` }
/** Các thẻ ở cảnh đang xem. */
export function theBai(s: BaiPython, p: Params): { nhan: string; so: string[]; mo: Set<number>; bo: Set<number>; dang?: number; thay?: number; moc: { i: number; ten: string }[] } {
  const nhi = p.buoc === BUOC.nhiPhan
  const so = nhi ? DAY_XEP : DAY
  const [mo, bo] = [new Set<number>(), new Set<number>()]
  let dang: number | undefined
  let thay: number | undefined
  let moc: { i: number; ten: string }[] = []
  for (const b of s.vet.buoc.slice(0, s.i)) {
    if (b.khung.length < 2) {
      if (thay === undefined) dang = undefined
      if (b.loai !== 'goi') moc = []
      continue
    }
    const v = (t: string) => soBien(b, t)
    if (!nhi) {
      if (b.loai === 'lap') dang = v('i')
      if (b.dong === 3) {
        mo.add(v('i'))
        if (b.loai === 'dung') thay = v('i')
        else bo.add(v('i'))
      }
      moc = dang === undefined || b.loai === 'het-lap' ? [] : [{ i: dang, ten: 'i' }]
    } else {
      const [l, r, m] = [v('left'), v('right'), v('mid')]
      if (b.dong === 5) dang = m
      if (b.dong === 6) {
        mo.add(m)
        if (b.loai === 'dung') thay = m
      }
      if (!Number.isNaN(l) && !Number.isNaN(r)) so.forEach((_, i) => (i < l || i > r) && bo.add(i))
      if (b.dong === 9 || b.dong === 11) dang = undefined
      moc = [...(Number.isNaN(l) ? [] : [{ i: l, ten: 'left' }]), ...(dang === undefined ? [] : [{ i: dang, ten: 'mid' }]), ...(Number.isNaN(r) ? [] : [{ i: r, ten: 'right' }])]
    }
  }
  return { nhan: CHU.tim(p.K), so: so.map(String), mo, bo, moc, ...(dang === undefined ? {} : { dang }), ...(thay === undefined ? {} : { thay }) }
}
export function loiKe(s: BaiPython, p: Params): LoiKe {
  if (s.i === s.tong - 1 && p.buoc !== BUOC.chiaDoi) {
    const { mo, thay } = theBai(s, p)
    return thay === undefined ? { nhan: 'Không có', chu: `Đã lật ${mo.size} thẻ mà không thấy ${p.K}, nên trả về −1.` } : { nhan: 'Tìm thấy', chu: `Số ${p.K} ở vị trí ${thay}. Phải lật ${mo.size} thẻ.` }
  }
  return loiKePython(s, DAU[p.buoc])
}
/** Thanh số thẻ còn lại ở bước chia đôi. */
export function thanh(s: BaiPython, p: Params): { n: number; goc: number; chu: string } {
  const goc = SO_THE[p.N]
  const n = s.i ? soBien(buocDang(s), 'n') : goc
  return { n, goc, chu: `Còn ${n.toLocaleString('vi-VN')} thẻ` }
}
