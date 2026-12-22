// Model: cây nhị phân lưu bằng mảng, ba cách duyệt, chèn và tìm trên cây tìm kiếm nhị phân. Chạy thật từng dòng. Thuần TS, không React/DOM.
// Nguồn: Chuyên đề học tập Tin học 12 (Khoa học máy tính), Kết nối tri thức, Bài 6 "Cây nhị phân" (trang 23–29), Bài 7 "Cây tìm kiếm nhị phân" (30–36), Bài 9 "Các thuật toán duyệt trên cây tìm kiếm nhị phân". (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): nút viết bằng danh sách [khóa, cây trái, cây phải] thay cho lớp Node của SGK; bước Chèn chỉ dừng ở các dòng so sánh, tạo nút và gắn nút.
import { type CanhHinh, chieuCao, choMang, docCay, duyetGiua, mucMang, type NutHinh, xepCay } from '../../../../engine/models/cauTruc.ts'
import { type BaiPython, buocDang, giaTriBien, loiKePython, moBaiPython, NHIP_PYTHON } from '../../../../engine/models/python/baiPython.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'
import type { BuocChay } from '../../../../engine/models/python/chay.ts'

export const BUOC = { chaCon: 0, duyet: 1, chen: 2, tim: 3 }
export const MANG = [2, 1, 8, 10, 0, 5, 9, 4, 7, 3]
export const CHU_CAI = ['A', 'B', 'C', 'D', 'E', 'F']
export const THU_TU = [[11, 4, 20, 7, 15], [3, 1, 6, 5, 0], [1, 2, 3, 4, 5], [10, 1, 2, 11, 8]]
export const CAY_TIM = '[11, [4, None, [7, None, None]], [20, [15, None, [16, None, None]], None]]'
export const CHU = { ra: 'Đã in', mang: 'A' }
const DAU = [
  'Cây mọc ngược: gốc ở trên cùng, lá ở dưới. Cả cây cất gọn trong một mảng.',
  'Đi thăm mọi nút, mỗi nút in đúng một lần. In trước, in giữa hay in sau?',
  'Khóa nhỏ hơn thì rẽ trái, lớn hơn thì rẽ phải, gặp chỗ trống thì đặt vào.',
  'So với nút đang đứng: nhỏ hơn thì rẽ trái, lớn hơn thì rẽ phải.',
]
const IN = "print(T[i], end=' ')"
const TRAI = 'duyet(2 * i + 1)'
const PHAI = 'duyet(2 * i + 2)'
export const chiSo = (p: Params): number => Math.min(p.i, p.n - 1)
export function maNguon(p: Params): string {
  if (p.buoc === BUOC.chaCon) return `A = [${MANG.slice(0, p.n).join(', ')}]
i = ${chiSo(p)}
print('Nút', A[i])
if i > 0:
    print('Cha', A[(i - 1) // 2])
for j in [2 * i + 1, 2 * i + 2]:
    if j < len(A):
        print('Con', A[j])`
  if (p.buoc === BUOC.duyet) return `T = [${CHU_CAI.map((c) => `'${c}'`).join(', ')}]
def duyet(i):
    if i < len(T):
${[[IN, TRAI, PHAI], [TRAI, IN, PHAI], [TRAI, PHAI, IN]][p.kieu].map((d) => '        ' + d).join('\n')}
duyet(0)`
  if (p.buoc === BUOC.chen) return `def chen(T, v):
    if T == None:
        return [v, None, None]
    if v < T[0]:
        T[1] = chen(T[1], v)
    elif v > T[0]:
        T[2] = chen(T[2], v)
    return T
T = None
for v in [${THU_TU[p.day].join(', ')}]:
    T = chen(T, v)`
  return `def tim(T, v):
    while T != None:
        if v == T[0]:
            return True
        if v < T[0]:
            T = T[1]
        else:
            T = T[2]
    return False
trai = [4, None, [7, None, None]]
phai = [20, [15, None, [16, None, None]], None]
T = [11, trai, phai]
print(tim(T, ${p.v}))`
}
/** Bước chèn: chỉ giữ dòng lặp, dòng so sánh, dòng tạo nút và lần gắn nút mới vào cây. */
function locChen(ds: readonly BuocChay[]): BuocChay[] {
  let moi = false
  return ds.filter((b) => {
    if (b.loai === 'lap' || b.loai === 'het-lap' || b.dong === 9) return true
    if (b.dong === 3) moi = true
    if (b.loai === 'gan' && moi) {
      moi = false
      return true
    }
    return b.dong === 3 || (b.dong === 2 && b.loai === 'dung') || b.dong === 4 || (b.dong === 6 && b.loai === 'dung')
  })
}
export function init(p: Params): BaiPython {
  const s = moBaiPython(maNguon(p))
  if (p.buoc < BUOC.chen) return s
  const buoc = p.buoc === BUOC.chen ? locChen(s.vet.buoc) : s.vet.buoc.filter((b) => b.loai !== 'ham' && !(b.dong >= 10 && b.dong <= 11))
  return { ...s, tong: buoc.length + 1, vet: { ...s.vet, buoc } }
}
export const step = (s: BaiPython, dt: number): void => tienThoiGian(s, dt, NHIP_PYTHON)

