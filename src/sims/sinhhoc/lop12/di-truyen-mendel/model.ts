// Model: hai quy luật di truyền của Mendel, mỗi giao tử là một lần tung đồng xu. Thuần TS, không React/DOM.
// Nguồn: Sinh học 12, Kết nối tri thức, Bài 8 "Học thuyết di truyền của Mendel", từ trang 40 (TODO-KIEMTRA: MKiet đối chiếu sách giấy):
//   Lai một tính trạng: hoa tím × hoa trắng thuần chủng, F₁ 100% hoa tím, F₂ 3 tím : 1 trắng.
//   Quy luật phân li: mỗi tính trạng do một cặp allele quy định; khi tạo giao tử, hai allele của cặp phân li về các giao tử khác nhau.
//   Lai hai tính trạng: hạt vàng, vỏ trơn × hạt xanh, vỏ nhăn; F₁ 100% vàng trơn; F₂ 9 : 3 : 3 : 1.
//   Quy luật phân li độc lập: các cặp allele quy định các tính trạng khác nhau phân li độc lập với nhau khi hình thành giao tử.
// Số liệu của Mendel (556 hạt F₂: 315 vàng trơn, 101 vàng nhăn, 108 xanh trơn, 32 xanh nhăn): luatminhkhue.vn, bài quy luật phân li độc lập,
//   và Wikipedia "Dihybrid cross". TODO-KIEMTRA.
// ĐƠN GIẢN HÓA (ghi cả trong content.md):
// - Trội hoàn toàn, hai cặp gene nằm trên hai cặp nhiễm sắc thể khác nhau, mọi giao tử và hợp tử sống như nhau.
// - Kí hiệu A/a, B/b do bài tự đặt. Bước một cặp: A hoa tím, a hoa trắng. Bước hai cặp: A hạt vàng, a hạt xanh; B vỏ trơn, b vỏ nhăn.
import { ngauNhien, type Rng } from '../../../../engine/models/rng.ts'
import { formatNumber } from '../../../../engine/models/ticks.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

/** Các bước dạy, đúng thứ tự `cacBuoc` trong meta.ts. */
export const BUOC = { f1: 0, f2: 1, haiCap: 2, gieoNhieu: 3 }
/** Bước F₁ kể ba ý, mỗi ý bắt đầu ở giây này: bố mẹ, chia allele, đời con. */
export const MOC = [0, 8, 16] as const
/** Một cây con kéo dài bấy nhiêu giây khi xem từng cây; và khi gieo thật nhanh. */
export const CHU_KI = [5, 0.15] as const
/** Trong một chu kì: đồng xu quay tới đây thì dừng, allele bay vào giữa tới đây thì ghép xong, cây con về luống từ đây. */
export const NHIP = { dung: 0.4, ghep: 0.62, ve: 0.86 }
/** Bước Gieo nhiều: gieo hết trong khoảng này (s). Các bước trước dừng ở bấy nhiêu cây. */
const GIEO_HET = 8
export const TOI_DA = 960
export const MENDEL = [315, 101, 108, 32] as const
/** Tỉ lệ lí thuyết, theo thứ tự kiểu hình. */
export const LI_THUYET = { mot: [3, 1], hai: [9, 3, 3, 1] } as const

/** Giao tử: mỗi số là một cặp gene, 0 là allele trội, 1 là allele lặn. */
export interface GiaoTu {
  a: 0 | 1
  b: 0 | 1
}
export interface MendelState {
  t: number
  rng: Rng
  /** Phần đã đi của cây đang gieo (0–1). */
  pha: number
  me: GiaoTu
  bo: GiaoTu
  n: number
  /** Số con theo kiểu hình: một cặp thì [tím, trắng, 0, 0]; hai cặp thì [vàng trơn, vàng nhăn, xanh trơn, xanh nhăn]. */
  dem: number[]
  /** Số con theo ô của bảng Punnett, chỉ số = giao tử mẹ × số loại + giao tử bố. */
  o: number[]
}

export const haiTinhTrang = (buoc: number): boolean => buoc >= BUOC.haiCap
const xu = (r: Rng): 0 | 1 => (ngauNhien(r) < 0.5 ? 0 : 1)
const gieo = (r: Rng): GiaoTu => ({ a: xu(r), b: xu(r) })

