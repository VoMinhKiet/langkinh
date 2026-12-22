// Model: giao thoa của hai sóng mặt nước từ hai nguồn kết hợp cùng pha. Thuần TS, không React/DOM.
// Nguồn: Vật lí 11, Kết nối tri thức, Bài 12 "Giao thoa sóng", trang 48–51 (TODO-KIEMTRA: MKiet đối chiếu sách giấy,
// nhất là cách sách viết điều kiện cực đại, cực tiểu).
//   Hai nguồn kết hợp: cùng phương, cùng tần số, hiệu số pha không đổi. Ở đây hai nguồn cùng pha.
//   Cực đại (hai sóng cùng pha, tăng cường nhau):  d₂ − d₁ = kλ,         k = 0, ±1, ±2...
//   Cực tiểu (hai sóng ngược pha, triệt tiêu nhau): d₂ − d₁ = (k + ½)λ.
//   Sóng tới M từ một nguồn: u = A·sin 2π(t/T − d/λ). Li độ của M là tổng hai li độ (chồng chất sóng).
// ĐƠN GIẢN HÓA (ghi cả trong content.md):
// - Biên độ mỗi sóng không giảm khi đi xa nguồn, sóng không dội lại từ bờ hồ.
// - Nhìn từ trên chỉ vẽ các đỉnh sóng, mờ dần khi ra xa và bỏ hẳn sau XA_NHAT. Nhìn ngang chỉ vẽ một lát cắt.
// - Chu kì làm chậm lại (CHU_KI) để mắt theo kịp; sóng nước thật nhanh hơn nhiều. Li độ tính theo đơn vị A.
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

/** Chu kì dao động của hai nguồn (s), đã làm chậm. */
export const CHU_KI = 4
/** Các bước dạy, đúng thứ tự `cacBuoc` trong meta.ts. */
export const BUOC = { motVit: 0, haiVit: 1, thaPhao: 2, viSao: 3 }
/**
 * Từ bước thả phao, sóng coi như đã lan khắp hồ được ngần này chu kì để học sinh không phải đợi.
 * Phải là số nguyên (vịt vẫn đạp từ đầu nhịp) và đủ cho chỗ xa nhất với bước sóng ngắn nhất gõ được: 38 cm : 3 cm.
 */
const CHU_KI_DA_LAN = 15
/** Sai lệch của (d₂ − d₁)/λ mà mắt vẫn thấy như đúng cực đại hoặc cực tiểu. */
const SAI_LECH = 0.07

export interface SongState {
  /** Thời gian từ lúc mở bước (s), hiện trên đồ thị. */
  t: number
  /** Thời gian tính từ lúc vịt bắt đầu đạp nước (s). */
  tSong: number
  /** Đường đi từ mỗi nguồn tới phao (cm). */
  d1: number
  d2: number
  /** (d₂ − d₁)/λ: số nguyên thì là cực đại, số nguyên cộng một nửa thì là cực tiểu. */
  hieuTheoSong: number
  /** Li độ do từng sóng gây ra ở phao và li độ tổng, tính theo biên độ A của một sóng. */
  u1: number
  u2: number
  u: number
}

/** Khoảng cách từ điểm (x, y) tới nguồn 1 (bên trái) và nguồn 2. Hai nguồn nằm trên Ox, đối xứng qua O. */
export const duongDi = (kc: number, x: number, y: number): [number, number] => [Math.hypot(x + kc / 2, y), Math.hypot(x - kc / 2, y)]

/** Li độ tại điểm cách nguồn đoạn d. Sóng chưa tới thì bằng 0; một phần tư chu kì đầu lớn dần để không giật. */
export function liDo(t: number, d: number, buocSong: number): number {
  const chuKiDaQua = t / CHU_KI - d / buocSong
  if (chuKiDaQua <= 0) return 0
  return Math.min(1, chuKiDaQua * 4) * Math.sin(2 * Math.PI * chuKiDaQua)
}

