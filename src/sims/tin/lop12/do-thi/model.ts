// Model: khái niệm đồ thị, danh sách kề, ma trận kề, duyệt theo chiều sâu và chiều rộng. Chạy thật từng dòng. Thuần TS, không React/DOM.
// Nguồn: Chuyên đề học tập Tin học 12 (Khoa học máy tính), Kết nối tri thức, Bài 11 "Khái niệm đồ thị" (trang 49–55), Bài 12 "Biểu diễn đồ thị" (56–60), Bài 14 "Kĩ thuật duyệt đồ thị theo chiều sâu" (65–70), Bài 16 "Kĩ thuật duyệt đồ thị theo chiều rộng" (75–78). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): đồ thị có 6 đỉnh, không có trọng số; đỉnh đánh số từ 0.
import { type CanhHinh, mucCua, type NutHinh } from '../../../../engine/models/cauTruc.ts'
import { type BaiPython, buocDang, giaTriBien, loiKePython, moBaiPython, NHIP_PYTHON } from '../../../../engine/models/python/baiPython.ts'
import type { BuocChay } from '../../../../engine/models/python/chay.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'


export const BUOC = { khaiNiem: 0, luu: 1, sau: 2, rong: 3 }
export const SO_DINH = 6
export const CANH: readonly (readonly (readonly [number, number])[])[] = [
  [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 5], [4, 5]],
  [[0, 1], [0, 2], [1, 2], [3, 5], [4, 5]],
]
export const CHO: readonly (readonly [number, number])[] = [[0, 0.5], [0.3, 0], [0.3, 1], [0.7, 0], [0.7, 1], [1, 0.5]]
export const CHU = { chuoi: 'Đường đang đi', hang: 'Hàng đợi Q', rong: 'rỗng', ke: 'ke', ma: 'a' }
const DAU = [
  'Chấm tròn là đỉnh, đường nối là cạnh. Bản đồ, mạng bạn bè đều vẽ được như thế.',
  'Máy không nhìn được hình. Ta đọc từng cạnh rồi ghi vào bảng cho máy hiểu.',
  'Theo chiều sâu: gặp đường mới là đi tới, hết đường thì lùi lại một đỉnh.',
  'Theo chiều rộng: thăm hết đỉnh ở gần, rồi mới tới đỉnh ở xa hơn.',
]
export function danhSachKe(dt: number): number[][] {
  const ke: number[][] = Array.from({ length: SO_DINH }, () => [])
  for (const [u, v] of CANH[dt]) {
    ke[u].push(v)
    ke[v].push(u)
  }
  return ke
}
const viet = (a: readonly (readonly number[])[]): string => `[${a.map((h) => `[${h.join(', ')}]`).join(', ')}]`
/** Danh sách dài viết thành hai dòng cho dễ đọc. */
const haiDong = (ten: string, a: readonly (readonly number[])[]): string => {
  const n = Math.ceil(a.length / 2)
  return `${ten} = ${viet(a.slice(0, n))}\n${ten} += ${viet(a.slice(n))}`
}
export function maNguon(p: Params): string {
  const ke = haiDong('ke', danhSachKe(p.buoc >= BUOC.sau ? p.dt : 0))
  if (p.buoc === BUOC.khaiNiem) return `${ke}
u = ${p.u}
print('Bậc', len(ke[u]))
for v in ke[u]:
    print('Kề', v)`
  if (p.buoc === BUOC.luu) {
    const mt = p.bd === 1
    return [
      haiDong('canh', CANH[0]),
      mt ? `a = [[0] * ${SO_DINH} for i in range(${SO_DINH})]` : `ke = [${Array.from({ length: SO_DINH }, () => '[]').join(', ')}]`,
      'for u, v in canh:',
      mt ? '    a[u][v] = 1' : '    ke[u].append(v)',
      ...(p.huong ? [] : [mt ? '    a[v][u] = 1' : '    ke[v].append(u)']),
    ].join('\n')
  }
  if (p.buoc === BUOC.sau) return `${ke}
tham = [False] * ${SO_DINH}
def dfs(u):
    tham[u] = True
    print(u, end=' ')
    for v in ke[u]:
        if not tham[v]:
            dfs(v)
dfs(${p.s})`
  return `${ke}
muc = [-1] * ${SO_DINH}
muc[${p.s}] = 0
Q = [${p.s}]
while len(Q) > 0:
    u = Q.pop(0)
    print(u, end=' ')
    for v in ke[u]:
        if muc[v] == -1:
            muc[v] = muc[u] + 1
            Q.append(v)`
}
export const init = (p: Params): BaiPython => moBaiPython(maNguon(p))
export const step = (s: BaiPython, dt: number): void => tienThoiGian(s, dt, NHIP_PYTHON)
const daIn = (b: BuocChay): number[] => (b.ra.trim() ? b.ra.trim().split(/\s+/).map(Number) : [])
/** Chuỗi đỉnh đang mở: các lời gọi dfs chưa xong. */
export const chuoi = (s: BaiPython): number[] => buocDang(s).khung.slice(1).map((k) => Number(k.bien.find((v) => v.ten === 'u')?.giaTri))
/** Các cạnh đã dùng để tới một đỉnh mới, tính tới bước đang xem. */
export function canhDi(s: BaiPython, p: Params): [number, number][] {
  const qua = s.vet.buoc.slice(0, s.i)
  const so = (b: BuocChay, i: number, ten: string) => Number(b.khung[i].bien.find((v) => v.ten === ten)?.giaTri)
  if (p.buoc === BUOC.sau) return qua.filter((b) => b.loai === 'goi' && b.khung.length > 2).map((b) => [so(b, b.khung.length - 2, 'u'), so(b, b.khung.length - 1, 'u')])
  if (p.buoc === BUOC.rong) return qua.filter((b) => b.dong === 12).map((b) => [so(b, 0, 'u'), so(b, 0, 'v')])
  return []
}
export interface CanhDoThi {
  nut: NutHinh[]
  canh: CanhHinh[]
  nguoi?: string
}
export function canhDoThi(s: BaiPython, p: Params): CanhDoThi {
  const b = buocDang(s)
  const canh = CANH[p.buoc >= BUOC.sau ? p.dt : 0]
  const nut = (loai: (i: number) => NutHinh['loai'], so?: (i: number) => string | undefined): NutHinh[] => CHO.map(([x, y], i) => ({ k: String(i), chu: String(i), x, y, loai: loai(i), so: so?.(i) }))
  const laCanh = (u: number, v: number, ds: readonly (readonly [number, number])[]) => ds.some(([a, z]) => (a === u && z === v) || (a === v && z === u))
  if (p.buoc === BUOC.khaiNiem) {
    const ke = daKe(b)
    const co = s.i >= 3
    return { nut: nut((i) => (co && i === p.u ? 'dang' : ke.includes(i) ? 'xong' : 'thuong')), canh: canh.map(([u, v]) => ({ a: String(u), b: String(v), dam: ke.some((k) => laCanh(u, v, [[p.u, k]])) })), nguoi: co ? String(p.u) : undefined }
  }
  if (p.buoc === BUOC.luu) {
    const lan = soCanhDoc(s)
    const xong = b.loai === 'xong' || b.loai === 'het-lap'
    return { nut: nut((i) => (!xong && lan > 0 && canh[lan - 1].includes(i) ? 'dang' : 'thuong')), canh: canh.map(([u, v], i) => ({ a: String(u), b: String(v), dam: !xong && i === lan - 1, xong: i < lan, mui: p.huong === 1 })) }
  }
  const inRa = daIn(b)
  const di = canhDi(s, p)
  const cha = canh.map(([u, v]): CanhHinh => ({ a: String(u), b: String(v), xong: laCanh(u, v, di) }))
  if (p.buoc === BUOC.sau) {
    const mo = chuoi(s)
    const dang = mo.at(-1)
    const capMo = mo.slice(1).map((v, i): [number, number] => [mo[i], v])
    cha.forEach((e) => (e.dam = laCanh(Number(e.a), Number(e.b), capMo)))
    return { nut: nut((i) => (i === dang ? 'dang' : mo.includes(i) ? 'mo' : inRa.includes(i) ? 'xong' : 'thuong'), (i) => (inRa.includes(i) ? String(inRa.indexOf(i) + 1) : undefined)), canh: cha, nguoi: dang === undefined ? undefined : String(dang) }
  }
  const hang = (mucCua(b, 'Q') ?? []).map(Number)
  const het = b.loai === 'xong' || (b.dong === 6 && b.loai !== 'dung')
  const u = giaTriBien(b, 'u')
  const dang = het || u === undefined || b.dong === 6 ? undefined : Number(u)
  const muc = mucCua(b, 'muc') ?? []
  return { nut: nut((i) => (i === dang ? 'dang' : hang.includes(i) ? 'cho' : inRa.includes(i) ? 'xong' : 'thuong'), (i) => (Number(muc[i] ?? -1) >= 0 ? muc[i] : undefined)), canh: cha, nguoi: dang === undefined ? undefined : String(dang) }
}
/** Các đỉnh kề đã in ra ở bước đầu. */
const daKe = (b: BuocChay): number[] => [...b.ra.matchAll(/Kề (\d)/g)].map((m) => Number(m[1]))
/** Số cạnh đã đọc ở bước Lưu đồ thị. */
export const soCanhDoc = (s: BaiPython): number => s.vet.buoc.slice(0, s.i).filter((b) => b.dong === 4 && b.loai === 'lap').length
/** Bảng đang được điền ở bước Lưu đồ thị, kèm ô vừa đổi. */
export function bangLuu(s: BaiPython, p: Params): { hang: string[][]; vua: Set<string>; ten: string } {
  const b = buocDang(s)
  const ten = p.bd ? 'a' : 'ke'
  const hang = b.khung[0].bien.find((v) => v.ten === ten)?.hang ?? (b.khung[0].bien.some((v) => v.ten === ten) ? Array.from({ length: SO_DINH }, () => []) : [])
  const vua = new Set<string>()
  const [u, v] = [Number(giaTriBien(b, 'u')), Number(giaTriBien(b, 'v'))]
  if (b.dong === 5 || b.dong === 6) {
    const [r, c] = b.dong === 5 ? [u, v] : [v, u]
    vua.add(p.bd ? `${r},${c}` : `${r},${hang[r].length - 1}`)
  }
  return { hang, vua, ten: p.bd ? 'Ma trận kề a' : 'Danh sách kề ke' }
}
/** Dãy hiện dưới bản đồ: đường đang đi (chiều sâu) hoặc hàng đợi (chiều rộng). */
export const dayDuoi = (s: BaiPython, p: Params): { ten: string; muc: string[] } | null =>
  p.buoc === BUOC.sau ? { ten: CHU.chuoi, muc: chuoi(s).map(String) } : p.buoc === BUOC.rong ? { ten: CHU.hang, muc: mucCua(buocDang(s), 'Q') ?? [] } : null