/** Kiểu hình của con: trội chỉ cần một allele. Trả về chỉ số trong `dem`. */
export function kieuHinh(me: GiaoTu, bo: GiaoTu, hai: boolean): number {
  const lanA = me.a + bo.a === 2 ? 1 : 0
  return hai ? 2 * lanA + (me.b + bo.b === 2 ? 1 : 0) : lanA
}
/** Số thứ tự giao tử trong bảng Punnett: một cặp là A, a; hai cặp là AB, Ab, aB, ab. */
export const soGiaoTu = (g: GiaoTu, hai: boolean): number => (hai ? 2 * g.a + g.b : g.a)
export const giaoTuThu = (i: number, hai: boolean): GiaoTu => (hai ? { a: (i >> 1) as 0 | 1, b: (i & 1) as 0 | 1 } : { a: i as 0 | 1, b: 0 })

export const chuGiaoTu = (g: GiaoTu, hai: boolean): string => (g.a ? 'a' : 'A') + (hai ? (g.b ? 'b' : 'B') : '')
/** Kiểu gene của con, allele trội viết trước: Aa, AaBb. */
export function kieuGene(me: GiaoTu, bo: GiaoTu, hai: boolean): string {
  const cap = (x: number, trOi: string, lan: string) => (x === 0 ? trOi + trOi : x === 1 ? trOi + lan : lan + lan)
  return cap(me.a + bo.a, 'A', 'a') + (hai ? cap(me.b + bo.b, 'B', 'b') : '')
}

export function initMendel(p: Params): MendelState {
  const rng = { seed: p.lan * 7919 + p.buoc * 104729 }
  return { t: 0, rng, pha: 0, me: gieo(rng), bo: gieo(rng), n: 0, dem: [0, 0, 0, 0], o: Array.from({ length: 16 }, () => 0) }
}

function themCon(s: MendelState, hai: boolean): void {
  s.dem[kieuHinh(s.me, s.bo, hai)]++
  s.o[soGiaoTu(s.me, hai) * (hai ? 4 : 2) + soGiaoTu(s.bo, hai)]++
  s.n++
  s.me = gieo(s.rng)
  s.bo = gieo(s.rng)
}

export function stepMendel(s: MendelState, dt: number, p: Params): void {
  s.t += dt
  if (p.buoc === BUOC.f1) return
  if (p.buoc === BUOC.gieoNhieu) {
    const toi = Math.min(p.soHat, Math.floor((p.soHat * s.t) / GIEO_HET + 1e-6))
    while (s.n < toi) themCon(s, true)
    return
  }
  if (s.n >= TOI_DA) return
  s.pha += dt / CHU_KI[p.toc]
  while (s.pha >= 1 && s.n < TOI_DA) {
    s.pha -= 1
    themCon(s, haiTinhTrang(p.buoc))
  }
  if (s.n >= TOI_DA) s.pha = 0
}

export const changF1 = (s: MendelState): number => MOC.filter((m) => s.t >= m).length - 1
/** Đang xem từng cây một (có đồng xu quay), hay đang gieo thật nhanh hoặc đã gieo xong. */
export const xemTungCay = (s: MendelState, p: Params): boolean => p.toc === 0 && s.n < TOI_DA

/** Tỉ lệ thực tế viết theo kiểu "2,9 : 1", quy về số cuối là 1. */
export function chuTiLe(dem: readonly number[]): string {
  const cuoi = dem[dem.length - 1]
  if (cuoi === 0) return dem.join(' : ')
  return dem.map((v, i) => (i === dem.length - 1 ? '1' : formatNumber(v / cuoi, 1))).join(' : ')
}
/** Tỉ lệ lệch bao nhiêu so với lí thuyết: chỗ lệch lớn nhất, tính theo phần của tổng số. */
export function doLech(dem: readonly number[], liThuyet: readonly number[]): number {
  const n = dem.reduce((a, b) => a + b, 0)
  const tong = liThuyet.reduce((a, b) => a + b, 0)
  return n === 0 ? 1 : Math.max(...liThuyet.map((l, i) => Math.abs(dem[i] / n - l / tong)))
}
const GAN_DUNG = 0.035