/** Biên độ tổng hợp tại một điểm, theo A: 2 ở cực đại, 0 ở cực tiểu. */
export const bienDo = (hieuTheoSong: number): number => 2 * Math.abs(Math.cos(Math.PI * hieuTheoSong))

/** Chú vịt thứ hai và chiếc phao chỉ xuất hiện từ bước của chúng. */
export const coVit2 = (p: Params): boolean => p.buoc >= BUOC.haiVit
export const coPhao = (p: Params): boolean => p.buoc >= BUOC.thaPhao
/** Hình nhìn ngang cắt mặt hồ theo đường thẳng cách hai chú vịt đoạn này (cm): qua phao, chưa có phao thì qua hai chú vịt. */
export const latCat = (p: Params): number => (coPhao(p) ? p.yP : 0)

export type TrangThai = 'cuc-dai' | 'cuc-tieu' | 'o-giua'

/** Phao đang ở đâu trong hình giao thoa. */
export function trangThai(s: SongState): TrangThai {
  const le = Math.abs(s.hieuTheoSong - Math.round(s.hieuTheoSong)) // 0: cực đại, 0,5: cực tiểu
  if (le <= SAI_LECH) return 'cuc-dai'
  return le >= 0.5 - SAI_LECH ? 'cuc-tieu' : 'o-giua'
}

/** Bước thả phao: chỉ tả điều nhìn thấy và gọi tên. Bước cuối mới giải thích bằng đường đi. */
const LOI_PHAO: Record<TrangThai, LoiKe> = {
  'cuc-dai': { nhan: 'Cực đại', chu: 'Phao nhảy cao nhất. Chỗ này gọi là cực đại.' },
  'cuc-tieu': { nhan: 'Cực tiểu', chu: 'Phao gần như đứng yên. Chỗ này gọi là cực tiểu.' },
  'o-giua': { nhan: 'Ở giữa', chu: 'Phao nhảy vừa vừa. Kéo tiếp một chút nữa xem.' },
}
const LOI_VI_SAO: Record<TrangThai, LoiKe> = {
  'cuc-dai': { nhan: 'Cực đại', chu: 'd₁ và d₂ hơn kém nhau một số nguyên lần bước sóng: hai sóng cùng nhô, cùng hạ nên cộng thêm.' },
  'cuc-tieu': { nhan: 'Cực tiểu', chu: 'd₁ và d₂ hơn kém nhau lẻ ra nửa bước sóng: sóng này nhô, sóng kia hạ nên bù trừ hết.' },
  'o-giua': { nhan: 'Ở giữa', chu: 'Hai sóng tới phao lệch nhịp nhau một phần nên phao nhảy vừa vừa.' },
}

export function loiKe(s: SongState, p: Params): LoiKe {
  if (coPhao(p)) return (p.buoc === BUOC.viSao ? LOI_VI_SAO : LOI_PHAO)[trangThai(s)]
  if (!coVit2(p)) return { nhan: 'Sóng', chu: 'Chú vịt đạp nước. Mỗi vòng tròn là một đỉnh sóng đang lan ra.' }
  // Hai sóng gặp nhau trước hết ở chính giữa hai chú vịt; đợi thêm một nhịp cho dễ thấy.
  return s.tSong / CHU_KI < p.kc / 2 / p.buocSong + 1
    ? { nhan: 'Hai sóng', chu: 'Hai chú vịt đạp nước cùng nhịp. Hai sóng sắp gặp nhau.' }
    : { nhan: 'Giao thoa', chu: 'Chấm vàng là chỗ hai đỉnh sóng gặp nhau. Ở đó nước nhô cao gấp đôi.' }
}

export function capNhatSong(s: SongState, p: Params): void {
  ;[s.d1, s.d2] = duongDi(p.kc, p.xP, p.yP)
  s.hieuTheoSong = (s.d2 - s.d1) / p.buocSong
  s.u1 = liDo(s.tSong, s.d1, p.buocSong)
  s.u2 = liDo(s.tSong, s.d2, p.buocSong)
  s.u = s.u1 + s.u2
}