export const chuGiai = (p: Params): { loai: NutHinh['loai']; chu: string }[] =>
  p.buoc === BUOC.khaiNiem ? [{ loai: 'dang', chu: 'đỉnh u' }, { loai: 'xong', chu: 'đỉnh kề' }]
  : p.buoc === BUOC.sau ? [{ loai: 'dang', chu: 'đang đứng' }, { loai: 'mo', chu: 'còn quay lại' }, { loai: 'xong', chu: 'đã xong' }]
  : p.buoc === BUOC.rong ? [{ loai: 'dang', chu: 'đang xét' }, { loai: 'cho', chu: 'đang đợi' }, { loai: 'xong', chu: 'đã xong' }] : []
export function chonNut(p: Params, k: string): Params | null {
  return p.buoc === BUOC.khaiNiem ? { ...p, u: Number(k) } : p.buoc >= BUOC.sau ? { ...p, s: Number(k) } : null
}
export function loiKe(s: BaiPython, p: Params): LoiKe {
  if (s.i === 0) return loiKePython(s, DAU[p.buoc])
  const b = buocDang(s)
  const [u, v] = [giaTriBien(b, 'u'), giaTriBien(b, 'v')]
  if (p.buoc === BUOC.khaiNiem) {
    const ke = danhSachKe(0)[p.u]
    if (b.dong <= 2) return { nhan: 'Bản đồ', chu: 'ke[u] là danh sách các đỉnh nối thẳng với đỉnh u.' }
    if (b.dong === 4) return { nhan: 'Bậc', chu: `Bậc của đỉnh ${p.u} là số cạnh nối với nó: ${ke.length}.` }
    if (b.loai === 'lap') return { nhan: 'Đỉnh kề', chu: `Có cạnh nối ${p.u} với ${v} nên hai đỉnh này kề nhau.` }
    if (b.loai === 'xong') return { nhan: 'Xong', chu: `Đỉnh ${p.u} có bậc ${ke.length}, kề với ${ke.join(', ')}. Bấm vào đỉnh khác thử xem.` }
  }
  if (p.buoc === BUOC.luu) {
    if (b.dong <= 2) return { nhan: 'Các cạnh', chu: 'canh là danh sách cạnh: mỗi cạnh ghi hai đỉnh đầu mút.' }
    if (b.dong === 3) return { nhan: 'Bảng trống', chu: p.bd ? 'Ma trận 6 hàng, 6 cột, ban đầu toàn số 0: chưa có cạnh nào.' : 'Mỗi đỉnh có một danh sách kề, ban đầu đều rỗng.' }
    if (b.loai === 'lap') return { nhan: 'Đọc cạnh', chu: p.huong ? `Cạnh đi từ ${u} tới ${v}.` : `Cạnh nối ${u} và ${v}.` }
    if (b.dong === 5) return p.bd ? { nhan: 'Ghi số 1', chu: `Hàng ${u}, cột ${v} thành 1: từ ${u} đi tới ${v} được.` } : { nhan: 'Ghi thêm', chu: `Thêm ${v} vào danh sách của đỉnh ${u}.` }
    if (b.dong === 6) return p.bd ? { nhan: 'Chiều kia', chu: `Hàng ${v}, cột ${u} cũng thành 1, vì đi được cả hai chiều.` } : { nhan: 'Chiều kia', chu: `Đi được cả hai chiều nên thêm ${u} vào danh sách của ${v}.` }
    if (b.loai === 'xong') return { nhan: 'Xong', chu: p.bd ? (p.huong ? 'Có hướng thì ma trận không còn đối xứng nữa.' : 'Ma trận đối xứng qua đường chéo, vì cạnh đi được hai chiều.') : 'Danh sách kề chỉ ghi những cạnh có thật nên đỡ tốn chỗ.' }
  }
  if (p.buoc === BUOC.sau) {
    if (b.dong <= 2 && b.loai === 'gan') return { nhan: 'Bản đồ', chu: 'ke[u] cho biết từ đỉnh u đi thẳng được tới những đỉnh nào.' }
    if (b.dong === 3) return { nhan: 'Chưa thăm', chu: 'tham ghi đỉnh nào đã thăm. Lúc đầu tất cả đều là False.' }
    if (b.loai === 'goi') return { nhan: 'Đi tới', chu: `Bước tới đỉnh ${u}. Từ đây lại tìm đường đi tiếp.` }
    if (b.dong === 5) return { nhan: 'Đánh dấu', chu: `Ghi nhớ đã thăm ${u}, để không đi vòng tròn mãi.` }
    if (b.loai === 'lap') return { nhan: 'Nhìn quanh', chu: `Từ ${u} có đường tới ${v}.` }
    if (b.dong === 8) return b.loai === 'dung' ? { nhan: 'Đường mới', chu: `${v} chưa thăm. Đi tới đó ngay!` } : { nhan: 'Đã thăm', chu: `${v} thăm rồi, bỏ qua.` }
    if (b.loai === 'het-lap') {
      const c = chuoi(s)
      return { nhan: 'Hết đường', chu: c.length > 1 ? `Quanh ${u} không còn gì mới. Lùi về đỉnh ${c[c.length - 2]}.` : `Đã về lại ${u} và cũng hết đường mới.` }
    }
    if (b.loai === 'xong') return { nhan: 'Xong', chu: ketThuc(daIn(b)) }
  }
  if (p.buoc === BUOC.rong) {
    if (b.dong <= 2) return { nhan: 'Bản đồ', chu: 'ke[u] cho biết từ đỉnh u đi thẳng được tới những đỉnh nào.' }
    if (b.dong === 3) return { nhan: 'Chưa thăm', chu: 'muc là số cạnh tính từ đỉnh xuất phát. Số -1 nghĩa là chưa thăm.' }
    if (b.dong === 4) return { nhan: 'Mức 0', chu: `Đỉnh xuất phát ${p.s} cách chính nó 0 cạnh.` }
    if (b.dong === 5) return { nhan: 'Xếp hàng', chu: `Cho ${p.s} vào hàng đợi đầu tiên.` }
    if (b.dong === 6) return b.loai === 'dung' ? { nhan: 'Còn hàng', chu: 'Hàng đợi chưa rỗng, làm tiếp.' } : { nhan: 'Hết hàng', chu: 'Hàng đợi rỗng: không còn đỉnh nào đợi.' }
    if (b.dong === 7) return { nhan: 'Lấy ra', chu: `Lấy đỉnh đứng đầu hàng: ${u}.` }
    if (b.loai === 'lap') return { nhan: 'Nhìn quanh', chu: `Từ ${u} có đường tới ${v}.` }
    if (b.dong === 10) return b.loai === 'dung' ? { nhan: 'Đỉnh mới', chu: `${v} chưa thăm.` } : { nhan: 'Đã thăm', chu: `${v} đã có mức rồi, bỏ qua.` }
    if (b.dong === 11) return { nhan: `Mức ${mucCua(b, 'muc')?.[Number(v)]}`, chu: `${v} xa hơn ${u} một cạnh.` }
    if (b.dong === 12) return { nhan: 'Xếp hàng', chu: `${v} đứng vào cuối hàng, đợi tới lượt.` }
    if (b.loai === 'xong') return { nhan: 'Xong', chu: ketThuc(daIn(b)) }
  }
  return loiKePython(s)
}
/** Câu kết khi duyệt xong: đi hết hay còn đỉnh không tới được. */
export function ketThuc(tham: readonly number[]): string {
  const sot = Array.from({ length: SO_DINH }, (_, i) => i).filter((i) => !tham.includes(i))
  return sot.length ? `Thứ tự thăm: ${tham.join(', ')}. Không có đường tới ${sot.join(', ')}.` : `Thứ tự thăm: ${tham.join(', ')}. Đủ cả ${SO_DINH} đỉnh.`
}
