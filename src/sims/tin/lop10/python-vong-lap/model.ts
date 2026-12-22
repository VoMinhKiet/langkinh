// Model: lệnh lặp for, range và while. Mọi giá trị lấy từ bộ chạy Python (engine/models/python). Thuần TS, không React/DOM.
// Nguồn: Tin học 10, Kết nối tri thức, Bài 20 "Câu lệnh lặp for" (trang 106–109), Bài 21 "Câu lệnh lặp while" (110–114). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Ví dụ cộng số chẵn, tổng bình phương và liệt kê ước là các ví dụ, nhiệm vụ của SGK; giới hạn của while cho đổi để vết chạy ngắn.
import { type BaiPython, loiKePython, moBaiPython, NHIP_PYTHON } from '../../../../engine/models/python/baiPython.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { range: 0, tong: 1, while: 2, uoc: 3 }
const DAU = ['range(a, b) gồm các số từ a tới b − 1. Biến i lần lượt nhận từng số.', 'Tính tổng các số chẵn nhỏ hơn n. S là chiếc hộp cộng dồn.', 'Cộng 1² + 2² + 3² + … chừng nào k × k còn nhỏ hơn giới hạn.', 'Thử từng số k từ 1 tới n: số nào chia hết n thì in ra.']
export const maNguon = (p: Params): string => [
  `for i in range(${p.dau}, ${p.cuoi}):
    print(i)
print('Hết')`,
  `n = ${p.n}
S = 0
for i in range(n):
    if i % 2 == 0:
        S = S + i
print('Tổng chẵn:', S)`,
  `S = 0
k = 1
while k * k < ${p.gh}:
    S = S + k * k
    k = k + 1
print('k =', k)
print('S =', S)`,
  `n = ${p.n}
for k in range(1, n + 1):
    if n % k == 0:
        print(k, end=' ')`,
][p.buoc]
export const init = (p: Params): BaiPython => moBaiPython(maNguon(p))
export const step = (s: BaiPython, dt: number): void => tienThoiGian(s, dt, NHIP_PYTHON)
export const loiKe = (s: BaiPython, p: Params): LoiKe => loiKePython(s, p.buoc === BUOC.range && p.dau >= p.cuoi ? `Từ ${p.dau} không đi lên tới ${p.cuoi} được: vùng giá trị rỗng, vòng lặp không chạy lần nào.` : DAU[p.buoc])
/** Trạng thái dải số ở cảnh đang xem. */
export function daiSo(s: BaiPython, p: Params): { tu: number; den: number; dang?: number; chon: Set<number>; qua: Set<number> } {
  const ten = p.buoc === BUOC.uoc ? 'k' : 'i'
  const [chon, qua] = [new Set<number>(), new Set<number>()]
  let dang: number | undefined
  for (const b of s.vet.buoc.slice(0, s.i)) {
    if (b.loai === 'lap') {
      dang = Number(b.khung[0].bien.find((v) => v.ten === ten)?.giaTri)
      qua.add(dang)
      if (p.buoc === BUOC.range) chon.add(dang)
    } else if (b.loai === 'dung' && dang !== undefined) chon.add(dang)
    else if (b.loai === 'het-lap') dang = undefined
  }
  return { tu: p.buoc === BUOC.uoc ? 1 : 0, den: p.buoc === BUOC.range ? 12 : p.buoc === BUOC.tong ? p.n - 1 : p.n, dang, chon, qua }
}
/** Các hình vuông đã cộng ở bước while; `thu` là hình đang thử, `duoc` cho biết điều kiện đúng hay sai. */
export function oVuong(s: BaiPython): { da: number[]; thu?: number; duoc?: boolean } {
  const da: number[] = []
  let thu: number | undefined
  let duoc: boolean | undefined
  for (const b of s.vet.buoc.slice(0, s.i)) {
    const k = Number(b.khung[0].bien.find((v) => v.ten === 'k')?.giaTri)
    if (b.loai === 'dung' || b.loai === 'sai') [thu, duoc] = [k, b.loai === 'dung']
    else if (b.loai === 'gan' && b.doi[0]?.ten === 'S' && duoc) {
      da.push(k)
      thu = undefined
    }
  }
  return { da, thu, duoc }
}
