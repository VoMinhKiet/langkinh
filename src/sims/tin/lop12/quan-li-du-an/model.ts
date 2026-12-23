// Model: lập tiến độ một dự án nhỏ, tìm đường găng, xem việc trễ kéo theo việc nào. Thuần TS, không React/DOM.
// Nguồn: Chuyên đề học tập Tin học 12 (Tin học ứng dụng) "Thực hành sử dụng phần mềm quản lí dự án"; bộ Kết nối tri thức, Chuyên đề 1: Bài 1 Quản lí dự án và phần mềm quản lí dự án, Bài 2 Thiết lập tiến độ, Bài 3 Phân bổ nhân lực và kinh phí, Bài 4 Quản lí tiến độ, Bài 5 Tăng năng suất. TODO-KIEMTRA: số trang.
// Bắt đầu sớm nhất của một việc = lúc kết thúc muộn nhất trong các việc phải xong trước nó. Việc găng là việc trễ một ngày thì cả dự án trễ một ngày.
// ĐƠN GIẢN HÓA (ghi trong content.md): làm cả cuối tuần, đủ người cho mọi việc, chỉ có quan hệ "xong việc này mới làm việc kia".
import { type KeVaChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { xep: 0, gang: 1, tre: 2 }
export interface Viec {
  ten: string
  ngay: number
  /** Số thứ tự các việc phải xong trước. */
  truoc: readonly number[]
}
/** Dự án mẫu: hội trại của lớp. */
export const VIEC: readonly Viec[] = [
  { ten: 'Xin phép', ngay: 2, truoc: [] },
  { ten: 'Lên kế hoạch', ngay: 2, truoc: [0] },
  { ten: 'Mua đồ', ngay: 2, truoc: [1] },
  { ten: 'Tập văn nghệ', ngay: 4, truoc: [1] },
  { ten: 'Dựng trại', ngay: 1, truoc: [2] },
  { ten: 'Khai mạc', ngay: 1, truoc: [3, 4] },
]
export const SO_NGAY = 13
export interface Lich {
  /** Ngày bắt đầu và kết thúc sớm nhất, tính từ 0. Việc làm từ đầu ngày bd + 1 tới hết ngày kt. */
  bd: number[]
  kt: number[]
  /** Số ngày được phép trễ mà dự án vẫn kịp. */
  du: number[]
  tong: number
}
export function lapLich(ds: readonly Viec[]): Lich {
  const bd: number[] = []
  const kt: number[] = []
  ds.forEach((v, i) => {
    bd[i] = Math.max(0, ...v.truoc.map((j) => kt[j]))
    kt[i] = bd[i] + v.ngay
  })
  const tong = Math.max(...kt)
  // Đi ngược từ cuối: muộn nhất phải xong lúc nào thì việc sau mới kịp.
  const muon = ds.map(() => tong)
  for (let i = ds.length - 1; i >= 0; i--) ds.forEach((v, j) => { if (v.truoc.includes(i)) muon[i] = Math.min(muon[i], muon[j] - v.ngay) })
  return { bd, kt, du: muon.map((m, i) => m - kt[i]), tong }
}
export const treViec = (viec: number, tre: number): Viec[] => VIEC.map((v, i) => (i === viec ? { ...v, ngay: v.ngay + tre } : v))
export interface Thanh {
  ten: string
  bd: number
  kt: number
  hien: boolean
  gang: boolean
  dang: boolean
  /** Phần kéo dài thêm vì trễ. */
  them: number
  /** Ngày được phép trễ, chỉ ghi khi đã tính. */
  du?: number
}
export interface Canh extends LoiKe {
  thanh: Thanh[]
  /** Các mũi tên phụ thuộc đang nói tới: [từ, tới]. */
  noi: [number, number][]
  tong: number
  phu: PhuKe
}
const ghep = (ds: readonly string[]): string => (ds.length < 2 ? ds.join('') : `${ds.slice(0, -1).join(', ')} và ${ds[ds.length - 1]}`)
const bang = (ds: readonly Viec[], l: Lich, so: number, dang: number, coDu: boolean): PhuKe => ({
  bang: {
    dau: coDu ? ['Việc', 'Từ ngày', 'Đến ngày', 'Được trễ'] : ['Việc', 'Số ngày', 'Làm sau', 'Từ ngày'],
    hang: ds.map((v, i) => (coDu ? [v.ten, `${l.bd[i] + 1}`, `${l.kt[i]}`, i >= so ? '' : `${l.du[i]}`] : [v.ten, `${v.ngay}`, ghep(v.truoc.map((j) => ds[j].ten)) || 'không', i < so ? `${l.bd[i] + 1}` : ''])),
    dang,
  },
})
const noiCua = (i: number): [number, number][] => VIEC[i].truoc.map((j) => [j, i])
export function init(p: Params): KeVaChoi<Canh> {
  const goc = lapLich(VIEC)
  const thanh = (sua: (i: number) => Partial<Thanh>): Thanh[] => VIEC.map((v, i) => ({ ten: v.ten, bd: goc.bd[i], kt: goc.kt[i], hien: true, gang: false, dang: false, them: 0, ...sua(i) }))
  if (p.buoc === BUOC.xep)
    return moKe<Canh>([
      { nhan: 'Sáu việc', chu: 'Hội trại của lớp phải làm sáu việc. Mỗi việc mất mấy ngày, phải làm sau việc nào?', thanh: thanh(() => ({ hien: false })), noi: [], tong: 0, phu: bang(VIEC, goc, 0, -1, false) },
      ...VIEC.map((v, i): Canh => ({
        nhan: `Việc ${i + 1}`,
        chu: v.truoc.length === 0 ? `${v.ten} không phải chờ ai, làm luôn từ ngày 1, mất ${v.ngay} ngày.` : `${v.ten} chờ ${ghep(v.truoc.map((j) => VIEC[j].ten.toLowerCase()))} xong hết ngày ${goc.bd[i]} nên bắt đầu ngày ${goc.bd[i] + 1}.`,
        thanh: thanh((k) => ({ hien: k <= i, dang: k === i })), noi: noiCua(i), tong: Math.max(...goc.kt.slice(0, i + 1)), phu: bang(VIEC, goc, i + 1, i, false),
      })),
      { nhan: `${goc.tong} ngày`, chu: 'Đây là biểu đồ Gantt: mỗi việc một thanh ngang, thanh dài bao nhiêu là làm bấy nhiêu ngày.', thanh: thanh(() => ({})), noi: [], tong: goc.tong, phu: bang(VIEC, goc, VIEC.length, -1, false) },
    ])
  if (p.buoc === BUOC.gang) {
    const thuTu = [...VIEC.keys()].reverse()
    return moKe<Canh>([
      { nhan: 'Đi ngược lại', chu: `Dự án xong ở ngày ${goc.tong}. Đi từ cuối về đầu xem việc nào trễ được, việc nào không.`, thanh: thanh(() => ({})), noi: [], tong: goc.tong, phu: bang(VIEC, goc, 0, -1, true) },
      ...thuTu.map((i, b): Canh => ({
        nhan: goc.du[i] === 0 ? 'Việc găng' : `Trễ được ${goc.du[i]}`,
        chu: goc.du[i] === 0 ? `${VIEC[i].ten} trễ một ngày là cả dự án trễ theo.` : `${VIEC[i].ten} có trễ ${goc.du[i]} ngày thì khai mạc vẫn đúng hẹn.`,
        thanh: thanh((k) => (thuTu.indexOf(k) <= b ? { gang: goc.du[k] === 0, du: goc.du[k], dang: k === i } : {})), noi: [], tong: goc.tong,
        phu: { bang: { ...bang(VIEC, goc, VIEC.length, i, true).bang!, hang: VIEC.map((v, k) => [v.ten, `${goc.bd[k] + 1}`, `${goc.kt[k]}`, thuTu.indexOf(k) <= b ? `${goc.du[k]}` : '']) } },
      })),
      { nhan: 'Đường găng', chu: `${ghep(VIEC.filter((_, i) => goc.du[i] === 0).map((v) => v.ten))}: chuỗi việc quyết định ngày kết thúc.`, thanh: thanh((k) => ({ gang: goc.du[k] === 0, du: goc.du[k] })), noi: [[0, 1], [1, 3], [3, 5]], tong: goc.tong, phu: bang(VIEC, goc, VIEC.length, -1, true) },
    ])
  }
  const ds = treViec(p.viec, p.tre)
  const l = lapLich(ds)
  const dau: Canh = { nhan: 'Kế hoạch', chu: `Theo kế hoạch thì xong ở ngày ${goc.tong}. Nếu ${VIEC[p.viec].ten.toLowerCase()} trễ ${p.tre} ngày thì sao?`, thanh: thanh((k) => ({ dang: k === p.viec })), noi: [], tong: goc.tong, phu: bang(VIEC, goc, VIEC.length, p.viec, true) }
  if (p.tre === 0) return moKe<Canh>([{ ...dau, nhan: 'Đúng hẹn', chu: `Không việc nào trễ, dự án xong ở ngày ${goc.tong}. Tăng số ngày trễ lên xem.` }])
  const doi = VIEC.map((_, i) => i).filter((i) => i !== p.viec && l.bd[i] !== goc.bd[i])
  const tre1 = thanh((k) => (k === p.viec ? { kt: goc.kt[k] + p.tre, them: p.tre, dang: true } : {}))
  const tre2 = thanh((k) => ({ bd: l.bd[k], kt: l.kt[k], them: k === p.viec ? p.tre : 0, dang: doi.includes(k) }))
  return moKe<Canh>([
    dau,
    { nhan: `Trễ ${p.tre} ngày`, chu: `${VIEC[p.viec].ten} kéo dài thêm ${p.tre} ngày, tới hết ngày ${l.kt[p.viec]}.`, thanh: tre1, noi: [], tong: Math.max(...tre1.map((t) => t.kt)), phu: bang(VIEC, goc, VIEC.length, p.viec, true) },
    { nhan: 'Kéo theo', chu: doi.length ? `${doi.length === 1 ? 'Một' : doi.length} việc làm sau phải dời: ${ghep(doi.map((i) => VIEC[i].ten.toLowerCase()))}.` : 'Không việc nào phải dời.', thanh: tre2, noi: doi.flatMap((i) => noiCua(i)).filter(([a, b]) => l.kt[a] === l.bd[b]), tong: l.tong, phu: bang(ds, l, VIEC.length, p.viec, true) },
    l.tong === goc.tong
      ? { nhan: 'Vẫn kịp', chu: `Việc này được trễ tới ${goc.du[p.viec]} ngày nên khai mạc vẫn đúng ngày ${l.tong}.`, thanh: tre2.map((t) => ({ ...t, dang: false })), noi: [], tong: l.tong, phu: bang(ds, l, VIEC.length, -1, true) }
      : { nhan: `Trễ ${l.tong - goc.tong} ngày`, chu: `Dự án xong ở ngày ${l.tong} thay vì ngày ${goc.tong}. ${goc.du[p.viec] === 0 ? 'Đây là việc găng.' : `Việc này chỉ được trễ ${goc.du[p.viec]} ngày thôi.`}`, thanh: tre2.map((t) => ({ ...t, dang: false })), noi: [], tong: l.tong, phu: bang(ds, l, VIEC.length, -1, true) },
  ])
}
export const CHU = { ngay: 'Ngày', xong: 'Xong', du: (n: number) => (n === 0 ? 'găng' : `+${n}`) }
