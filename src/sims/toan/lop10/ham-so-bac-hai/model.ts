// Model: hàm số bậc hai y = ax² + bx + c. Thuần TS, không React/DOM.
// Nguồn: Toán 10 tập 2, Kết nối tri thức, Bài 16 "Hàm số bậc hai" và Bài 17 "Dấu của tam thức bậc hai", khoảng trang 11–24
// (TODO-KIEMTRA: MKiet đối chiếu sách giấy, ghi lại trang chính xác).
//   Đỉnh I(−b/(2a); −Δ/(4a)), trục đối xứng x = −b/(2a), Δ = b² − 4ac.
//   a > 0: nghịch biến trên (−∞; −b/(2a)), đồng biến trên (−b/(2a); +∞). a < 0 thì ngược lại.
import { formatNumber } from '../../../../engine/models/ticks.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

const so = (v: number) => formatNumber(v)
export const diem = (x: number, y: number) => `(${so(x)}; ${so(y)})`

export const BUOC = { nem: 0, doiXung: 1, heSo: 2, doThi: 3 } as const

/**
 * Sân bóng (đơn vị mét): x là khoảng cách ngang tính từ tay ném, y là độ cao. Rổ cách 5 m, cao 3 m (số tròn cho dễ tính; rổ thật cao 3,05 m).
 * ĐƠN GIẢN HÓA (ghi cả trong content.md): bỏ qua lực cản không khí; bóng là một điểm; hình chiếu chậm hơn thật; trục đứng và trục ngang không cùng tỉ lệ.
 */
export const SAN = { tay: 2, roX: 5, roY: 3, nuaRo: 0.25, bangX: 5.45, bangDuoi: 2.8, bangTren: 4, xMin: -1.4, xMax: 7.3, yMax: 6.4 }
/** Vận tốc theo phương ngang (m/s), đã chiếu chậm. Không có lực cản thì vận tốc này không đổi. */
const VX = 1.6
/** Thời gian bóng rơi qua lưới, hoặc rơi xuống sau khi chạm rổ (s). */
const T_ROI = 1

/** vao: vào rổ; cham: chạm vành hoặc bảng rổ; thap: chưa lên tới miệng rổ; ngan, xa: rơi trước, sau rổ; bay: không rơi xuống trong khung. */
export type KieuNem = 'vao' | 'cham' | 'thap' | 'ngan' | 'xa' | 'bay'
export interface KetQuaNem {
  kieu: KieuNem
  /** Nơi đường bay parabol kết thúc. */
  x: number
}

export interface ParabolState {
  a: number
  b: number
  c: number
  delta: number
  /** Tọa độ đỉnh; NaN khi a = 0 (không phải hàm số bậc hai). */
  xI: number
  yI: number
  /** Các giao điểm với trục hoành, tăng dần. Rỗng nếu không có. */
  nghiem: number[]
  xM: number
  yM: number
  t: number
  nem: KetQuaNem
}

export const giaTri = (a: number, b: number, c: number, x: number): number => (a * x + b) * x + c

/** Nghiệm thực của ax² + bx + c = 0, tăng dần (a = 0 thì giải phương trình bậc nhất). */
export function giaiPhuongTrinh(a: number, b: number, c: number): number[] {
  if (a === 0) return b === 0 ? [] : [-c / b + 0]
  const delta = b * b - 4 * a * c
  if (delta < 0) return []
  if (delta === 0) return [-b / (2 * a) + 0]
  const can = Math.sqrt(delta)
  return [(-b - can) / (2 * a), (-b + can) / (2 * a)].sort((u, v) => u - v)
}

/** Bóng ném theo y = ax² + bx + c thì kết thúc ở đâu. Bóng chỉ vào rổ khi đang đi xuống. */
export function ketQuaNem(a: number, b: number, c: number): KetQuaNem {
  const { roX, roY, nuaRo, bangX, bangDuoi, bangTren, xMax } = SAN
  const xuong = giaiPhuongTrinh(a, b, c - roY).find((x) => x > 0 && 2 * a * x + b < 0)
  if (xuong !== undefined && Math.abs(xuong - roX) <= nuaRo + 1e-9) return { kieu: 'vao', x: xuong }
  if (xuong !== undefined && xuong > roX && xuong <= bangX) return { kieu: 'cham', x: xuong }
  const yBang = giaTri(a, b, c, bangX)
  if (yBang >= bangDuoi && yBang <= bangTren) return { kieu: 'cham', x: bangX }
  if (a >= 0) return { kieu: 'bay', x: xMax }
  const dat = giaiPhuongTrinh(a, b, c).find((x) => x > 0) ?? xMax
  return { kieu: xuong === undefined ? 'thap' : xuong < roX ? 'ngan' : 'xa', x: Math.min(dat, xMax) }
}

