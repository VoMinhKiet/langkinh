// Model: ba thuật toán sắp xếp đơn giản, chạy từng dòng. Thuần TS, không React/DOM.
// Nguồn: Tin học 11 (Định hướng Khoa học máy tính), Kết nối tri thức, Bài 21 "Các thuật toán sắp xếp đơn giản" (trang 99–103), Bài 22 (104–105).
// Dữ liệu ba bước đầu có thứ tự lớn nhỏ giống câu hỏi trong SGK: nổi bọt [4, 3, 1, 2], chọn [4, 5, 2, 1, 3], chèn [5, 0, 4, 2, 3].
// (TODO-KIEMTRA: số trang và chữ của chương trình lấy theo trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Danh sách A trong hình là kết quả chạy thật của chương trình. Chỗ đứng của các bạn suy ra từ từng bước chạy đó.
// ĐƠN GIẢN HÓA (ghi trong content.md): ở sắp xếp chèn, bạn đang chờ đứng trên ghế. Trong máy, giá trị đó nằm ở biến value còn ô cũ bị ghi đè.
import { buocDang, giaTriBien, moBaiPython, soBien, type BaiPython } from '../../../../engine/models/python/baiPython.ts'
import type { BuocChay } from '../../../../engine/models/python/chay.ts'
import { buocCu, tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const KIEU = { noiBot: 0, chon: 1, chen: 2 }
/** Mỗi dòng lệnh (giây). */
export const NHIP = 1.7

const THAN: readonly string[] = [
  `for i in range(n - 1):
    for j in range(n - 1 - i):
        if A[j] > A[j + 1]:
            A[j], A[j + 1] = A[j + 1], A[j]`,
  `for i in range(n - 1):
    iMin = i
    for j in range(i + 1, n):
        if A[j] < A[iMin]:
            iMin = j
    A[i], A[iMin] = A[iMin], A[i]`,
  `for i in range(1, n):
    value = A[i]
    j = i - 1
    while j >= 0 and A[j] > value:
        A[j + 1] = A[j]
        j = j - 1
    A[j + 1] = value`,
]

export const chieuCao = (p: Params): number[] => Array.from({ length: p.n }, (_, i) => p[`h${i + 1}`])
export const maNguon = (kieu: number, a: readonly number[]): string => `A = [${a.join(', ')}]\nn = len(A)\n${THAN[kieu]}`

/** Cảnh xếp hàng ứng với một bước chạy. */
export interface CanhHang {
  /** Ô đang đứng của từng bạn (theo số thứ tự ban đầu). */
  cho: number[]
  /** Bạn đang đứng chờ trên ghế (giá trị nằm trong biến value), -1 là không có. */
  giu: number
  /** Hai bạn đang được so chiều cao. */
  so: number[]
  /** Bạn thấp nhất tìm được tới lúc này (biến iMin), -1 là không có. */
  thapNhat: number
  /** Các ô chắc chắn đã đúng người. */
  dungCho: boolean[]
  /** Số lần so sánh hai chiều cao và số lần đổi chỗ (chèn: số lần nhích sang phải) tính tới lúc này. */
  soSanh: number
  doiCho: number
}

export interface TrangThai extends BaiPython {
  kieu: number
  cao: number[]
  canh: CanhHang[]
}

/** Dựng lại chỗ đứng của từng bạn từ vết chạy. */
export function dungCanh(kieu: number, n: number, buoc: readonly BuocChay[], dong: readonly string[]): CanhHang[] {
  let nay: CanhHang = { cho: Array.from({ length: n }, (_, i) => i), giu: -1, so: [], thapNhat: -1, dungCho: Array(n).fill(false), soSanh: 0, doiCho: 0 }
  const kq: CanhHang[] = [nay]
  const banO = (o: number) => nay.cho.indexOf(o)
  for (const b of buoc) {
    const ma = dong[b.dong - 1] ?? ''
    const [i, j] = [soBien(b, 'i'), soBien(b, 'j')]
    const sau: CanhHang = { ...nay, cho: [...nay.cho], so: [], dungCho: [...nay.dungCho] }
    if (kieu === KIEU.noiBot) {
      if (/^\s+if/.test(ma)) {
        sau.so = [banO(j), banO(j + 1)]
        sau.soSanh++
      } else if (/^\s+A\[j\]/.test(ma)) {
        sau.cho[banO(j)] = j + 1
        sau.cho[banO(j + 1)] = j
        sau.doiCho++
      } else if (b.loai === 'het-lap' && /for j/.test(ma)) {
        sau.dungCho[n - 1 - i] = true
      }
    } else if (kieu === KIEU.chon) {
      if (/^\s+if/.test(ma)) {
        sau.so = [banO(j), nay.thapNhat]
        sau.soSanh++
      } else if (/iMin = /.test(ma)) {
        sau.thapNhat = banO(soBien(b, 'iMin'))
      } else if (/^\s+A\[i\]/.test(ma)) {
        const o = soBien(b, 'iMin')
        if (o !== i) {
          sau.cho[banO(i)] = o
          sau.cho[banO(o)] = i
          sau.doiCho++
        }
        sau.thapNhat = -1
        sau.dungCho[i] = true
      }
    } else {
      if (/value = A/.test(ma)) sau.giu = banO(i)
      else if (/while/.test(ma)) {
        if (j >= 0) {
          sau.so = [banO(j), nay.giu]
          sau.soSanh++
        }
      } else if (/A\[j \+ 1\] = A\[j\]/.test(ma)) {
        // Bạn ở ô j nhích sang phải, bạn đang chờ dịch theo sang chỗ vừa trống.
        sau.cho[banO(j)] = j + 1
        sau.cho[nay.giu] = j
        sau.doiCho++
      } else if (/= value/.test(ma)) sau.giu = -1
    }
    // Ra khỏi vòng lặp ngoài cùng, hoặc chạy xong: cả hàng đã đúng.
    if (b.loai === 'xong' || (b.loai === 'het-lap' && /^for i/.test(ma))) sau.dungCho.fill(true)
    kq.push(sau)
    nay = sau
  }
  return kq
}

export function init(p: Params): TrangThai {
  const cao = chieuCao(p)
  const s = moBaiPython(maNguon(p.kieu, cao))
  return { ...s, kieu: p.kieu, cao, canh: dungCanh(p.kieu, cao.length, s.vet.buoc, s.dong) }
}
export const step = (s: TrangThai, dt: number): void => tienThoiGian(s, dt, NHIP)

export const canhDang = (s: TrangThai): CanhHang => s.canh[s.i]
export const canhTruoc = (s: TrangThai): CanhHang => s.canh[buocCu(s)]
/** Phép so của dòng đang chạy, viết bằng số, kèm kết quả đúng hay sai. */
export function theSo(s: TrangThai): { chu: string; dung: boolean } | null {
  const { so } = canhDang(s)
  if (so.length < 2) return null
  const [a, b] = so.map((k) => s.cao[k])
  return s.kieu === KIEU.chon ? { chu: `${a} < ${b}`, dung: a < b } : { chu: `${a} > ${b}`, dung: a > b }
}
/** Các số trong danh sách A của máy ở bước đang xem. */
export const danhSachA = (s: TrangThai): string[] => buocDang(s).khung[0].bien.find((v) => v.ten === 'A')?.muc ?? []

/** Các biến phụ hiện thành thẻ, và các biến chỉ vị trí hiện thành mũi tên dưới hàng. */
export function theBien(s: TrangThai): { ten: string; giaTri: string; noi: boolean }[] {
  const b = buocDang(s)
  return ['n', 'i', 'j', 'iMin', 'value'].flatMap((ten) => {
    const giaTri = giaTriBien(b, ten)
    return giaTri === undefined ? [] : [{ ten, giaTri, noi: b.doi.some((d) => d.ten === ten) }]
  })
}
export function conTro(s: TrangThai): { ten: string; i: number }[] {
  const b = buocDang(s)
  if (b.loai === 'xong') return []
  return ['i', 'j', 'iMin'].flatMap((ten) => {
    const i = soBien(b, ten)
    return Number.isInteger(i) && i >= 0 && i < s.cao.length ? [{ ten, i }] : []
  })
}

const Y_TUONG: readonly string[] = [
  'Nổi bọt: so hai bạn đứng cạnh nhau. Bạn trước cao hơn thì đổi chỗ.',
  'Chọn: tìm bạn thấp nhất trong số còn lại, đưa lên đầu phần đó.',
  'Chèn: lần lượt đưa từng bạn vào đúng chỗ trong phần đã xếp bên trái.',
]

export function loiKe(s: TrangThai): LoiKe {
  if (s.i === 0) return { nhan: 'Ý tưởng', chu: Y_TUONG[s.kieu] }
  const b = buocDang(s)
  const c = canhDang(s)
  const truoc = s.canh[s.i - 1]
  const ma = s.dong[b.dong - 1]
  const [i, j] = [soBien(b, 'i'), soBien(b, 'j')]
  const h = (ban: number) => s.cao[ban]
  if (b.loai === 'xong') return { nhan: 'Xong', chu: `Cả hàng đã đứng từ thấp đến cao: ${danhSachA(s).join(', ')}.` }
  if (/^A = /.test(ma)) return { nhan: 'Bắt đầu', chu: `Danh sách A ghi chiều cao của ${s.cao.length} bạn. Chỉ số bắt đầu từ 0.` }
  if (/^n = /.test(ma)) return { nhan: 'Đếm', chu: `n = ${s.cao.length} là số bạn trong hàng.` }
  if (s.kieu === KIEU.noiBot) {
    if (b.loai === 'dung') return { nhan: 'So sánh', chu: `${h(c.so[0])} > ${h(c.so[1])} là đúng: bạn trước cao hơn, phải đổi chỗ.` }
    if (b.loai === 'sai') return { nhan: 'So sánh', chu: `${h(c.so[0])} > ${h(c.so[1])} là sai: hai bạn này giữ nguyên chỗ.` }
    if (b.loai === 'gan') return { nhan: 'Đổi chỗ', chu: `Hai bạn đổi chỗ. Bạn cao ${danhSachA(s)[j + 1]} đã nhích sang phải.` }
    if (b.loai === 'het-lap') return /for j/.test(ma) ? { nhan: 'Hết lượt', chu: `Bạn cao nhất của lượt này đã "nổi" về ô ${s.cao.length - 1 - i}, không cần xét nữa.` } : { nhan: 'Hết lượt', chu: 'Đã đủ n - 1 lượt. Mọi bạn đều đứng đúng chỗ.' }
    return /for i/.test(ma) ? { nhan: `Lượt ${i + 1}`, chu: 'Quay lại đầu hàng, đi từ trái sang phải.' } : { nhan: 'Đi tiếp', chu: `j = ${j}: nhìn bạn ở ô ${j} và bạn ở ô ${j + 1}.` }
  }
  if (s.kieu === KIEU.chon) {
    if (b.loai === 'dung') return { nhan: 'So sánh', chu: `${h(c.so[0])} < ${h(c.so[1])} là đúng: vừa gặp một bạn thấp hơn.` }
    if (b.loai === 'sai') return { nhan: 'So sánh', chu: `${h(c.so[0])} < ${h(c.so[1])} là sai: vẫn nhớ bạn cũ.` }
    if (/iMin = i$/.test(ma)) return { nhan: 'Ghi nhớ', chu: `Tạm coi bạn ở ô ${i}, cao ${h(c.thapNhat)}, là thấp nhất.` }
    if (/iMin = j$/.test(ma)) return { nhan: 'Ghi nhớ', chu: `Đổi ý: bạn ở ô ${j}, cao ${h(c.thapNhat)}, mới là thấp nhất.` }
    if (b.loai === 'gan') return c.doiCho > truoc.doiCho ? { nhan: 'Đổi chỗ', chu: `Đưa bạn thấp nhất về ô ${i}. Ô này xong hẳn.` } : { nhan: 'Đổi chỗ', chu: `Bạn thấp nhất vốn đã ở ô ${i} nên không ai phải đi. Ô này xong hẳn.` }
    if (b.loai === 'het-lap') return /for j/.test(ma) ? { nhan: 'Nhìn hết', chu: `Đã nhìn hết hàng: bạn thấp nhất cao ${h(c.thapNhat)}.` } : { nhan: 'Hết lượt', chu: 'Còn một bạn cuối cùng thì chắc chắn bạn ấy cao nhất. Xong.' }
    return /for i/.test(ma) ? { nhan: `Lượt ${i + 1}`, chu: `Tìm người cho ô ${i}, chỉ xét từ ô ${i} trở đi.` } : { nhan: 'Nhìn tiếp', chu: `j = ${j}: nhìn sang bạn ở ô ${j}.` }
  }
  if (b.loai === 'dung') return { nhan: 'So sánh', chu: `${h(c.so[0])} > ${h(c.so[1])} là đúng: bạn ở ô ${j} phải nhường chỗ.` }
  if (b.loai === 'sai') return { nhan: 'Dừng lại', chu: j < 0 ? 'Đã tới đầu hàng, không còn ai bên trái để so.' : `${h(c.so[0])} > ${h(c.so[1])} là sai: chỗ trống này là chỗ đúng.` }
  if (/value = A/.test(ma)) return { nhan: 'Bước ra', chu: `Bạn cao ${h(c.giu)} đứng lên ghế, chờ tìm chỗ.` }
  if (/= A\[j\]/.test(ma)) return { nhan: 'Nhường chỗ', chu: `Bạn ở ô ${j} nhích sang phải một ô.` }
  if (/= value/.test(ma)) return { nhan: 'Chèn vào', chu: `Bạn cao ${danhSachA(s)[j + 1]} bước xuống ô ${j + 1}. Phần từ ô 0 đến ô ${i} đã có thứ tự.` }
  if (/j = /.test(ma)) return { nhan: 'Nhìn trái', chu: j < 0 ? 'j = -1: đã qua khỏi đầu hàng.' : `j = ${j}: nhìn sang bạn ở ô ${j}.` }
  if (b.loai === 'het-lap') return { nhan: 'Hết lượt', chu: 'Không còn bạn nào chưa xếp.' }
  return { nhan: `Lượt ${i}`, chu: `Đến lượt bạn ở ô ${i}. Bên trái bạn ấy đã có thứ tự.` }
}
