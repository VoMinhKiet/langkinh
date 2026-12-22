// Model: pin Galvani tạo bởi hai điện cực kim loại nhúng trong dung dịch muối của chính nó. Thuần TS, không React/DOM.
// Nguồn: Hóa học 12, Kết nối tri thức, Bài 15 "Thế điện cực và nguồn điện hoá học" (TODO-KIEMTRA: MKiet đối chiếu sách giấy, kể cả số trang):
//   Cực âm (anode): Zn → Zn²⁺ + 2e. Cực dương (cathode): Cu²⁺ + 2e → Cu. Chung: Zn + Cu²⁺ → Zn²⁺ + Cu.
//   Electron đi theo dây dẫn từ cực âm sang cực dương. Cầu muối đóng kín mạch và giữ cho hai dung dịch trung hòa điện.
//   E°pin = E°cathode − E°anode. Kim loại có thế điện cực chuẩn nhỏ hơn làm cực âm.
// Thế điện cực chuẩn (V, dung dịch 1 M, 25 °C): Zn −0,762; Cu +0,340; Ag +0,799 theo trang lý thuyết bài 15; Fe −0,440 theo bảng của
// University of Texas (−0,44). TODO-KIEMTRA với Bảng 15.1 của SGK.
// ĐƠN GIẢN HÓA (ghi cả trong content.md):
// - Mỗi lần chỉ vẽ một nguyên tử tan ra và một (hoặc hai) ion bám vào, rất chậm. Thật ra mỗi giây có vô số nguyên tử phản ứng.
// - Đóng hay ngắt mạch thì phản ứng chạy hay dừng ngay. Nồng độ coi như không đổi nên sức điện động giữ nguyên.
// - Chất trong cầu muối là KCl; khi có thanh bạc thì đổi sang KNO₃, vì Cl⁻ kết tủa với Ag⁺.
import { formatNumber } from '../../../../engine/models/ticks.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

/** Các bước dạy, đúng thứ tự `cacBuoc` trong meta.ts. */
export const BUOC = { lapPin: 0, electron: 1, cauMuoi: 2, doiThanh: 3 }

export interface KimLoai {
  kiHieu: string
  /** Ion trong dung dịch. */
  ion: string
  /** Số electron mỗi nguyên tử nhường. */
  n: number
  /** Thế điện cực chuẩn (V). */
  E: number
  dungDich: string
}
/** Đúng thứ tự lựa chọn trong meta.ts. */
export const KIM_LOAI: readonly KimLoai[] = [
  { kiHieu: 'Zn', ion: 'Zn²⁺', n: 2, E: -0.762, dungDich: 'ZnSO₄ 1 M' },
  { kiHieu: 'Fe', ion: 'Fe²⁺', n: 2, E: -0.44, dungDich: 'FeSO₄ 1 M' },
  { kiHieu: 'Cu', ion: 'Cu²⁺', n: 2, E: 0.34, dungDich: 'CuSO₄ 1 M' },
  { kiHieu: 'Ag', ion: 'Ag⁺', n: 1, E: 0.799, dungDich: 'AgNO₃ 1 M' },
]
const AG = 3

/** Một phản ứng (2 electron đi qua dây) kéo dài bấy nhiêu giây khi sức điện động là 1,1 V. */
const CHU_KI = 6
/** Lời kể đổi ý sau mỗi khoảng này (s), đủ để đọc và nhìn theo. */
export const DOI_Y = 9
/** Hình vẽ thanh mòn và thanh dày tới bấy nhiêu phản ứng thì thôi. */
export const N_TOI_DA = 14

export interface PinState {
  t: number
  /** Mạch kín và có dòng electron. */
  chay: boolean
  /** Thời gian đã chạy liền mạch (s). */
  tChay: number
  /** 1: electron đi từ trái sang phải; −1: ngược lại; 0: hai thanh giống nhau. */
  huong: -1 | 0 | 1
  /** Sức điện động chuẩn (V), luôn ≥ 0. */
  E: number
  eAm: number
  eDuong: number
  /** Phần đã đi của phản ứng hiện tại (0–1) và số phản ứng đã xong. */
  pha: number
  soPhanUng: number
  trai: number
  phai: number
}

export const sucDienDong = (a: number, b: number): number => Math.abs(KIM_LOAI[a].E - KIM_LOAI[b].E)

