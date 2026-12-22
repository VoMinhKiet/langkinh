// Model: ngăn xếp và hàng đợi cài bằng danh sách của Python, chạy thật từng dòng. Thuần TS, không React/DOM.
// Nguồn: Chuyên đề học tập Tin học 12 (Khoa học máy tính), Kết nối tri thức, Bài 1 "Mô hình dữ liệu ngăn xếp và hàng đợi" (trang 5–8), Bài 2 "Kiểu dữ liệu ngăn xếp" (9–12), Bài 4 "Kiểu dữ liệu hàng đợi" (16–19). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): SGK viết các hàm push, pop, top, enqueue, dequeue; ở đây viết thẳng lệnh của danh sách, tên hàm ghi ở chú thích.
import { mucCua } from '../../../../engine/models/cauTruc.ts'
import { type BaiPython, buocDang, loiKePython, moBaiPython, NHIP_PYTHON } from '../../../../engine/models/python/baiPython.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'


export const BUOC = { nganXep: 0, hangDoi: 1, dao: 2, ngoac: 3 }
export const GIA_TRI = [5, 8, 2, 6, 9]
export const DAY = [2, 5, 1, 0]
export const BIEU_THUC = ['(()())', '((())', '())(', '()()', ')(']
export const CHU = { dinh: 'đỉnh', rong: 'rỗng', dau: 'đầu', cuoi: 'cuối', quay: 'Quầy' }
const DAU = [
  'S là chồng đĩa. Đĩa mới đặt lên trên, lúc lấy cũng lấy từ trên xuống.',
  'Q là hàng người chờ mua trà sữa. Tới sau đứng cuối, đứng đầu được mua trước.',
  'Cất cả dãy A vào, rồi lấy ra cho tới khi hết. Dãy in ra có giống dãy ban đầu không?',
  'Dấu ( thì cất vào ngăn xếp. Dấu ) thì lấy một dấu ( ra để ghép cặp.',
]
export function maNguon(p: Params): string {
  const so = GIA_TRI.slice(0, p.vao)
  if (p.buoc === BUOC.nganXep) return ['S = []', ...so.map((v) => `S.append(${v})  # push`), 'print(S[len(S) - 1])  # top', ...Array.from({ length: p.ra }, () => 'print(S.pop())  # pop')].join('\n')
  if (p.buoc === BUOC.hangDoi) return ['Q = []', ...so.map((v) => `Q.append(${v})  # enqueue`), 'print(Q[0])  # front', ...Array.from({ length: p.ra }, () => 'print(Q.pop(0))  # dequeue')].join('\n')
  if (p.buoc === BUOC.dao) {
    const [ten, lay] = p.kieu ? ['Q', 'pop(0)'] : ['S', 'pop()']
    return `A = [${DAY.join(', ')}]\n${ten} = []\nfor x in A:\n    ${ten}.append(x)\nwhile len(${ten}) > 0:\n    print(${ten}.${lay}, end=' ')`
  }
  return `s = '${BIEU_THUC[p.bt]}'
S = []
dung = True
for c in s:
    if c == '(':
        S.append(c)
    elif len(S) > 0:
        S.pop()
    else:
        dung = False
print(dung and len(S) == 0)`
}
export const init = (p: Params): BaiPython => moBaiPython(maNguon(p))
export const step = (s: BaiPython, dt: number): void => tienThoiGian(s, dt, NHIP_PYTHON)
/** Bước này dùng hàng đợi hay ngăn xếp. */
export const laHangDoi = (p: Params): boolean => p.buoc === BUOC.hangDoi || (p.buoc === BUOC.dao && p.kieu === 1)
export const tenDay = (p: Params): string => (laHangDoi(p) ? 'Q' : 'S')
/** Nhiều phần tử nhất có thể có cùng lúc, để hình không đổi cỡ. */
export const toiDa = (p: Params): number => (p.buoc < BUOC.dao ? Math.max(3, p.vao) : p.buoc === BUOC.dao ? DAY.length : 3)
/** Dãy đang đọc và vị trí đang đọc (tính theo số lần lặp đã qua). */
export function dayDoc(s: BaiPython, p: Params): { muc: string[]; dang: number; nhan: string } | null {
  if (p.buoc < BUOC.dao) return null
  const muc = p.buoc === BUOC.dao ? DAY.map(String) : [...BIEU_THUC[p.bt]]
  const dong = p.buoc === BUOC.dao ? 3 : 4
  const qua = s.vet.buoc.slice(0, s.i)
  const lan = qua.filter((b) => b.dong === dong && b.loai === 'lap').length
  const het = qua.some((b) => b.dong === dong && b.loai === 'het-lap')
  return { muc, dang: het ? muc.length : lan - 1, nhan: p.buoc === BUOC.dao ? 'A' : 's' }
}
export function loiKe(s: BaiPython, p: Params): LoiKe {
  if (s.i === 0) return loiKePython(s, DAU[p.buoc])
  const b = buocDang(s)
  const day = mucCua(b, tenDay(p)) ?? []
  const dong = s.dong[b.dong - 1]
  if (b.loai === 'loi') return { nhan: 'Báo lỗi', chu: `${laHangDoi(p) ? 'Hàng đợi' : 'Ngăn xếp'} đã rỗng, không còn gì để lấy. Nên kiểm tra rỗng trước khi lấy.` }
  if (b.loai === 'xong') {
    if (p.buoc === BUOC.dao) return p.kieu ? { nhan: 'Giữ nguyên', chu: 'Vào trước thì ra trước, nên dãy in ra giống hệt dãy ban đầu.' } : { nhan: 'Bị đảo', chu: 'Vào sau thì ra trước, nên dãy in ra ngược với dãy ban đầu.' }
    if (p.buoc === BUOC.ngoac) return { nhan: 'Kết luận', chu: ketLuan(p.bt) }
    return p.buoc === BUOC.nganXep ? { nhan: 'Nhớ nhé', chu: 'Ngăn xếp: vào sau thì ra trước. Tiếng Anh viết tắt là LIFO.' } : { nhan: 'Nhớ nhé', chu: 'Hàng đợi: vào trước thì ra trước. Tiếng Anh viết tắt là FIFO.' }
  }
  if (p.buoc < BUOC.dao) {
    if (/append/.test(dong)) return laHangDoi(p) ? { nhan: 'Vào hàng', chu: `${day[day.length - 1]} tới, đứng vào cuối hàng.` } : { nhan: 'Đặt lên', chu: `Đặt ${day[day.length - 1]} lên trên cùng. Nó thành đỉnh mới.` }
    if (/pop/.test(dong)) return laHangDoi(p) ? { nhan: 'Ra khỏi hàng', chu: `${b.ra.trim().split('\n').at(-1)} đứng đầu nên được mua trước. Cả hàng bước lên một chỗ.` } : { nhan: 'Lấy ra', chu: `Chỉ lấy được ở đỉnh: ${b.ra.trim().split('\n').at(-1)} ra trước.` }
    if (/print/.test(dong)) return laHangDoi(p) ? { nhan: 'Nhìn đầu', chu: `Người đứng đầu là ${day[0]}. Chỉ nhìn thôi, chưa ai rời hàng.` } : { nhan: 'Nhìn đỉnh', chu: `Đỉnh là ${day[day.length - 1]}. Chỉ nhìn thôi, chưa lấy ra.` }
  }
  if (p.buoc === BUOC.ngoac) {
    if (/append/.test(dong)) return { nhan: 'Cất vào', chu: 'Gặp dấu mở ngoặc: cất vào ngăn xếp, đợi dấu đóng của nó.' }
    if (/pop/.test(dong)) return { nhan: 'Ghép cặp', chu: 'Gặp dấu đóng ngoặc: lấy một dấu mở ở đỉnh ra, thế là được một cặp.' }
    if (/dung = False/.test(dong)) return { nhan: 'Thừa', chu: 'Dấu đóng này không có dấu mở nào đợi sẵn. Biểu thức sai!' }
  }
  return loiKePython(s)
}
/** Kết luận viết theo đúng kết quả thật của biểu thức. */
export function ketLuan(bt: number): string {
  let mo = 0
  for (const c of BIEU_THUC[bt]) {
    mo += c === '(' ? 1 : -1
    if (mo < 0) return `${BIEU_THUC[bt]} sai: có dấu đóng đứng trước dấu mở của nó.`
  }
  return mo ? `${BIEU_THUC[bt]} sai: còn thừa ${mo} dấu mở chưa được đóng.` : `${BIEU_THUC[bt]} đúng: mọi dấu mở đều có dấu đóng.`
}