/** Hệ số của parabol đang xét: hai bước đầu suy ra từ đỉnh và độ cao tay ném, bước 3 chỉnh thẳng, bước cuối là hàm số bất kì. */
function heSo(p: Params): [number, number, number] {
  if (p.buoc === BUOC.nem || p.buoc === BUOC.doiXung) {
    // y = a(x − xI)² + yI đi qua (0; tay) nên a = (tay − yI)/xI².
    const a = (SAN.tay - p.dinhY) / p.dinhX ** 2
    return [a, -2 * a * p.dinhX, SAN.tay]
  }
  return p.buoc === BUOC.heSo ? [p.aNem, p.bNem, p.cNem] : [p.a, p.b, p.c]
}

export function initParabol(p: Params): ParabolState {
  const [a, b, c] = heSo(p)
  const xI = a === 0 ? Number.NaN : -b / (2 * a) + 0
  // Bước Đối xứng: M ở bên trái trục, cách trục d nhưng không ra sau tay ném.
  const x0 = p.buoc === BUOC.doiXung ? Math.max(0, xI - p.d) : p.x0
  const delta = b * b - 4 * a * c
  return {
    a,
    b,
    c,
    delta: a === 0 ? Number.NaN : delta,
    xI,
    yI: a === 0 ? Number.NaN : -delta / (4 * a) + 0,
    nghiem: giaiPhuongTrinh(a, b, c),
    xM: x0,
    yM: giaTri(a, b, c, x0),
    t: 0,
    nem: ketQuaNem(a, b, c),
  }
}

/** Đổi tham số `live`: tính lại đồ thị, giữ thời gian. */
export function capNhatParabol(s: ParabolState, p: Params): void {
  Object.assign(s, initParabol(p), { t: s.t })
}

const tBay = (s: ParabolState) => s.nem.x / VX
/** Bóng đã đi hết đường bay parabol. */
export const daToi = (s: ParabolState): boolean => s.t >= tBay(s)
export const daXong = (s: ParabolState, p: Params): boolean =>
  p.buoc === BUOC.doThi || s.t >= tBay(s) + (s.nem.kieu === 'vao' || s.nem.kieu === 'cham' ? T_ROI : 0)

/** Hoành độ của bóng trên đường bay (chưa tính đoạn rơi sau khi tới rổ). */
export const xBay = (s: ParabolState): number => Math.min(s.t * VX, s.nem.x)

/** Vị trí bóng. Vào rổ thì rơi thẳng qua lưới, chạm rổ thì bật ngược lại một chút rồi rơi. */
export function viTriBong(s: ParabolState): [number, number] {
  const x = xBay(s)
  const y = Math.max(0, giaTri(s.a, s.b, s.c, x))
  const u = Math.min(1, Math.max(0, (s.t - tBay(s)) / T_ROI))
  if (s.nem.kieu === 'vao') return [x + (SAN.roX - x) * Math.min(1, u * 3), y * (1 - u * u)]
  return s.nem.kieu === 'cham' ? [x - 0.9 * u, y * (1 - u * u)] : [x, y]
}

/** Viết đa thức gọn như SGK: bỏ hệ số 1, bỏ số hạng 0, dấu trừ nối liền. */
export function vietHamSo(a: number, b: number, c: number): string {
  let out = ''
  for (const [k, bien] of [[a, 'x²'], [b, 'x'], [c, '']] as const) {
    if (k === 0) continue
    const lon = Math.abs(k)
    const heSo = so(lon) === '1' && bien ? '' : so(lon)
    out += out === '' ? (k < 0 ? '−' : '') : k < 0 ? ' − ' : ' + '
    out += heSo + bien
  }
  return `y ${[a, b, c].every((k) => Math.abs(k * 100 - Math.round(k * 100)) < 1e-6) ? '=' : '≈'} ${out || '0'}`
}