export function capNhatPin(s: PinState, p: Params): void {
  if (p.trai !== s.trai || p.phai !== s.phai) {
    s.trai = p.trai
    s.phai = p.phai
    s.pha = 0
    s.soPhanUng = 0
    s.tChay = 0
  }
  const a = KIM_LOAI[p.trai].E
  const b = KIM_LOAI[p.phai].E
  s.huong = a < b ? 1 : a > b ? -1 : 0
  s.E = sucDienDong(p.trai, p.phai)
  s.eAm = Math.min(a, b)
  s.eDuong = Math.max(a, b)
  s.chay = p.day === 1 && p.cauMuoi === 1 && s.huong !== 0
  if (!s.chay) s.tChay = 0
}

export function initPin(p: Params): PinState {
  const s: PinState = { t: 0, chay: false, tChay: 0, huong: 0, E: 0, eAm: 0, eDuong: 0, pha: 0, soPhanUng: 0, trai: p.trai, phai: p.phai }
  capNhatPin(s, p)
  return s
}

export function stepPin(s: PinState, dt: number, p: Params): void {
  capNhatPin(s, p)
  s.t += dt
  if (!s.chay) return
  s.tChay += dt
  // Sức điện động lớn hơn thì electron chạy nhanh hơn, nhưng giới hạn lại cho mắt theo kịp.
  s.pha += (dt / CHU_KI) * Math.min(1.35, Math.max(0.45, s.E / 1.1))
  if (s.pha >= 1) {
    s.pha -= 1
    s.soPhanUng++
  }
}

/** Đang giảng tới ý thứ mấy (0, 1, 2...) kể từ lúc mạch kín. */
export const chang = (s: PinState, soY: number): number => Math.min(soY - 1, Math.floor(s.tChay / DOI_Y))
/** Độ sáng của đèn (0 = tắt, 1 = sáng nhất). */
export const doSang = (s: PinState): number => (s.chay ? Math.min(1, 0.3 + (0.7 * s.E) / sucDienDong(0, AG)) : 0)

/** Cực âm, cực dương là thanh nào (chỉ số trong KIM_LOAI). */
export const cucAm = (s: PinState): number => (s.huong >= 0 ? s.trai : s.phai)
export const cucDuong = (s: PinState): number => (s.huong >= 0 ? s.phai : s.trai)

/** Giữ đủ chữ số như trong bảng của SGK: 1,10 chứ không gọn thành 1,1. */
const so = (v: number, le: number) => formatNumber(v, le, true)
const coDau = (v: number) => `${v > 0 ? '+' : ''}${so(v, 3)}`
export const chuE = (s: PinState): string => `${so(s.E, 2)} V`

/** Câu lời kể phía trên hình. */
export function loiKe(s: PinState, p: Params): LoiKe {
  if (p.buoc === BUOC.lapPin) {
    if (p.day === 0 && p.cauMuoi === 0) return { nhan: 'Đèn tắt', chu: 'Hai thanh kim loại đã nhúng vào dung dịch, nhưng chưa có gì nối chúng với nhau.' }
    if (p.cauMuoi === 0) return { nhan: 'Đèn vẫn tắt', chu: 'Có dây nối rồi, nhưng hai cốc còn tách rời nên mạch chưa kín. Bấm để đặt cầu muối.' }
    if (p.day === 0) return { nhan: 'Đèn vẫn tắt', chu: 'Có cầu muối rồi, nhưng công tắc còn mở nên mạch chưa kín. Bấm để đóng công tắc.' }
    return { nhan: 'Đèn sáng!', chu: 'Mạch đã kín. Phản ứng hóa học sinh ra dòng điện: đây là một pin Galvani.' }
  }
  if (p.buoc === BUOC.electron) {
    if (!s.chay) return { nhan: 'Mạch hở', chu: 'Dây bị ngắt, electron không sang được thanh đồng nên phản ứng dừng lại.' }
    return [
      { nhan: 'Ở thanh kẽm', chu: 'Nguyên tử Zn để lại 2 electron rồi tan vào nước thành ion Zn²⁺. Đây là cực âm.' },
      { nhan: 'Trên dây', chu: 'Electron chạy qua dây, đi ngang bóng đèn làm đèn sáng, rồi sang thanh đồng.' },
      { nhan: 'Ở thanh đồng', chu: 'Ion Cu²⁺ nhận 2 electron, thành nguyên tử Cu bám vào thanh. Đây là cực dương.' },
      { nhan: 'Cả chiếc pin', chu: 'Zn + Cu²⁺ → Zn²⁺ + Cu. Thanh kẽm mòn dần, thanh đồng dày lên.' },
    ][chang(s, 4)]
  }
  if (p.buoc === BUOC.cauMuoi) {
    if (!s.chay) return { nhan: 'Đã rút cầu', chu: 'Cốc kẽm dư điện dương, cốc đồng dư điện âm. Electron không chạy tiếp được, đèn tắt.' }
    return [
      { nhan: 'Hai cốc', chu: 'Cốc kẽm có thêm ion dương Zn²⁺, cốc đồng mất bớt ion dương Cu²⁺. Hai cốc dễ lệch điện.' },
      { nhan: 'Cầu muối', chu: 'Ion âm Cl⁻ chạy sang cốc kẽm, ion dương K⁺ chạy sang cốc đồng để hai cốc trung hòa điện.' },
    ][chang(s, 2)]
  }
  if (s.huong === 0) return { nhan: 'Giống nhau', chu: 'Hai thanh cùng một kim loại thì không bên nào đẩy electron sang bên kia. Đèn tắt.' }
  const am = KIM_LOAI[cucAm(s)].kiHieu
  const duong = KIM_LOAI[cucDuong(s)].kiHieu
  return { nhan: `${am} và ${duong}`, chu: `${am} dễ nhường electron hơn ${duong} nên ${am} là cực âm. Sức điện động chuẩn là ${chuE(s)}.` }
}

