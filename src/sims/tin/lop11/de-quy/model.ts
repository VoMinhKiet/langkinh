// Model: đệ quy, Tháp Hà Nội, chia để trị và duyệt quay lui. Chạy thật bằng bộ chạy Python (engine/models/python). Thuần TS, không React/DOM.
// Nguồn: Chuyên đề học tập Tin học 11 (Khoa học máy tính), Kết nối tri thức, Chuyên đề 1 "Đệ quy" (Bài 1–5), Chuyên đề 2 "Chia để trị", Chuyên đề 3 "Duyệt". (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): ở bước Xếp hậu, các dòng bên trong hàm kiểm tra được gộp lại và bài dừng ở cách xếp đầu tiên tìm được.
import { type BaiPython, buocDang, loiKePython, moBaiPython, NHIP_PYTHON, soBien } from '../../../../engine/models/python/baiPython.ts'
import { sangBuocSau, tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { giaiThua: 0, thap: 1, luyThua: 2, hau: 3 }
export const SO_HAU = 4
const DAU = ['Muốn tính n! thì tính (n − 1)! trước, rồi nhân thêm n.', 'Chuyển cả tháp từ A sang C. Mỗi lần một đĩa, đĩa to không đè đĩa nhỏ.', 'Tính 2 mũ n bằng cách chia đôi số mũ rồi nhân kết quả với chính nó.', 'Đặt mỗi hàng một quân hậu, không quân nào ăn được quân nào.']
export const maNguon = (p: Params): string => [
  `def gt(n):
    if n == 0:
        return 1
    return n * gt(n - 1)
print(gt(${p.n}))`,
  `def hanoi(n, a, b, c):
    if n == 1:
        print(a, '->', c)
    else:
        hanoi(n - 1, a, c, b)
        print(a, '->', c)
        hanoi(n - 1, b, a, c)
hanoi(${p.d}, 'A', 'B', 'C')`,
  `def mu(n):
    if n == 0:
        return 1
    h = mu(n // 2)
    if n % 2 == 0:
        return h * h
    return h * h * 2
print(mu(${p.mu}))`,
  `def duoc(r, c):
    for i in range(r):
        d = abs(x[i] - c)
        if d in [0, r - i]:
            return False
    return True
def dat(r):
    if r == ${SO_HAU}:
        print(x)
        return
    for c in range(${SO_HAU}):
        if duoc(r, c):
            x.append(c)
            dat(r + 1)
            x.pop()
x = []
dat(0)`,
][p.buoc]
export function init(p: Params): BaiPython {
  const s = moBaiPython(maNguon(p))
  if (p.buoc !== BUOC.hau) return s
  // Gộp các dòng bên trong hàm duoc, và dừng ngay sau lần in đầu tiên.
  const cuoi = s.vet.buoc.findIndex((b) => b.loai === 'in')
  const buoc = s.vet.buoc.slice(0, cuoi + 1).filter((b) => b.dong > 6)
  return { ...s, tong: buoc.length + 1, vet: { ...s.vet, buoc, ra: buoc[buoc.length - 1].ra } }
}
export const step = (s: BaiPython, dt: number): void => tienThoiGian(s, dt, NHIP_PYTHON)
export const COC = ['A', 'B', 'C']
/** Các đĩa trên ba cọc sau khi làm theo những dòng đã in. */
export function coc(ra: string, d: number): number[][] {
  const kq: number[][] = [Array.from({ length: d }, (_, i) => d - i), [], []]
  for (const l of ra.trim().split('\n').filter(Boolean)) {
    const [a, b] = l.split(' -> ').map((t) => COC.indexOf(t))
    kq[b].push(kq[a].pop()!)
  }
  return kq
}
/** Trạng thái tháp ở cảnh đang xem, kèm đĩa đang bay tới cảnh sau. */
export function thap(s: BaiPython, p: Params): { coc: number[][]; tong: number; ten: string[]; bay?: { tu: number; den: number; u: number } } {
  const ra = buocDang(s).ra
  const sau = s.vet.buoc[Math.min(s.i, s.vet.buoc.length - 1)]?.ra ?? ra
  const u = sangBuocSau(s, NHIP_PYTHON, 0.7)
  const them = sau.length > ra.length && u > 0 ? sau.slice(ra.length).trim().split(' -> ').map((t) => COC.indexOf(t)) : null
  return { coc: coc(ra, p.d), tong: p.d, ten: COC, ...(them ? { bay: { tu: them[0], den: them[1], u } } : {}) }
}
export interface Goi { ten: string; viec: string; ra?: string }
/** Chồng lời gọi: mỗi khung hàm là một tầng; tầng vừa trả về hiện kết quả. */
export function chong(s: BaiPython, p: Params): Goi[] {
  const b = buocDang(s)
  const f = p.buoc === BUOC.giaiThua ? 'gt' : 'mu'
  const kq = b.khung.slice(1).map((k): Goi => {
    const n = Number(k.bien.find((v) => v.ten === 'n')?.giaTri)
    return { ten: `${f}(${n})`, viec: n === 0 ? 'cơ sở' : f === 'gt' ? `${n} * gt(${n - 1})` : n % 2 ? `mu(${n >> 1})² × 2` : `mu(${n >> 1})²` }
  })
  if (b.loai === 'tra-ve' && kq.length) kq[kq.length - 1].ra = /Trả (.+) về nơi gọi/.exec(b.giai)?.[1]
  return kq
}
/** Chồng cao nhất trong cả lượt chạy, để hình không đổi cỡ giữa chừng. */
export const caoNhat = (s: BaiPython): number => Math.max(1, ...s.vet.buoc.map((b) => b.khung.length - 1))
/** Bàn cờ ở cảnh đang xem. */
export function banCo(s: BaiPython): { n: number; hau: number[]; thu?: { r: number; c: number; duoc?: boolean } } {
  const b = buocDang(s)
  const hau = (b.khung[0].bien.find((v) => v.ten === 'x')?.muc ?? []).map(Number)
  const [r, c] = [soBien(b, 'r'), soBien(b, 'c')]
  if (b.loai === 'lap') return { n: SO_HAU, hau, thu: { r, c } }
  if (b.dong === 12 && (b.loai === 'dung' || b.loai === 'sai')) return { n: SO_HAU, hau, thu: { r, c, duoc: b.loai === 'dung' } }
  return { n: SO_HAU, hau }
}
export function loiKe(s: BaiPython, p: Params): LoiKe {
  const b = buocDang(s)
  if (p.buoc === BUOC.hau && s.i) {
    const { hau, thu } = banCo(s)
    if (b.loai === 'in') return { nhan: 'Tìm được', chu: `Bốn quân hậu ở các cột ${hau.join(', ')}. Không quân nào ăn được quân nào.` }
    if (thu) return thu.duoc === undefined ? { nhan: `Hàng ${thu.r}`, chu: `Thử đặt quân hậu vào cột ${thu.c}.` } : thu.duoc ? { nhan: 'Được', chu: `Cột ${thu.c} an toàn, không quân nào ăn tới.` } : { nhan: 'Không được', chu: `Cột ${thu.c} bị một quân phía trên ăn. Thử cột khác.` }
    if (b.dong === 15) return { nhan: 'Quay lui', chu: 'Bí rồi! Nhấc quân hậu vừa đặt ra để thử cột khác.' }
    if (b.loai === 'het-lap') return { nhan: 'Bí', chu: `Đã thử hết các cột của hàng ${soBien(b, 'r')}. Phải quay về hàng trước.` }
    if (b.dong === 13) return { nhan: 'Đặt', chu: `Đặt quân hậu vào hàng ${soBien(b, 'r')}, cột ${soBien(b, 'c')}.` }
  }
  if (p.buoc === BUOC.thap && s.i === s.tong - 1) return { nhan: 'Xong', chu: `Chuyển ${p.d} đĩa hết ${2 ** p.d - 1} lần, đúng bằng 2 mũ ${p.d} trừ 1.` }
  return loiKePython(s, DAU[p.buoc])
}