const KET_QUA: Record<KieuNem, LoiKe> = {
  vao: { nhan: 'Vào rổ!', chu: 'Bóng lên tới đỉnh rồi cong xuống đúng miệng rổ. Đường bay là một phần của parabol.' },
  cham: { nhan: 'Suýt vào', chu: 'Bóng chạm vành hoặc bảng rổ rồi bật ra. Chỉ cần chỉnh thêm một chút nữa thôi.' },
  thap: { nhan: 'Thấp quá', chu: 'Đỉnh của đường bay còn thấp hơn miệng rổ nên bóng không thể rơi vào. Nâng đỉnh lên nhé.' },
  ngan: { nhan: 'Chưa tới', chu: 'Bóng rơi xuống trước rổ. Đưa đỉnh ra xa tay hơn hoặc lên cao hơn thử xem.' },
  xa: { nhan: 'Quá tay', chu: 'Bóng bay qua rổ rồi mới rơi. Đưa đỉnh lại gần tay hơn hoặc xuống thấp hơn thử xem.' },
  bay: { nhan: 'Lạ quá', chu: 'a không âm nên đường đi không cong xuống. Bóng thật luôn bị trái đất hút xuống, vì vậy a < 0.' },
}

/** Câu lời kể phía trên hình. */
export function loiKe(s: ParabolState, p: Params): LoiKe {
  if (p.buoc === BUOC.doThi) return keDoThi(s)
  if (p.buoc === BUOC.doiXung) {
    const d = s.xI - s.xM
    return d < 0.005
      ? { nhan: 'Tại đỉnh', chu: 'M trùng với đỉnh I. Đây là điểm cao nhất, nằm ngay trên trục đối xứng.' }
      : { nhan: 'Soi gương', chu: `M và M′ cách trục đối xứng ${so(d)} m về hai bên và cao bằng nhau: ${so(s.yM)} m.` }
  }
  if (daToi(s)) return KET_QUA[s.nem.kieu]
  return p.buoc === BUOC.nem
    ? { nhan: 'Bóng bay', chu: 'Bóng đi lên, chậm dần tới đỉnh rồi cong xuống. Kéo ô vuông ở đỉnh để đổi đường bay.' }
    : { nhan: 'Bóng bay', chu: `c = ${so(s.c)} là độ cao lúc bóng rời tay. a quyết định đường bay cong nhiều hay ít.` }
}

function keDoThi(s: ParabolState): LoiKe {
  if (s.a === 0) return { nhan: 'Đường thẳng', chu: 'a = 0 thì không còn x², đồ thị không phải parabol nữa.' }
  const giao = s.nghiem.length === 2 ? 'Δ > 0 nên đồ thị cắt trục hoành tại 2 điểm.' : s.nghiem.length === 1 ? 'Δ = 0 nên đồ thị tiếp xúc với trục hoành.' : 'Δ < 0 nên đồ thị không cắt trục hoành.'
  return s.a > 0
    ? { nhan: 'Bề lõm lên', chu: `a > 0, đỉnh I là điểm thấp nhất. ${giao}` }
    : { nhan: 'Bề lõm xuống', chu: `a < 0, đỉnh I là điểm cao nhất. ${giao}` }
}

/** Chữ trên hình sân bóng. */
export const nhanSan = (s: ParabolState, p: Params) => ({
  dinh: p.buoc === BUOC.nem ? `Đỉnh: xa ${so(s.xI)} m, cao ${so(s.yI)} m` : `I${diem(s.xI, s.yI)}`,
  truc: `x = ${so(s.xI)}`,
  cachTruc: `${so(s.xI - s.xM)} m`,
  hamSo: vietHamSo(s.a, s.b, s.c),
  tay: `c = ${so(s.c)}`,
  roXa: `${so(SAN.roX)} m`,
  roCao: `${so(SAN.roY)} m`,
})

