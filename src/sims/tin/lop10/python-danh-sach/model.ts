// Model: danh sách, duyệt và các lệnh thêm, xóa. Mọi giá trị lấy từ bộ chạy Python (engine/models/python). Thuần TS, không React/DOM.
// Nguồn: Tin học 10, Kết nối tri thức, Bài 22 "Kiểu dữ liệu danh sách" (trang 115–119), Bài 23 "Một số lệnh làm việc với dữ liệu danh sách" (120–124). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
import { type BaiPython, buocDang, loiKePython, moBaiPython, NHIP_PYTHON, soBien } from '../../../../engine/models/python/baiPython.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { chiSo: 0, duyet: 1, themXoa: 2, soAm: 3 }
export const DAY = ['3, -1, -4, 5', '2, 6, 8', '-2, -3, -7']
const DAU = ['Danh sách như đoàn tàu, mỗi toa chở một phần tử. Số toa đếm từ 0.', 'append thêm vào cuối. Rồi i đi qua từng toa để cộng dồn.', 'insert chèn, del xóa theo vị trí, remove xóa theo giá trị.', 'Xóa mọi số âm. Xóa xong thì toa sau dồn lên đúng chỗ i.']
export const maNguon = (p: Params): string => [
  `A = [5, 8, 2, 9]
print(len(A))
print(A[${p.vt}])
print(A[len(A) - 1])
A[${p.vt}] = ${p.x}
print(A)`,
  `A = [5, 8]
A.append(${p.x})
S = 0
for i in range(len(A)):
    S = S + A[i]
print('Tổng:', S)
print('Trung bình:', S / len(A))`,
  `A = [5, 8, 2, 9]
A.insert(${p.vt}, ${p.x})
del A[0]
A.remove(9)
print(${p.x} in A)
A.clear()
print(len(A))`,
  `A = [${DAY[p.day]}]
i = 0
while i < len(A):
    if A[i] < 0:
        del A[i]
    else:
        i = i + 1
print(A)`,
][p.buoc]
export const init = (p: Params): BaiPython => moBaiPython(maNguon(p))
export const step = (s: BaiPython, dt: number): void => tienThoiGian(s, dt, NHIP_PYTHON)
export const loiKe = (s: BaiPython, p: Params): LoiKe => loiKePython(s, DAU[p.buoc])
export const TRONG = 'Chưa có biến đơn nào'
/** Đoàn tàu A ở cảnh đang xem: các phần tử, toa vừa đổi và chỉ số i (nếu i đang trỏ vào một toa). */
export function doanTau(s: BaiPython): { ten: string; muc: string[]; vua: Set<number>; conTro?: { i: number; ten: string } } {
  const b = buocDang(s)
  const muc = b.khung[0].bien.find((v) => v.ten === 'A')?.muc ?? []
  const i = soBien(b, 'i')
  return { ten: 'A', muc, vua: new Set(b.doi.flatMap((d) => (d.ten === 'A' && d.chiSo !== undefined ? [d.chiSo] : []))), ...(i >= 0 && i < muc.length ? { conTro: { i, ten: 'i' } } : {}) }
}
