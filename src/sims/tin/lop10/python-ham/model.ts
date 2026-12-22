// Model: định nghĩa hàm, tham số, giá trị trả về và phạm vi của biến. Mọi giá trị lấy từ bộ chạy Python (engine/models/python). Thuần TS, không React/DOM.
// Nguồn: Tin học 10, Kết nối tri thức, Bài 26 "Hàm trong Python" (trang 134–137), Bài 27 "Tham số của hàm" (138–141), Bài 28 "Phạm vi của biến" (142–146). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// prime(n), f_sum(A, b) và chuyện biến t trong, ngoài hàm là các ví dụ của SGK, viết gọn lại cho vừa màn hình.
import { type BaiPython, buocDang, loiKePython, moBaiPython, NHIP_PYTHON } from '../../../../engine/models/python/baiPython.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { goi: 0, tra: 1, thamSo: 2, phamVi: 3 }
const DAU = ['def chỉ ghi nhớ cách làm. Có người gọi tên thì hàm mới chạy.', 'Đếm ước nhỏ hơn n. Số nguyên tố chỉ có một ước như thế là 1.', 'Tính tổng các số lớn hơn b. Mỗi lần gọi đưa vào một b khác.', 'Trong hàm và ngoài hàm đều có t. Có phải cùng một hộp?']
export const maNguon = (p: Params): string => [
  `def chao(ten):
    print('Chào', ten)
chao('An')
chao('Bình')
print('Xong')`,
  `def prime(n):
    C = 0
    for k in range(1, n):
        if n % k == 0:
            C = C + 1
    return C == 1
print(prime(${p.n}))`,
  `def f_sum(A, b):
    S = 0
    for x in A:
        if x > b:
            S = S + x
    return S
print(f_sum([2, 4, 6], 0))
print(f_sum([2, 4, 6], ${p.b}))`,
  `def f(n):
${p.tc ? '    global t\n' : ''}    t = n + 1
    print('Trong hàm:', t)
t = 10
f(5)
print('Ngoài hàm:', t)`,
][p.buoc]
export const init = (p: Params): BaiPython => moBaiPython(maNguon(p))
export const step = (s: BaiPython, dt: number): void => tienThoiGian(s, dt, NHIP_PYTHON)
export const loiKe = (s: BaiPython, p: Params): LoiKe => loiKePython(s, DAU[p.buoc])
export const TEN_HAM = ['chao', 'prime', 'f_sum', 'f']
const SO_THAM_SO = [1, 1, 2, 1]
/** Cỗ máy hàm ở cảnh đang xem: đối số của lần gọi gần nhất, đang chạy hay không, đã trả về gì. */
export function mayHam(s: BaiPython, p: Params): { ten: string; vao: string[]; ra?: string; dangChay: boolean } {
  let vao: string[] = []
  let ra: string | undefined
  for (const b of s.vet.buoc.slice(0, s.i)) {
    if (b.loai === 'goi') {
      vao = b.khung[b.khung.length - 1].bien.slice(0, SO_THAM_SO[p.buoc]).map((v) => `${v.ten} = ${v.giaTri}`)
      ra = undefined
    } else if (b.loai === 'tra-ve') ra = /Trả (.+) về nơi gọi/.exec(b.giai)?.[1]
  }
  return { ten: TEN_HAM[p.buoc], vao, ra, dangChay: buocDang(s).khung.length > 1 }
}