/** Cây toàn phần ở một bước: biến T của chương trình chính. */
export const cayLuc = (b: BuocChay) => docCay(b.khung[0].bien.find((v) => v.ten === 'T')?.giaTri)
/** Các khóa đã đi qua từ gốc trong lượt chèn hoặc tìm đang chạy, khóa cuối là nơi đang đứng; null là đứng ở chỗ trống. */
export function duongDi(s: BaiPython, p: Params): (number | null)[] {
  const b = buocDang(s)
  if (p.buoc === BUOC.chen) return b.khung.slice(1).map((k) => docCay(k.bien.find((v) => v.ten === 'T')?.giaTri)?.khoa ?? null)
  const kq: (number | null)[] = []
  for (const x of s.vet.buoc.slice(0, s.i)) {
    if (x.khung.length < 2) {
      if (kq.length && x.dong === 13) continue
      kq.length = 0
      continue
    }
    const k = docCay(x.khung[1].bien.find((v) => v.ten === 'T')?.giaTri)?.khoa ?? null
    if (!kq.length || kq[kq.length - 1] !== k) kq.push(k)
  }
  return kq
}
export interface CanhCay {
  nut: NutHinh[]
  canh: CanhHinh[]
  nguoi?: string
}
export function canhCay(s: BaiPython, p: Params): CanhCay {
  const b = buocDang(s)
  if (p.buoc <= BUOC.duyet) {
    const n = p.buoc === BUOC.chaCon ? p.n : CHU_CAI.length
    const ten = p.buoc === BUOC.chaCon ? MANG.map(String) : CHU_CAI
    const sau = mucMang(n - 1)
    const khung = b.khung.slice(1).map((k) => Number(k.bien.find((v) => v.ten === 'i')?.giaTri))
    const inRa = b.ra.trim().split(/\s+/).filter(Boolean)
    const [dang, cha, con] = p.buoc === BUOC.chaCon ? [s.i >= 2 ? chiSo(p) : -1, /Cha/.test(b.ra), (b.ra.match(/Con/g) ?? []).length] : [khung.at(-1) ?? -1, false, 0]
    const loai = (i: number): NutHinh['loai'] => {
      if (i === dang) return 'dang'
      if (p.buoc === BUOC.chaCon) return cha && i === (dang - 1) >> 1 ? 'mo' : con > 0 && i > 2 * dang && i <= 2 * dang + con ? 'xong' : 'thuong'
      return khung.includes(i) ? 'mo' : inRa.includes(ten[i]) ? 'xong' : 'thuong'
    }
    const nut: NutHinh[] = Array.from({ length: n }, (_, i) => {
      const thu = p.buoc === BUOC.duyet ? inRa.indexOf(ten[i]) + 1 : 0
      return { k: String(i), chu: ten[i], ...choMang(i, Math.max(1, sau)), loai: loai(i), so: p.buoc === BUOC.chaCon ? String(i) : thu ? String(thu) : undefined }
    })
    const canh = nut.slice(1).map((_, j): CanhHinh => {
      const i = j + 1
      const a = (i - 1) >> 1
      return { a: String(a), b: String(i), dam: p.buoc === BUOC.duyet ? khung.includes(i) : (cha && i === dang) || (a === dang && i <= 2 * dang + con) }
    })
    return { nut, canh, nguoi: dang >= 0 && dang < n ? String(dang) : undefined }
  }
  const cuoi = p.buoc === BUOC.chen ? cayLuc(s.vet.buoc[s.vet.buoc.length - 1]) : docCay(CAY_TIM)
  const cho = xepCay(cuoi)
  const hien = p.buoc === BUOC.tim ? cho : xepCay(cayLuc(b))
  const di = duongDi(s, p)
  const dang = di[di.length - 1]
  // Vừa gắn xong thì đánh dấu nút mới.
  const vuaGan = p.buoc === BUOC.chen && b.loai === 'gan' && b.dong !== 9 ? Number(b.khung[0].bien.find((v) => v.ten === 'v')?.giaTri) : null
  const xong = p.buoc === BUOC.tim && (b.loai === 'xong' || b.loai === 'in')
  const nut: NutHinh[] = [...hien.keys()].map((k) => {
    const v = cho.get(k)!
    const loai: NutHinh['loai'] = k === vuaGan ? 'xong' : k === dang && !xong ? 'dang' : di.includes(k) ? (xong && k === p.v ? 'xong' : 'mo') : 'thuong'
    return { k: String(k), chu: String(k), x: v.x, y: v.y, loai }
  })
  const canh: CanhHinh[] = [...hien.entries()].filter(([, v]) => v.cha !== null).map(([k, v]) => ({ a: String(v.cha), b: String(k), dam: k === vuaGan || (di.includes(k) && di.includes(v.cha)) }))
  return { nut, canh, nguoi: vuaGan !== null ? String(vuaGan) : typeof dang === 'number' && !xong ? String(dang) : undefined }
}
export const chuGiai = (p: Params): { loai: NutHinh['loai']; chu: string }[] =>
  p.buoc === BUOC.chaCon ? [{ loai: 'mo', chu: 'cha' }, { loai: 'dang', chu: 'nút i' }, { loai: 'xong', chu: 'con' }]
  : p.buoc === BUOC.duyet ? [{ loai: 'dang', chu: 'đang đứng' }, { loai: 'mo', chu: 'còn dở' }, { loai: 'xong', chu: 'đã xong' }]
  : p.buoc === BUOC.chen ? [{ loai: 'dang', chu: 'đang so' }, { loai: 'mo', chu: 'đã đi qua' }, { loai: 'xong', chu: 'nút mới' }]
  : [{ loai: 'dang', chu: 'đang so' }, { loai: 'mo', chu: 'đã đi qua' }, { loai: 'xong', chu: 'tìm thấy' }]
