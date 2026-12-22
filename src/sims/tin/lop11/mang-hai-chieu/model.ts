// Model: mảng hai chiều trong Python là danh sách của các danh sách. Mọi giá trị lấy từ bộ chạy Python (engine/models/python). Thuần TS, không React/DOM.
// Nguồn: Tin học 11 (Khoa học máy tính), Kết nối tri thức, Bài 17 "Dữ liệu mảng một chiều và hai chiều" (trang 81–85), Bài 18 thực hành (86–88). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// UnitMatrix(n) là bài vận dụng của SGK, viết thẳng không dùng hàm để nhìn rõ từng dòng.
import { type BaiPython, buocDang, loiKePython, moBaiPython, NHIP_PYTHON, soBien } from '../../../../engine/models/python/baiPython.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { o: 0, duyet: 1, hang: 2, cheo: 3 }
export const DIEM = '[[8, 7, 9], [5, 9, 6], [10, 6, 8]]'
const DAU = ['Ba bạn, mỗi bạn ba điểm. Hàng là bạn, cột là bài kiểm tra.', 'Hai vòng lặp lồng nhau: i chọn hàng, j chạy hết các cột của hàng đó.', 'Mỗi phần tử của A là cả một hàng, tức là một danh sách.', 'Tạo bảng n hàng n cột có số 1 trên đường chéo, còn lại là 0.']
export const maNguon = (p: Params): string => [
  `A = ${DIEM}
print(len(A), len(A[0]))
print(A[${p.r}])
print(A[${p.r}][${p.c}])
A[${p.r}][${p.c}] = ${p.x}
print(A[${p.r}])`,
  `A = ${DIEM}
S = 0
for i in range(len(A)):
    for j in range(len(A[i])):
        S = S + A[i][j]
print('Tổng:', S)`,
  `A = ${DIEM}
for hang in A:
    tb = sum(hang) / len(hang)
    print(round(tb, 1))`,
  `n = ${p.n}
A = []
for i in range(n):
    hang = [0] * n
    hang[i] = 1
    A.append(hang)
print(A)`,
][p.buoc]
export const init = (p: Params): BaiPython => moBaiPython(maNguon(p))
export const step = (s: BaiPython, dt: number): void => tienThoiGian(s, dt, NHIP_PYTHON)
export const loiKe = (s: BaiPython, p: Params): LoiKe => loiKePython(s, DAU[p.buoc])
export const TRONG = 'Chưa có biến đơn nào'
/** Bảng ô ở cảnh đang xem: nội dung, ô đang trỏ, ô vừa đổi, ô đã đi qua. */
export function luoi(s: BaiPython, p: Params): { hang: string[][]; i?: number; j?: number; vua: Set<string>; qua: Set<string> } {
  const b = buocDang(s)
  const A = b.khung[0].bien.find((v) => v.ten === 'A')
  let hang = A?.hang ?? []
  const [vua, qua] = [new Set<string>(), new Set<string>()]
  let i: number | undefined
  let j: number | undefined
  if (p.buoc === BUOC.o) {
    if (b.dong >= 3 && b.loai !== 'xong') i = p.r
    if (b.dong === 4 || b.dong === 5) j = p.c
    if (b.dong === 5) vua.add(`${p.r},${p.c}`)
  } else if (p.buoc === BUOC.duyet) {
    const vet = s.vet.buoc.slice(0, s.i)
    for (const v of vet) if (v.dong === 5) qua.add(`${soBien(v, 'i')},${soBien(v, 'j')}`)
    if (b.dong >= 3 && b.dong <= 5 && b.loai !== 'het-lap') {
      i = soBien(b, 'i')
      if (b.dong >= 4) j = soBien(b, 'j')
    } else if (b.dong === 4) i = soBien(b, 'i')
  } else if (p.buoc === BUOC.hang) {
    const lan = s.vet.buoc.slice(0, s.i).filter((v) => v.loai === 'lap').length
    if (lan && b.loai !== 'het-lap' && b.loai !== 'xong') i = lan - 1
  } else {
    // Hàng đang dựng nằm chờ ở cuối bảng, thêm vào A rồi mới thành hàng thật.
    const dung = b.khung[0].bien.find((v) => v.ten === 'hang')?.muc
    if (dung && (b.dong === 4 || b.dong === 5)) hang = [...hang, dung]
    if (b.dong >= 4 && b.dong <= 6) i = hang.length - 1
    if (b.dong === 5) {
      j = soBien(b, 'i')
      vua.add(`${i},${j}`)
    }
  }
  return { hang, vua, qua, ...(i === undefined ? {} : { i }), ...(j === undefined ? {} : { j }) }
}