/** Chữ viết trên hình. `lucNao`: từ ý thứ mấy của bước Electron thì tên cực hiện ra. */
export const NHAN = {
  congTac: 'Bấm: công tắc',
  cauMuoi: 'Bấm: cầu muối',
  cucAm: 'Cực âm',
  anode: '(anode)',
  cucDuong: 'Cực dương',
  cathode: '(cathode)',
  duDuong: 'dư điện dương',
  duAm: 'dư điện âm',
  trungHoa: 'trung hòa điện',
  cocTrai: 'Cốc kẽm',
  cocPhai: 'Cốc đồng',
  cation: 'K⁺',
  dayDan: 'dây dẫn',
}
/** Mũi tên chỉ chiều ion đi trong cầu muối: ion âm về cực âm, ion dương về cực dương. */
export const chieuIon = (s: PinState): { trai: string; phai: string } =>
  s.huong >= 0 ? { trai: `← ${anionCau(s)}`, phai: `${NHAN.cation} →` } : { trai: `← ${NHAN.cation}`, phai: `${anionCau(s)} →` }
/** Ion âm trong cầu muối: KCl, hoặc KNO₃ khi có thanh bạc. */
export const anionCau = (s: PinState): string => (s.trai === AG || s.phai === AG ? 'NO₃⁻' : 'Cl⁻')
/** Tên cực hiện dần ở bước Electron, các bước sau có đủ, bước Lắp pin chưa nói tới. */
export const hienTenCuc = (s: PinState, p: Params): { am: boolean; duong: boolean } => {
  if (p.buoc === BUOC.lapPin || s.huong === 0) return { am: false, duong: false }
  if (p.buoc !== BUOC.electron) return { am: true, duong: true }
  return { am: true, duong: s.soPhanUng > 0 || chang(s, 4) >= 2 }
}
/** Nửa phản ứng ở mỗi cực, viết cho pin kẽm – đồng. */
export const PHUONG_TRINH = { am: 'Zn → Zn²⁺ + 2e', duong: 'Cu²⁺ + 2e → Cu' }

/** Các bậc của thang thế điện cực, từ kim loại dễ nhường electron nhất xuống. */
export const bacThang = () => KIM_LOAI.map((k, i) => ({ i, ten: k.kiHieu, E: k.E, chu: `${k.kiHieu}  ${coDau(k.E)} V` }))
export const NHAN_THANG = { tren: 'Dễ nhường electron', duoi: 'Khó nhường electron' }

/** Điện tích tăng thêm trong mỗi cốc ở bước Cầu muối: `ion` do phản ứng, `bu` do cầu muối bù lại. */
export function canBang(s: PinState, p: Params): { trai: string; phai: string } {
  if (p.cauMuoi === 0) return { trai: NHAN.duDuong, phai: NHAN.duAm }
  return s.chay ? { trai: NHAN.trungHoa, phai: NHAN.trungHoa } : { trai: '', phai: '' }
}
