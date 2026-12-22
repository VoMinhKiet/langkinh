// Model: các phân tử chất tan đi qua màng sinh chất. Thuần TS, không React/DOM.
// Nguồn: Sinh học 10, Kết nối tri thức, Bài 10 "Trao đổi chất qua màng tế bào", trang 64–70 (TODO-KIEMTRA: MKiet đối chiếu sách giấy).
//   Khuếch tán đơn giản: phân tử nhỏ, không phân cực, qua thẳng lớp kép phospholipid, xuôi chiều gradient nồng độ, không tốn năng lượng.
//   Khuếch tán tăng cường: chất phân cực, ion, qua protein (kênh), xuôi chiều gradient, không tốn năng lượng.
//   Vận chuyển chủ động: qua protein (bơm), ngược chiều gradient được, tốn ATP.
// ĐƠN GIẢN HÓA (ghi cả trong content.md):
// - Hai chiều; hai ngăn bằng nhau nên số phân tử tỉ lệ với nồng độ. Các phân tử không va chạm nhau.
// - "Bơm" chỉ đưa chất từ ngoài vào trong, mỗi phân tử tốn 1 ATP (thật ra tùy loại bơm, vd Na⁺/K⁺ là 3 Na⁺ và 2 K⁺ cho 1 ATP).
// - Không có thẩm thấu của nước, không có chênh lệch điện thế.
import { ngauNhien, ngauNhienChuan, type Rng } from '../../../../engine/models/rng.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const KIEU = { DON_GIAN: 0, TANG_CUONG: 1, CHU_DONG: 2 } as const
/** Chất đại diện cho từng kiểu, xếp theo thứ tự của KIEU. */
export const TEN_CHAT = ['O₂', 'Glucose', 'Ion khoáng'] as const
/** Tên ngắn đứng sau số đếm, vd "Ngoài: 17 glucose". */
const TEN_NGAN = ['O₂', 'glucose', 'ion'] as const
/** Khung mô phỏng (đơn vị tùy ý). `cao` là chiều đi từ ngoài (0) vào trong tế bào, `rong` là chiều dọc theo màng. Hình vẽ xoay cho ngoài ở bên trái. */
export const KHUNG = { rong: 44, cao: 100, mangTren: 43, mangDuoi: 57 }
export const BAN_KINH = 1.9
/** Nửa bề rộng lòng kênh/bơm mà phân tử có thể lọt vào. */
export const NUA_KENH = 4
const TOC_DO = 20
/** Độ đổi hướng ngẫu nhiên (rad/√s), cho phân tử đi ngoằn ngoèo như chuyển động nhiệt. */
const DOI_HUONG = 2.2
/** Xác suất lọt qua lớp phospholipid mỗi lần chạm màng (khuếch tán đơn giản). */
const P_QUA_MANG = 0.4
/** Thời gian đi xuyên màng (s) và thời gian nghỉ của bơm giữa hai lần làm việc (s). */
const T_XUYEN = 1
const T_BOM = 1.2
/** Số điểm giữ lại để vẽ đồ thị ở hình thứ hai. Đầy thì bỏ bớt một nửa rồi ghi thưa gấp đôi. */
const SO_MAU = 240

export interface MangState {
  t: number
  n: number
  x: Float32Array
  y: Float32Array
  /** Hướng chuyển động (rad). */
  goc: Float32Array
  /** 0: ở ngoài, 1: ở trong. Đang xuyên màng thì vẫn tính ở phía cũ cho tới khi ra hẳn. */
  ben: Uint8Array
  /** Tiến độ xuyên màng từ 0 đến 1; −1 là không xuyên màng. */
  xuyen: Float32Array
  /** Hoành độ các protein (kênh hoặc bơm) và thời điểm bơm sẵn sàng làm việc tiếp. */
  protein: Float32Array
  sanSang: Float32Array
  nNgoai: number
  nTrong: number
  /** Số ATP đã dùng. */
  atp: number
  /** Tổng số lượt đi vào và đi ra. */
  vao: number
  ra: number
  /** Đã có lúc hai bên xấp xỉ nhau. Từ đó số lượng chỉ còn dao động nhẹ quanh mức cân bằng. */
  daCanBang: boolean
  /** Số phân tử bên trong, ghi lại sau mỗi `mauDt` giây. */
  mau: number[]
  mauDt: number
  rng: Rng
}