export function initSong(p: Params): SongState {
  const s: SongState = { t: 0, tSong: coPhao(p) ? CHU_KI_DA_LAN * CHU_KI : 0, d1: 0, d2: 0, hieuTheoSong: 0, u1: 0, u2: 0, u: 0 }
  capNhatSong(s, p)
  return s
}

export function stepSong(s: SongState, dt: number, p: Params): void {
  s.t += dt
  s.tSong += dt
  capNhatSong(s, p)
}

/** Sóng ra xa quá khoảng này (cm) thì không vẽ nữa, cho hình đỡ rối. */
export const XA_NHAT = 26

/** Bán kính các vòng đỉnh sóng quanh một nguồn, từ nhỏ đến lớn: những chỗ sin 2π(t/T − r/λ) = 1. */
export function vongDinh(t: number, buocSong: number): number[] {
  const kq: number[] = []
  const chuKi = t / CHU_KI - 0.25 // đỉnh đầu tiên sinh ra sau một phần tư chu kì
  for (let r = (chuKi - Math.floor(chuKi)) * buocSong; r <= Math.min(XA_NHAT, chuKi * buocSong + 1e-9); r += buocSong) kq.push(r)
  return kq
}

/** Những chỗ đỉnh sóng này gặp đỉnh sóng kia (hai vòng cắt nhau): nước nhô cao gấp đôi. */
export function dinhGapNhau(t: number, p: Params): [number, number][] {
  const kq: [number, number][] = []
  const vong = vongDinh(t, p.buocSong)
  for (const r1 of vong) {
    for (const r2 of vong) {
      const x = (r1 * r1 - r2 * r2) / (2 * p.kc)
      const y2 = r1 * r1 - (x + p.kc / 2) ** 2
      if (y2 < 0) continue
      const y = Math.sqrt(y2)
      kq.push([x, y])
      if (y > 0) kq.push([x, -y])
    }
  }
  return kq
}

/** Nhìn ngang: li độ mặt nước ở hoành độ x trên lát cắt. */
export function matNuocNgang(s: SongState, p: Params, x: number): number {
  const [d1, d2] = duongDi(p.kc, x, latCat(p))
  return liDo(s.tSong, d1, p.buocSong) + (coVit2(p) ? liDo(s.tSong, d2, p.buocSong) : 0)
}

/** Hoành độ mà một đường cực đại hoặc cực tiểu cắt đường thẳng cách hai nguồn đoạn y. */
export const hoanhDoDuong = (d: DuongGiaoThoa, y: number): number => d.phia * d.a * Math.sqrt(1 + (y / d.b) ** 2)

export interface DuongGiaoThoa {
  loai: 'cuc-dai' | 'cuc-tieu'
  /** Bán trục của hypebol; a = 0 là đường trung trực (cực đại chính giữa). `phia`: −1 ở bên trái, 1 ở bên phải. */
  a: number
  b: number
  phia: -1 | 0 | 1
}

/** Mọi đường cực đại và cực tiểu cắt đoạn nối hai nguồn: |d₂ − d₁| phải nhỏ hơn khoảng cách hai nguồn. */
export function cacDuong(p: Params): DuongGiaoThoa[] {
  const kq: DuongGiaoThoa[] = [{ loai: 'cuc-dai', a: 0, b: 1, phia: 0 }]
  for (let n = 1; (n * p.buocSong) / 2 < p.kc; n++) {
    const a = (n * p.buocSong) / 4 // |d₂ − d₁| = nλ/2 = 2a
    const b = Math.sqrt((p.kc / 2) ** 2 - a * a)
    for (const phia of [-1, 1] as const) kq.push({ loai: n % 2 === 0 ? 'cuc-dai' : 'cuc-tieu', a, b, phia })
  }
  return kq
}