/** Bấm vào nút k của hình: chọn nút i, hoặc chọn khóa cần tìm. */
export function chonNut(p: Params, k: string): Params | null {
  return p.buoc === BUOC.chaCon ? { ...p, i: Number(k) } : p.buoc === BUOC.tim ? { ...p, v: Number(k) } : null
}
export function loiKe(s: BaiPython, p: Params): LoiKe {
  if (s.i === 0) return loiKePython(s, DAU[p.buoc])
  const b = buocDang(s)
  const di = duongDi(s, p)
  const dang = di[di.length - 1]
  if (p.buoc === BUOC.chaCon) {
    const i = chiSo(p)
    if (b.loai === 'gan' && b.dong === 1) return { nhan: 'Cất cây', chu: 'Viết các nút theo từng mức, từ trái sang phải. Số nhỏ cạnh nút là chỉ số.' }
    if (b.dong === 5) return { nhan: 'Tìm cha', chu: `Cha của nút ${i} ở chỉ số (${i} - 1) // 2 = ${(i - 1) >> 1}.` }
    if (b.dong === 4 && b.loai === 'sai') return { nhan: 'Là gốc', chu: 'Nút 0 là gốc của cây, nó không có cha.' }
    if (b.loai === 'lap') return { nhan: `Con ${giaTriBien(b, 'j') === String(2 * i + 1) ? 'trái' : 'phải'}`, chu: giaTriBien(b, 'j') === String(2 * i + 1) ? `Con trái, nếu có, ở chỉ số 2 × ${i} + 1 = ${2 * i + 1}.` : `Con phải, nếu có, ở chỉ số 2 × ${i} + 2 = ${2 * i + 2}.` }
    if (b.dong === 7 && b.loai === 'sai') return { nhan: 'Không có', chu: `Mảng chỉ có ${p.n} phần tử nên không có chỉ số ${giaTriBien(b, 'j')}.` }
    if (b.loai === 'xong') return { nhan: 'Xong', chu: 2 * i + 1 < p.n ? `Cây cao ${mucMang(p.n - 1)}: từ gốc đi xuống lá sâu nhất qua ${mucMang(p.n - 1)} cạnh.` : 'Nút này không có con nên nó là nút lá.' }
  }
  if (p.buoc === BUOC.duyet) {
    if (b.loai === 'goi') {
      const j = Number(giaTriBien(b, 'i'))
      return j < CHU_CAI.length ? { nhan: 'Đi tới', chu: `Xuống nút ${CHU_CAI[j]}, chỉ số ${j}.` } : { nhan: 'Hụt chân', chu: `Chỉ số ${j} vượt quá mảng: không có nút nào ở đó.` }
    }
    if (b.loai === 'in') return { nhan: 'Thăm nút', chu: `In ${b.ra.trim().split(' ').at(-1)}. Đây là nút thứ ${b.ra.trim().split(' ').length} được thăm.` }
    if (b.loai === 'xong') return { nhan: 'Xong', chu: ['Nút, rồi cây con trái, rồi cây con phải: gốc luôn được in đầu tiên.', 'Cây con trái, rồi nút, rồi cây con phải: gốc nằm giữa hai cây con.', 'Hai cây con xong mới tới nút: gốc luôn được in cuối cùng.'][p.kieu] }
  }
  if (p.buoc === BUOC.chen) {
    const v = giaTriBien(b, 'v')
    if (b.loai === 'gan' && b.dong === 9) return { nhan: 'Cây rỗng', chu: 'Lúc đầu T là None: chưa có nút nào.' }
    if (b.loai === 'lap') return { nhan: `Chèn ${v}`, chu: `Đem khóa ${v} tới gốc cây.` }
    if (b.dong === 2) return { nhan: 'Chỗ trống', chu: `Gặp None: ${v} sẽ đặt ở đúng chỗ này.` }
    if (b.dong === 3) return { nhan: 'Tạo nút', chu: `Nút mới mang khóa ${v}, chưa có con nào.` }
    if (b.loai === 'gan') return { nhan: 'Gắn vào', chu: `Nút ${v} đã vào cây. Mọi nút khác vẫn ở chỗ cũ.` }
    if (b.dong === 4) return b.loai === 'dung' ? { nhan: 'Rẽ trái', chu: `${v} < ${dang} nên đi sang cây con trái.` } : { nhan: 'Không trái', chu: `${v} không nhỏ hơn ${dang}. Xem tiếp bên phải.` }
    if (b.dong === 6) return { nhan: 'Rẽ phải', chu: `${v} > ${dang} nên đi sang cây con phải.` }
    if (b.loai === 'het-lap') {
      const c = cayLuc(b)
      return { nhan: 'Xong cây', chu: `Đọc từ trái sang phải: ${duyetGiua(c).join(', ')}. Tăng dần! Cây cao ${chieuCao(c)}.` }
    }
  }
  if (p.buoc === BUOC.tim) {
    const thu = di.length
    if (b.loai === 'gan' && b.khung.length === 1) return { nhan: 'Có cây', chu: 'Cây tìm kiếm: bên trái luôn nhỏ hơn nút, bên phải luôn lớn hơn nút.' }
    if (b.loai === 'goi') return { nhan: 'Bắt đầu', chu: `Tìm khóa ${p.v}. Xuất phát từ gốc ${dang}.` }
    if (b.dong === 3 && b.loai === 'sai') return { nhan: `So lần ${thu}`, chu: `${p.v} khác ${dang}, chưa phải nó.` }
    if (b.dong === 3) return { nhan: `So lần ${thu}`, chu: `${p.v} bằng ${dang}. Thấy rồi!` }
    if (b.dong === 5) return b.loai === 'dung' ? { nhan: 'Nhỏ hơn', chu: `${p.v} < ${dang}: bỏ hẳn cây con phải, chỉ tìm bên trái.` } : { nhan: 'Lớn hơn', chu: `${p.v} > ${dang}: bỏ hẳn cây con trái, chỉ tìm bên phải.` }
    if (b.loai === 'khac') return { nhan: 'Còn lại', chu: 'Trường hợp còn lại là lớn hơn: chạy khối else.' }
    if (b.loai === 'gan') return dang === null ? { nhan: 'Hết đường', chu: 'Chỗ này trống (None), không còn nút nào để so.' } : { nhan: 'Đi xuống', chu: `Bây giờ đứng ở nút ${dang}.` }
    if (b.loai === 'xong') {
      const thay = b.ra.trim() === 'True'
      const so = di.filter((x) => x !== null).length
      return { nhan: thay ? 'Tìm thấy' : 'Không có', chu: thay ? `Chỉ so với ${so} nút trong 6 nút của cây.` : `Khóa ${p.v} không có trong cây. Chỉ cần so với ${so} nút là biết.` }
    }
  }
  return loiKePython(s)
}
/** Các ô của mảng A ở bước đầu, kèm ô đang xét. */
export const dayMang = (s: BaiPython, p: Params): { muc: string[]; dang: number; nhan: string } | null => (p.buoc === BUOC.chaCon ? { muc: MANG.slice(0, p.n).map(String), dang: s.i >= 2 ? chiSo(p) : -1, nhan: CHU.mang } : null)