export function initMang(p: Params, seed = 2026): MangState {
  const n = p.nNgoai + p.nTrong
  const coProtein = p.kieu !== KIEU.DON_GIAN
  const s: MangState = {
    t: 0,
    n,
    x: new Float32Array(n),
    y: new Float32Array(n),
    goc: new Float32Array(n),
    ben: new Uint8Array(n),
    xuyen: new Float32Array(n).fill(-1),
    protein: new Float32Array(coProtein ? p.soProtein : 0),
    sanSang: new Float32Array(coProtein ? p.soProtein : 0),
    nNgoai: p.nNgoai,
    nTrong: p.nTrong,
    atp: 0,
    vao: 0,
    ra: 0,
    daCanBang: false,
    mau: [p.nTrong],
    mauDt: 0.25,
    rng: { seed },
  }
  s.daCanBang = chieuGradient(s) === 0
  for (let k = 0; k < s.protein.length; k++) s.protein[k] = (KHUNG.rong * (k + 0.5)) / s.protein.length
  for (let i = 0; i < n; i++) {
    const trong = i >= p.nNgoai
    s.ben[i] = trong ? 1 : 0
    const [y1, y2] = trong ? [KHUNG.mangDuoi, KHUNG.cao] : [0, KHUNG.mangTren]
    s.x[i] = BAN_KINH + ngauNhien(s.rng) * (KHUNG.rong - 2 * BAN_KINH)
    s.y[i] = y1 + BAN_KINH + ngauNhien(s.rng) * (y2 - y1 - 2 * BAN_KINH)
    s.goc[i] = ngauNhien(s.rng) * Math.PI * 2
  }
  return s
}

/** Chỉ số protein có lòng kênh ở hoành độ x; −1 nếu không có. */
function timProtein(s: MangState, x: number): number {
  for (let k = 0; k < s.protein.length; k++) if (Math.abs(x - s.protein[k]) < NUA_KENH - BAN_KINH / 2) return k
  return -1
}

/** Phân tử i vừa chạm màng: có được đi qua không? Đi qua bơm thì tốn ATP. */
function choQua(s: MangState, i: number, kieu: number, hetATP: boolean): boolean {
  if (kieu === KIEU.DON_GIAN) return ngauNhien(s.rng) < P_QUA_MANG
  const k = timProtein(s, s.x[i])
  if (k < 0) return false
  if (kieu === KIEU.CHU_DONG) {
    if (hetATP || s.ben[i] === 1 || s.t < s.sanSang[k]) return false
    s.sanSang[k] = s.t + T_BOM
    s.atp++
  }
  s.x[i] = s.protein[k]
  return true
}

export function stepMang(s: MangState, dt: number, p: Params): void {
  s.t += dt
  const { x, y, goc, ben, xuyen } = s
  const duong = TOC_DO * dt
  const lech = DOI_HUONG * Math.sqrt(dt)
  const yVao = KHUNG.mangTren - BAN_KINH
  const yRa = KHUNG.mangDuoi + BAN_KINH
  for (let i = 0; i < s.n; i++) {
    if (xuyen[i] >= 0) {
      xuyen[i] += dt / T_XUYEN
      const phan = Math.min(1, xuyen[i])
      y[i] = ben[i] === 0 ? yVao + (yRa - yVao) * phan : yRa - (yRa - yVao) * phan
      if (xuyen[i] >= 1) {
        // Ra tới bờ bên kia: đổi bên, đi tiếp ra xa màng.
        xuyen[i] = -1
        const xuong = ben[i] === 0
        ben[i] = xuong ? 1 : 0
        goc[i] = (xuong ? 1 : -1) * (Math.PI * (0.2 + 0.6 * ngauNhien(s.rng)))
        if (xuong) { s.nNgoai--; s.nTrong++; s.vao++ }
        else { s.nTrong--; s.nNgoai++; s.ra++ }
      }
      continue
    }
    goc[i] += ngauNhienChuan(s.rng) * lech
    x[i] += Math.cos(goc[i]) * duong
    y[i] += Math.sin(goc[i]) * duong
    if (x[i] < BAN_KINH) { x[i] = BAN_KINH; goc[i] = Math.PI - goc[i] }
    else if (x[i] > KHUNG.rong - BAN_KINH) { x[i] = KHUNG.rong - BAN_KINH; goc[i] = Math.PI - goc[i] }
    const tren = ben[i] === 0 ? BAN_KINH : yRa
    const duoi = ben[i] === 0 ? yVao : KHUNG.cao - BAN_KINH
    const chamMang = ben[i] === 0 ? y[i] > duoi : y[i] < tren
    if (chamMang && choQua(s, i, p.kieu, p.hetATP === 1)) {
      xuyen[i] = 0
      continue
    }
    if (y[i] < tren) { y[i] = tren; goc[i] = -goc[i] }
    else if (y[i] > duoi) { y[i] = duoi; goc[i] = -goc[i] }
  }
  if (chieuGradient(s) === 0) s.daCanBang = true
  if (s.t >= s.mau.length * s.mauDt - 1e-6) {
    s.mau.push(s.nTrong)
    if (s.mau.length >= SO_MAU) {
      s.mau = s.mau.filter((_, i) => i % 2 === 0)
      s.mauDt *= 2
    }
  }
}

