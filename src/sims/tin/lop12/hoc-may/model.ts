// Model: học có giám sát (đoán theo các con gần nhất, lọc thư theo từ), học không giám sát (chia nhóm quanh tâm). Tính thật từ dữ liệu. Thuần TS, không React/DOM.
// Nguồn: Tin học 12 (Khoa học máy tính), Kết nối tri thức, Bài 25 "Làm quen với Học máy" (trang 134–138). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): SGK không nêu tên thuật toán; ở đây dùng k láng giềng gần nhất, đếm từ và k-means làm ví dụ. Số đo các con vật, thư và khách hàng là số liệu giả định.
import { formatDecimal } from '../../../../engine/models/decimal.ts'
import { type KeVaChoi, moChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'
import { ngauNhien } from '../../../../engine/models/rng.ts'
import { NHIP_KE } from '../../../../engine/models/kichBan.ts'

export const BUOC = { coNhan: 0, thu: 1, khongNhan: 2, choi: 3 }
export const LOAI = ['mèo', 'thỏ'] as const
/** [tai (cm), cân nặng (kg), loại]. */
export const CON: readonly (readonly [number, number, 0 | 1])[] = [[5, 4.2, 0], [6, 5, 0], [4.5, 3.4, 0], [6.5, 4, 0], [5.5, 5.6, 0], [9, 2, 1], [10.5, 2.8, 1], [11.5, 1.8, 1], [8.5, 3.2, 1], [12.5, 3, 1]]
export const KHUNG = { tai: [3, 14], nang: [1, 6.5] } as const
export const SO_HANG_XOM = [1, 3, 5]
export const TU = ['trúng', 'thưởng', 'miễn phí', 'bài tập', 'lớp']
export const THU_HOC: readonly { chu: string; rac: boolean }[] = [
  { chu: 'Trúng thưởng lớn!', rac: true },
  { chu: 'Nộp bài tập nhóm', rac: false },
  { chu: 'Nhận thưởng miễn phí', rac: true },
  { chu: 'Họp lớp chiều nay', rac: false },
  { chu: 'Trúng xe miễn phí', rac: true },
  { chu: 'Lớp có vé miễn phí', rac: false },
]
export const THU_MOI = ['Trúng thưởng, bấm ngay', 'Bài tập của lớp', 'Lớp được vé miễn phí', 'Cả lớp trúng vé miễn phí']
/** Khách hàng: [số lần mua mỗi tháng, tiền mỗi lần (nghìn đồng)]. */
export const KHACH: readonly (readonly [number, number])[] = [[2, 150], [3, 172], [4, 138], [1.5, 180], [15, 45], [17, 58], [14, 32], [18, 38], [4, 35], [6, 52], [3, 24], [7, 30]]
export const TOI_DA = [20, 200] as const
export const TEN_NHOM = ['A', 'B', 'C', 'D']
export const CHU = { taiTruc: 'tai dài (cm)', nangTruc: 'cân nặng (kg)', muaTruc: 'lần mua / tháng', tienTruc: 'tiền mỗi lần (nghìn đồng)', thungRac: 'Thư rác', hopThu: 'Thư thường', thuMoi: 'Thư mới', nhanRac: 'Nhãn: rác', nhanThuong: 'Nhãn: thường' }
export interface Canh extends LoiKe {
  loai: 'con' | 'thu' | 'nhom'
  /** Con vật lạ đã xuất hiện chưa, và những con đang được hỏi. */
  moi?: { tai: number; nang: number; ro: boolean; kq?: 0 | 1 }
  gan?: number[]
  /** Số thư đã học, thư đang đọc, điểm. */
  hoc?: number
  doc?: { chu: string; nhan?: string; diem?: [number, number]; kq?: 'rac' | 'thuong' }
  /** Nhóm của từng khách (−1 là chưa có) và chỗ các tâm. */
  nhom?: number[]
  tam?: [number, number][]
  phu?: PhuKe
}
const so = (v: number, d = 1) => formatDecimal(v, d)
/** Các con xếp từ gần tới xa so với con mới. */
export function xepGan(tai: number, nang: number): { i: number; cach: number }[] {
  return CON.map(([t, n], i) => ({ i, cach: Math.hypot(t - tai, n - nang) })).sort((a, b) => a.cach - b.cach || a.i - b.i)
}
function keCoNhan(p: Params): Canh[] {
  const ds = xepGan(p.tai, p.nang)
  const k = SO_HANG_XOM[p.k]
  const c = { loai: 'con' as const }
  const moi = { tai: p.tai, nang: p.nang, ro: false }
  const bang = (n: number): PhuKe => ({ bang: { dau: ['Gần thứ', 'Cách', 'Nhãn'], hang: ds.slice(0, k).map((d, i) => [String(i + 1), i < n ? so(d.cach, 2) : '...', i < n ? LOAI[CON[d.i][2]] : '...']), dang: n - 1 } })
  const phieu = [0, 1].map((l) => ds.slice(0, k).filter((d) => CON[d.i][2] === l).length)
  const kq = phieu[0] > phieu[1] ? 0 : 1
  return [
    { ...c, nhan: 'Dữ liệu', chu: 'Mười con vật đã được người ghi sẵn: con nào mèo, con nào thỏ. Đó là nhãn.', phu: bang(0) },
    { ...c, nhan: 'Con mới', chu: `Một con lạ: tai ${so(p.tai)} cm, nặng ${so(p.nang)} kg. Máy phải đoán nó là con gì.`, moi, phu: bang(0) },
    ...ds.slice(0, k).map((d, i): Canh => ({ ...c, nhan: `Gần thứ ${i + 1}`, chu: `Con gần thứ ${i + 1} cách ${so(d.cach, 2)} đơn vị trên hình. Nhãn của nó là ${LOAI[CON[d.i][2]]}.`, moi, gan: ds.slice(0, i + 1).map((x) => x.i), phu: bang(i + 1) })),
    { ...c, nhan: 'Đoán', chu: k === 1 ? `Con gần nhất là ${LOAI[kq]}, nên máy đoán: ${LOAI[kq]}.` : `${phieu[0]} phiếu mèo, ${phieu[1]} phiếu thỏ. Máy đoán: ${LOAI[kq]}. Kéo con vật để thử tiếp.`, moi: { ...moi, ro: true, kq }, gan: ds.slice(0, k).map((x) => x.i), phu: bang(k) },
  ]
}
export const coTu = (chu: string, tu: string): boolean => chu.toLowerCase().includes(tu)
/** Bảng đếm sau khi học n thư: mỗi từ có trong mấy thư rác, mấy thư thường. */
export const demTu = (n: number): [number, number][] => TU.map((t) => [true, false].map((r) => THU_HOC.slice(0, n).filter((x) => x.rac === r && coTu(x.chu, t)).length) as [number, number])
function keThu(p: Params): Canh[] {
  const c = { loai: 'thu' as const }
  const bang = (n: number, dang = -1): PhuKe => ({ bang: { dau: ['Từ', 'Ở thư rác', 'Ở thư thường'], hang: demTu(n).map(([r, t], i) => [TU[i], String(r), String(t)]), dang } })
  const chu = THU_MOI[p.thu]
  const dem = demTu(THU_HOC.length)
  const ds: Canh[] = [{ ...c, nhan: 'Chưa học', chu: 'Máy chưa biết thư rác là gì. Ta cho máy xem sáu thư đã dán nhãn.', hoc: 0, phu: bang(0) }]
  THU_HOC.forEach((t, i) => {
    const tu = TU.filter((x) => coTu(t.chu, x))
    ds.push({ ...c, nhan: `Học thư ${i + 1}`, chu: `Thư này là thư ${t.rac ? 'rác' : 'thường'}. Máy đếm thêm: ${tu.join(', ')}.`, hoc: i, doc: { chu: t.chu, nhan: t.rac ? CHU.nhanRac : CHU.nhanThuong }, phu: bang(i + 1) })
  })
  const n = THU_HOC.length
  let diem: [number, number] = [0, 0]
  ds.push({ ...c, nhan: 'Thư mới', chu: 'Thư này chưa có nhãn. Máy dò từng từ trong bảng đã học.', hoc: n, doc: { chu, diem }, phu: bang(n) })
  TU.forEach((t, i) => {
    if (!coTu(chu, t)) return
    diem = [diem[0] + dem[i][0], diem[1] + dem[i][1]]
    ds.push({ ...c, nhan: 'Cộng điểm', chu: `Từ "${t}": cộng ${dem[i][0]} cho bên rác, cộng ${dem[i][1]} cho bên thường.`, hoc: n, doc: { chu, diem }, phu: bang(n, i) })
  })
  const kq = diem[0] > diem[1] ? 'rac' : 'thuong'
  ds.push({ ...c, nhan: 'Đoán', chu: `Rác ${diem[0]} điểm, thường ${diem[1]} điểm. Máy đoán: thư ${kq === 'rac' ? 'rác' : 'thường'}.${p.thu === 3 ? ' Đoán sai rồi! Máy học còn ít quá.' : ''}`, hoc: n, doc: { chu, diem, kq }, phu: bang(n) })
  return ds
}
const cach = (a: readonly number[], b: readonly number[]) => Math.hypot((a[0] - b[0]) / TOI_DA[0], (a[1] - b[1]) / TOI_DA[1])
export const ganTam = (x: readonly number[], tam: readonly (readonly number[])[]): number => tam.reduce((m, t, i) => (cach(x, t) < cach(x, tam[m]) - 1e-12 ? i : m), 0)
/** Các lượt gán nhóm rồi dời tâm, tới khi không khách nào đổi nhóm. */
export function chiaNhom(k: number, hat: number): { tamDau: [number, number][]; luot: { nhom: number[]; tam: [number, number][] }[] } {
  const r = { seed: hat * 97 }
  const chon: number[] = []
  while (chon.length < k) {
    const i = Math.floor(ngauNhien(r) * KHACH.length)
    if (!chon.includes(i)) chon.push(i)
  }
  const tamDau = chon.map((i): [number, number] => [...KHACH[i]])
  const luot: { nhom: number[]; tam: [number, number][] }[] = []
  let tam = tamDau
  for (;;) {
    const nhom = KHACH.map((x) => ganTam(x, tam))
    if (luot.length && nhom.every((n, i) => n === luot[luot.length - 1].nhom[i])) return { tamDau, luot }
    tam = tam.map((t, g): [number, number] => {
      const ds = KHACH.filter((_, i) => nhom[i] === g)
      return ds.length ? [ds.reduce((a, x) => a + x[0], 0) / ds.length, ds.reduce((a, x) => a + x[1], 0) / ds.length] : t
    })
    luot.push({ nhom, tam })
  }
}
export const CAC_BUOC = ['Đặt các tâm vào vài chỗ', 'Gán mỗi khách vào tâm gần nhất', 'Dời tâm vào giữa nhóm', 'Lặp lại hai việc trên', 'Không ai đổi nhóm thì dừng']
function keNhom(p: Params): Canh[] {
  const c = { loai: 'nhom' as const }
  const { tamDau, luot } = chiaNhom(p.nhom, p.dat)
  const chua = KHACH.map(() => -1)
  const phu = (dang: number): PhuKe => ({ buoc: { buoc: CAC_BUOC, dang } })
  const ds: Canh[] = [
    { ...c, nhan: 'Chưa có nhãn', chu: 'Mỗi chấm là một khách của cửa hàng. Không ai ghi sẵn họ thuộc nhóm nào.', nhom: chua, phu: phu(0) },
    { ...c, nhan: 'Đặt tâm', chu: `Chọn đại ${p.nhom} khách làm ${p.nhom} tâm ban đầu.`, nhom: chua, tam: tamDau, phu: phu(1) },
  ]
  let tam = tamDau
  luot.forEach((l, i) => {
    const doi = i ? l.nhom.filter((n, j) => n !== luot[i - 1].nhom[j]).length : KHACH.length
    ds.push({ ...c, nhan: `Gán lượt ${i + 1}`, chu: i ? `Tâm đã dời nên có ${doi} khách đổi sang nhóm gần hơn.` : 'Mỗi khách theo tâm gần mình nhất.', nhom: l.nhom, tam, phu: phu(i ? 4 : 2) })
    ds.push({ ...c, nhan: 'Dời tâm', chu: 'Mỗi tâm dời về đúng giữa nhóm của nó.', nhom: l.nhom, tam: l.tam, phu: phu(3) })
    tam = l.tam
  })
  const cuoi = luot[luot.length - 1]
  const dem = TEN_NHOM.slice(0, p.nhom).map((t, g) => `${t} có ${cuoi.nhom.filter((n) => n === g).length}`)
  ds.push({ ...c, nhan: 'Dừng', chu: `Không ai đổi nhóm nữa: ${dem.join(', ')} khách. Đặt tên cho nhóm là việc của người.`, nhom: cuoi.nhom, tam: cuoi.tam, phu: phu(5) })
  return ds
}
export const BO_THE: BoThe = {
  hoi: 'Đây là học có giám sát hay học không giám sát?',
  gio: ['Có giám sát', 'Không giám sát'],
  the: [
    { ten: 'Ảnh đã ghi "ngựa"', hinh: 'anh', gio: 0, vi: 'mỗi ảnh có sẵn nhãn để máy học theo.', goi: 'Ảnh đã được ghi sẵn đáp án chưa?' },
    { ten: 'Chia khách thành nhóm', hinh: 'nhom', gio: 1, vi: 'không ai cho biết trước khách thuộc nhóm nào.', goi: 'Có ai ghi sẵn khách thuộc nhóm nào không?' },
    { ten: 'Thư đã đánh dấu rác', hinh: 'thungRac', gio: 0, vi: 'dấu "rác" chính là nhãn của thư.', goi: 'Dấu "rác" trên thư gọi là gì?' },
    { ten: 'Gom báo cùng chủ đề', hinh: 'bao', gio: 1, vi: 'máy tự thấy bài nào giống nhau rồi gom lại.', goi: 'Có danh sách chủ đề cho sẵn không?' },
    { ten: 'Phim chụp có kết luận', hinh: 'bacSi', gio: 0, vi: 'kết luận của bác sĩ là nhãn để máy học.', goi: 'Kết luận của bác sĩ đóng vai trò gì?' },
    { ten: 'Tìm giao dịch lạ', hinh: 'tien', gio: 1, vi: 'máy tự nhận ra giao dịch khác hẳn số còn lại.', goi: 'Không ai chỉ trước giao dịch nào là lạ.' },
  ],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === BUOC.choi) return moChoi<Canh>(BO_THE, p)
  return moKe<Canh>(p.buoc === BUOC.coNhan ? keCoNhan(p) : p.buoc === BUOC.thu ? keThu(p) : keNhom(p))
}
/** Kéo con vật thì dựng lại các cảnh nhưng vẫn đứng ở cảnh đang xem. */
export function capNhat(s: KeVaChoi<Canh>, p: Params): void {
  if (s.the) return
  const moi = init(p)
  // Đang ở cảnh đoán thì vẫn ở cảnh đoán, dù số con được hỏi thay đổi.
  const cuoi = s.i === s.tong - 1
  s.canh = moi.canh
  s.tong = moi.tong
  const i = cuoi ? s.tong - 1 : Math.min(s.i, s.tong - 1)
  if (i !== s.i) {
    s.i = i
    s.t = i * NHIP_KE
  }
}
const kep = (v: number, [a, b]: readonly [number, number]) => Math.round(Math.max(a, Math.min(b, v)) * 10) / 10
/** Chỗ thả con vật, theo tỉ lệ của khung biểu đồ (0–1, y đi xuống). */
export const doiCho = (p: Params, x: number, y: number): Params => ({ ...p, tai: kep(KHUNG.tai[0] + x * (KHUNG.tai[1] - KHUNG.tai[0]), KHUNG.tai), nang: kep(KHUNG.nang[1] - y * (KHUNG.nang[1] - KHUNG.nang[0]), KHUNG.nang) })
export const VACH = { tai: [4, 6, 8, 10], nang: [2, 3, 4, 5, 6], mua: [5, 10], tien: [50, 100, 150] }
