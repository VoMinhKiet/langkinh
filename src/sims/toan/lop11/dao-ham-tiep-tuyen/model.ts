// Model: đạo hàm là giới hạn của độ dốc cát tuyến, cũng là độ dốc của tiếp tuyến. Thuần TS, không React/DOM.
// Nguồn: Toán 11 tập 2, Kết nối tri thức, Bài 31 "Định nghĩa và ý nghĩa của đạo hàm", trang 81–86 (TODO-KIEMTRA: MKiet đối chiếu sách giấy).
//   Đạo hàm tại x₀:            f′(x₀) = lim (x → x₀) [f(x) − f(x₀)] / (x − x₀)
//   Cát tuyến PQ (HĐ4, tr. 84): k_PQ = [f(x) − f(x₀)] / (x − x₀); Q dần tới P thì cát tuyến dần tới vị trí tiếp tuyến tại P.
//   Tiếp tuyến tại P(x₀; y₀):  hệ số góc k = f′(x₀), phương trình y − y₀ = f′(x₀)(x − x₀)
// Ba ngọn đồi là hàm số do bài tự chọn cho số đẹp, không lấy từ SGK.
// ĐƠN GIẢN HÓA (ghi cả trong content.md): bạn nhỏ chỉ đứng ở chỗ được kéo tới, bài không xét lực hay vận tốc.
import { formatNumber } from '../../../../engine/models/ticks.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

/** Các bước dạy, đúng thứ tự `cacBuoc` trong meta.ts. */
export const BUOC = { truotVan: 0, doDoDoc: 1, keoQ: 2, daoHam: 3 }
/** Đoạn đồi kéo được: 0 ≤ x ≤ 8. Hàm số vẫn vẽ tiếp ra ngoài đoạn này. */
export const MIEN = { min: 0, max: 8 }

export interface NgonDoi {
  /** Công thức viết như SGK. */
  congThuc: string
  f: (x: number) => number
  /** Đạo hàm, tính tay bằng quy tắc; test so lại với định nghĩa. */
  dh: (x: number) => number
}

/** Cùng thứ tự với `luaChon` của tham số `doi` trong meta.ts. */
export const CAC_DOI: readonly NgonDoi[] = [
  { congThuc: 'y = −0,25x² + 2x', f: (x) => -0.25 * x * x + 2 * x, dh: (x) => -0.5 * x + 2 },
  { congThuc: 'y = 0,25x² − 2x + 4', f: (x) => 0.25 * x * x - 2 * x + 4, dh: (x) => 0.5 * x - 2 },
  { congThuc: 'y = 0,125x³ − 1,5x² + 4,5x', f: (x) => 0.125 * x ** 3 - 1.5 * x * x + 4.5 * x, dh: (x) => 0.375 * x * x - 3 * x + 4.5 },
]
export const doiCua = (p: Params): NgonDoi => CAC_DOI[p.doi]

/** Q cách P chưa tới ngần này thì coi là trùng P: phép chia cho x − x₀ không còn nghĩa. */
const TRUNG = 1e-9
/** Độ dốc nhỏ hơn ngần này thì mắt thấy tấm ván nằm ngang. */
const NAM_NGANG = 0.06

export interface DocState {
  /** P(x₀; f(x₀)) và độ dốc của tiếp tuyến tại P. */
  x0: number
  y0: number
  k0: number
  /** Q(x; f(x)). */
  x: number
  y: number
  /** Độ dốc cát tuyến PQ; null khi Q trùng P. */
  kPQ: number | null
}

export function initDoc(p: Params): DocState {
  const { f, dh } = doiCua(p)
  const y0 = f(p.x0)
  const y = f(p.x)
  return { x0: p.x0, y0, k0: dh(p.x0), x: p.x, y, kPQ: Math.abs(p.x - p.x0) < TRUNG ? null : (y - y0) / (p.x - p.x0) }
}

export type HuongDoc = 'len' | 'xuong' | 'ngang'
/** Đi từ trái sang phải thì chỗ này đang lên dốc, xuống dốc hay nằm ngang. */
export const huongDoc = (k: number): HuongDoc => (Math.abs(k) < NAM_NGANG ? 'ngang' : k > 0 ? 'len' : 'xuong')

const so = (v: number) => formatNumber(v)

/** Phương trình đường thẳng qua (x₀; y₀) có hệ số góc k, viết gọn dạng y = kx + b. */
export function vietDuongThang(k: number, x0: number, y0: number): string {
  const b = Number((y0 - k * x0).toFixed(2))
  const kGon = Number(k.toFixed(2))
  if (kGon === 0) return `y = ${so(b)}`
  const he = kGon === 1 ? '' : kGon === -1 ? '−' : so(kGon)
  return `y = ${he}x${b === 0 ? '' : b > 0 ? ` + ${so(b)}` : ` − ${so(-b)}`}`
}

/** Chữ ghi trên hình ở từng bước. */
export function nhanTrenHinh(s: DocState, p: Params) {
  return {
    nhacKeo: '← Kéo bạn nhỏ đi! →',
    ngang: `Đi ngang ${so(Math.abs(s.x - s.x0))}`,
    cao: `${dyTraiSangPhai(s) < 0 ? 'Xuống' : 'Lên'} ${so(Math.abs(s.y - s.y0))}`,
    doDocPQ: s.kPQ === null ? '' : `Độ dốc PQ = ${so(s.kPQ)}`,
    tiepTuyen: `Tiếp tuyến ${vietDuongThang(s.k0, s.x0, s.y0)}`,
    daoHam: `f′(${so(s.x0)}) = ${so(s.k0)}`,
    congThuc: doiCua(p).congThuc,
  }
}