/** Bảng biến thiên: các mốc của x, giá trị y tại mốc và chiều mũi tên giữa hai mốc. */
export function bangBienThien(s: ParabolState): { x: string[]; y: string[]; chieu: ('len' | 'xuong' | 'ngang')[] } {
  if (s.a === 0) {
    const [dau, cuoi] = s.b > 0 ? ['−∞', '+∞'] : s.b < 0 ? ['+∞', '−∞'] : [so(s.c), so(s.c)]
    return { x: ['−∞', '+∞'], y: [dau, cuoi], chieu: [s.b > 0 ? 'len' : s.b < 0 ? 'xuong' : 'ngang'] }
  }
  const vc = s.a > 0 ? '+∞' : '−∞'
  return { x: ['−∞', so(s.xI), '+∞'], y: [vc, so(s.yI), vc], chieu: s.a > 0 ? ['xuong', 'len'] : ['len', 'xuong'] }
}

/** Các nhận xét về đồ thị: bề lõm, giao với Ox theo dấu của Δ, khoảng đồng biến và nghịch biến. */
export function nhanXet(s: ParabolState): string[] {
  const dong: string[] = []
  if (s.a === 0) {
    dong.push(s.b === 0 ? 'a = 0, b = 0: hàm số hằng' : 'a = 0: hàm số bậc nhất, đồ thị là đường thẳng')
    dong.push('(không còn là hàm số bậc hai)')
  } else {
    dong.push(s.a > 0 ? 'a > 0: bề lõm hướng lên' : 'a < 0: bề lõm hướng xuống')
    dong.push(
      s.nghiem.length === 2
        ? `Δ > 0: cắt Ox tại x₁ ≈ ${so(s.nghiem[0])}; x₂ ≈ ${so(s.nghiem[1])}`.replaceAll('≈', s.nghiem.every((v) => Number.isInteger(v * 100)) ? '=' : '≈')
        : s.nghiem.length === 1
          ? `Δ = 0: tiếp xúc Ox tại x = ${so(s.nghiem[0])}`
          : 'Δ < 0: không cắt trục Ox',
    )
    const [truoc, sau] = s.a > 0 ? ['Nghịch biến', 'Đồng biến'] : ['Đồng biến', 'Nghịch biến']
    dong.push(`${truoc} trên (−∞; ${so(s.xI)})`, `${sau} trên (${so(s.xI)}; +∞)`)
  }
  if (Math.abs(s.yM) > khungNhin(s).yMax) dong.push('Điểm M nằm ngoài khung hình')
  return dong
}

/** Nửa bề rộng và nửa chiều cao của khung nhìn ở mức gần nhất. */
const KHUNG_GOC = { x: 8, y: 10 }
const MUC_PHONG = [1, 2, 3, 5]

/** Số tròn nhỏ nhất (1, 2, 3, 5, 10, 20...) mà goc × số đó đủ chứa `can`. */
function mucPhong(can: number, goc: number): number {
  for (let k = 1; ; k *= 10) for (const n of MUC_PHONG) if (goc * n * k >= can) return n * k
}

/** Khung nhìn tự lùi ra để luôn thấy đỉnh, các giao điểm với hai trục và hoành độ của M, kể cả khi gõ hệ số lớn. */
export function khungNhin(s: ParabolState): { xMax: number; yMax: number } {
  const x = Math.max(Math.abs(s.xM), ...s.nghiem.map(Math.abs), Number.isFinite(s.xI) ? Math.abs(s.xI) : 0)
  const y = Math.max(Math.abs(s.c), Number.isFinite(s.yI) ? Math.abs(s.yI) : 0)
  return { xMax: KHUNG_GOC.x * mucPhong(x * 1.05, KHUNG_GOC.x), yMax: KHUNG_GOC.y * mucPhong(y * 1.05, KHUNG_GOC.y) }
}

/** Khung vẽ đồ thị. Ba bước ném bóng dùng khung gần, lệch về phía rổ; đường bay quá lớn thì lùi ra như thường. */
export function khungVe(s: ParabolState, p: Params): { xMin: number; xMax: number; yMin: number; yMax: number } {
  const gan = { xMin: -4, xMax: 10, yMin: -3, yMax: 7 }
  if (p.buoc !== BUOC.doThi && !(s.yI > gan.yMax * 0.95)) return gan
  const k = khungNhin(s)
  return { xMin: -k.xMax, xMax: k.xMax, yMin: -k.yMax, yMax: k.yMax }
}