/** Câu lời kể phía trên hình. */
export function loiKe(s: MendelState, p: Params): LoiKe {
  if (p.buoc === BUOC.f1) {
    return [
      { nhan: 'Bố mẹ', chu: 'Hai cây thuần chủng: cây hoa tím có hai allele AA, cây hoa trắng có hai allele aa.' },
      { nhan: 'Chia đôi', chu: 'Mỗi cây chỉ trao cho con một allele: một A từ cây tím, một a từ cây trắng.' },
      { nhan: 'Đời F₁', chu: 'Con là Aa. A trội nên che mất a: cây nào cũng hoa tím, nhưng vẫn giấu một allele a.' },
    ][changF1(s)]
  }
  if (p.buoc === BUOC.f2) {
    if (s.n < 3) return { nhan: 'Tung xu', chu: 'Mỗi cây F₁ là Aa. Trao A hay a cho con là ngẫu nhiên, giống như tung một đồng xu.' }
    if (s.n < 24) return { nhan: 'Hoa trắng', chu: 'Con nhận a từ cả hai bên thì mới ra hoa trắng. Có một A là đã ra hoa tím.' }
    const dem = s.dem.slice(0, 2)
    return doLech(dem, LI_THUYET.mot) < GAN_DUNG
      ? { nhan: 'Tỉ lệ 3 : 1', chu: `Đã gieo ${s.n} cây: ${dem[0]} tím, ${dem[1]} trắng. Tỉ lệ gần đúng 3 : 1.` }
      : { nhan: 'May rủi', chu: `Đã gieo ${s.n} cây: ${dem[0]} tím, ${dem[1]} trắng. Tỉ lệ còn lệch, gieo thêm sẽ gần 3 : 1.` }
  }
  if (p.buoc === BUOC.haiCap) {
    if (s.n < 3) return { nhan: 'Hai đồng xu', chu: 'Mỗi cây AaBb tung hai đồng xu: một cho màu hạt, một cho vỏ hạt. Xu này không ảnh hưởng xu kia.' }
    if (s.n < 24) {
      return s.dem[1] + s.dem[2] > 0
        ? { nhan: 'Kiểu mới', chu: 'Vàng nhăn và xanh trơn là hai kiểu mà đời P không có. Đó là biến dị tổ hợp.' }
        : { nhan: 'Chờ xem', chu: 'Đời P chỉ có vàng trơn và xanh nhăn. Chờ xem có kiểu hạt nào mới không.' }
    }
    return { nhan: '9 : 3 : 3 : 1', chu: `Đã gieo ${s.n} hạt. Bốn luống rộng theo tỉ lệ 9 : 3 : 3 : 1 nên đầy lên gần như cùng lúc.` }
  }
  if (s.n < p.soHat) return { nhan: 'Đang gieo', chu: 'Mỗi hạt là một lần tung bốn đồng xu: hai của cây bố, hai của cây mẹ.' }
  return doLech(s.dem, LI_THUYET.hai) < GAN_DUNG
    ? { nhan: 'Khớp rồi', chu: `${s.n} hạt chia vào bốn lọ gần đúng vạch dự đoán 9 : 3 : 3 : 1.` }
    : { nhan: 'Còn lệch', chu: `Mới có ${s.n} hạt nên may rủi còn lớn, bốn lọ lệch khỏi vạch dự đoán. Thử tăng số hạt.` }
}

/** Chữ viết trên hình. */
export const NHAN = {
  P: 'P',
  F1: 'F₁',
  F2: 'F₂',
  nhan: '×',
  bo: 'Cây bố',
  me: 'Cây mẹ',
  gtBo: 'Giao tử của cây bố →',
  gtMe: 'Cây mẹ ↓',
  tim: 'Hoa tím',
  trang: 'Hoa trắng',
  duDoan: 'dự đoán 9 : 3 : 3 : 1',
  teBaoTim: 'Tế bào cây tím',
  teBaoTrang: 'Tế bào cây trắng',
  hopTu: 'Hợp tử F₁',
  capNST: 'cặp nhiễm sắc thể',
}
export const TEN_KIEU_HINH = ['Vàng trơn', 'Vàng nhăn', 'Xanh trơn', 'Xanh nhăn'] as const
export const chuSoCay = (s: MendelState): string => `F₂: ${chuTiLe(s.dem.slice(0, 2))}`
export const chuHat = (v: number): string => `${formatNumber(v, 0)} hạt`