/** Đi từ điểm bên trái sang điểm bên phải thì cao thêm bao nhiêu (âm là thấp đi). */
const dyTraiSangPhai = (s: DocState) => (s.x >= s.x0 ? s.y - s.y0 : s.y0 - s.y)

export function loiKe(s: DocState, p: Params): LoiKe {
  if (p.buoc === BUOC.truotVan) {
    const h = huongDoc(s.k0)
    if (h === 'len') return { nhan: 'Lên dốc', chu: `Đi sang phải thì lên cao. Mũi ván chếch lên${doRatDoc(s.k0)}.` }
    if (h === 'xuong') return { nhan: 'Xuống dốc', chu: `Đi sang phải thì xuống thấp. Mũi ván chúi xuống${doRatDoc(s.k0)}.` }
    return { nhan: 'Nằm ngang', chu: `Tấm ván nằm ngang: bạn nhỏ đang ở ${choNamNgang(s, p)}.` }
  }
  if (p.buoc === BUOC.doDoDoc) {
    if (s.kPQ === null) return { nhan: 'Hết chỗ đo', chu: 'Q trùng P thì không còn bậc thang để đo. Kéo Q ra xa một chút.' }
    const dy = dyTraiSangPhai(s)
    return {
      nhan: 'Độ dốc',
      chu: `Đi ngang ${so(Math.abs(s.x - s.x0))} và ${dy < 0 ? 'xuống thấp' : 'lên cao'} ${so(Math.abs(dy))}. Độ dốc từ P tới Q là ${dy < 0 ? '−' : ''}${so(Math.abs(dy))} : ${so(Math.abs(s.x - s.x0))} = ${so(s.kPQ)}.`,
    }
  }
  if (p.buoc === BUOC.keoQ) {
    if (s.kPQ === null) return { nhan: 'Tiếp tuyến', chu: `Q đã tới P. Độ dốc dừng ở ${so(s.k0)}: đó là đạo hàm f′(${so(s.x0)}).` }
    const xa = Math.abs(s.x - s.x0)
    if (xa > 1.5) return { nhan: 'Cát tuyến', chu: 'Đường thẳng qua P và Q gọi là cát tuyến. Kéo Q lại gần P xem.' }
    if (xa > 0.1 + TRUNG) return { nhan: 'Cát tuyến', chu: `Q càng gần P, cát tuyến càng sát đường nét đứt. Độ dốc giờ là ${so(s.kPQ)}.` }
    return { nhan: 'Rất gần', chu: `Cát tuyến gần như trùng đường nét đứt. Độ dốc ${so(s.kPQ)}, rất gần ${so(s.k0)}.` }
  }
  const dau = `f′(${so(s.x0)}) = ${so(s.k0)}`
  const h = huongDoc(s.k0)
  if (h === 'len') return { nhan: 'f′ dương', chu: `${dau}. Số dương: đồi đang đi lên.` }
  if (h === 'xuong') return { nhan: 'f′ âm', chu: `${dau}. Số âm: đồi đang đi xuống.` }
  return { nhan: 'f′ bằng 0', chu: `${dau}. Tiếp tuyến nằm ngang ở ${choNamNgang(s, p)}.` }
}

/** Chỗ nằm ngang là đỉnh hay đáy: đạo hàm đang giảm (từ dương sang âm) thì là đỉnh. */
function choNamNgang(s: DocState, p: Params): string {
  const { dh } = doiCua(p)
  return dh(s.x0 + 0.1) < dh(s.x0 - 0.1) ? 'đỉnh đồi' : 'đáy thung lũng'
}

const doRatDoc = (k: number) => (Math.abs(k) >= 1.5 ? ' rất nhiều' : Math.abs(k) < 0.5 ? ' một chút' : '')

/** Kính lúp đặt ở P: Q càng gần P thì phóng càng to (đoạn PQ dài 1,7 đơn vị trong kính), từ 1 đến 200 lần. */
export const doPhong = (s: DocState): number => Math.min(200, Math.max(1, 1.7 / Math.max(1e-6, Math.hypot(s.x - s.x0, s.y - s.y0))))
export function loiKinhLup(s: DocState): string {
  const z = doPhong(s)
  if (z === 1) return 'Kéo Q lại gần P để phóng to'
  return `Phóng to ${formatNumber(z, z < 10 ? 1 : 0)} lần${z >= 20 ? ': đồi trông như thẳng' : ''}`
}

/** Chữ trên hai nửa của đồ thị f′. */
export const NHAN_DAU = { duong: 'f′ > 0: đồi đi lên', am: 'f′ < 0: đồi đi xuống' }

/** Giá trị đạo hàm lớn nhất, nhỏ nhất trên đoạn [0; 8], để đặt khung cho đồ thị f′. */
export function bienDaoHam(p: Params): { min: number; max: number } {
  const { dh } = doiCua(p)
  let min = 0
  let max = 0
  for (let x = MIEN.min; x <= MIEN.max; x += 0.1) {
    min = Math.min(min, dh(x))
    max = Math.max(max, dh(x))
  }
  return { min, max }
}