/**
 * Chiều gradient nồng độ: 1 là ngoài cao hơn trong, −1 là ngược lại, 0 là cân bằng.
 * Ít phân tử thì dao động ngẫu nhiên lớn (cỡ căn bậc hai của tổng số), nên mức coi là cân bằng cũng rộng hơn 10%.
 */
export function chieuGradient(s: MangState): -1 | 0 | 1 {
  const chenh = s.nNgoai - s.nTrong
  if (Math.abs(chenh) <= Math.max(s.n * 0.1, 0.6 * Math.sqrt(s.n))) return 0
  return chenh > 0 ? 1 : -1
}

/** Bơm thứ i vừa dùng ATP và chưa sẵn sàng cho lần kế tiếp. */
export const bomDangLam = (s: MangState, i: number): boolean => s.t < s.sanSang[i]

/** Câu lời kể phía trên hình. */
export function loiKe(s: MangState, p: Params): LoiKe {
  if (s.n === 0) return { nhan: 'Trống', chu: 'Chưa có phân tử nào. Tăng số phân tử bên ngoài hoặc bên trong nhé.' }
  const chat = TEN_CHAT[p.kieu]
  if (p.kieu === KIEU.CHU_DONG) {
    if (p.soProtein === 0) return { nhan: 'Chưa có bơm', chu: 'Ion không tự chui qua tường được. Bấm vào tường để lắp máy bơm protein.' }
    if (p.hetATP === 1) return { nhan: 'Hết ATP', chu: 'Không có ATP thì máy bơm ngủ, ion không vào nữa. Bơm cần năng lượng mới chạy được.' }
    if (s.nNgoai === 0) return { nhan: 'Hết ion', chu: `Bơm đã đưa hết ion vào trong, tốn ${s.atp} ATP.` }
    return chieuGradient(s) === -1
      ? { nhan: 'Đi ngược', chu: `Trong nhà đã đông hơn mà bơm vẫn đẩy ion vào. Muốn đi ngược thì phải tốn ATP, đã dùng ${s.atp}.` }
      : { nhan: 'Bơm vào', chu: `Máy bơm chỉ đẩy một chiều, từ ngoài vào trong. Mỗi ion tốn 1 ATP, đã dùng ${s.atp}.` }
  }
  if (p.kieu === KIEU.TANG_CUONG && p.soProtein === 0) return { nhan: 'Không có cửa', chu: 'Glucose là chất phân cực, không chui qua tường được. Bấm vào tường để mở cửa protein.' }
  if (s.daCanBang) return { nhan: 'Cân bằng', chu: `Hai bên gần bằng nhau. ${chat} vẫn qua lại, nhưng vào bao nhiêu thì ra cũng bấy nhiêu.` }
  const huong = chieuGradient(s) === 1 ? 'Bên ngoài đông hơn nên đi vào nhiều hơn.' : 'Bên trong đông hơn nên đi ra nhiều hơn.'
  return p.kieu === KIEU.DON_GIAN
    ? { nhan: 'Chui qua', chu: `O₂ nhỏ, không phân cực nên chui thẳng qua tường. ${huong}` }
    : { nhan: 'Đi qua cửa', chu: `Glucose chỉ qua được ở cửa protein, không tốn ATP. ${huong}` }
}

/** Chữ trên hình. */
export const nhanTrenHinh = (s: MangState, p: Params) => ({
  ngoai: `Ngoài: ${s.nNgoai}`,
  trong: `Trong: ${s.nTrong}`,
  chat: TEN_NGAN[p.kieu],
  atp: `ATP đã dùng: ${s.atp}`,
  mang: 'Màng',
})
